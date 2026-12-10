## IPvGO の自動化

IPvGO は、新東京の DefComm またはセクター12 の CIA からアクセスできる、戦略的な領域支配ミニゲームです。格子状のグリッド上にルーターのネットワークを作って空間を支配し、ステータス倍率と好感度を得ましょう。ただし、対立する派閥にネットワークを囲まれて破壊されないように注意してください！

基本的な操作説明は、DefComm または CIA を訪ねて現在のサブネットを確認し、「How to Play」のセクションを読んでください。このドキュメントは、サブネットをいくつか遊んだ後にいっそう役立つ、サブネット支配を自動化するスクリプトの作成に特化しています。

IPvGO のすべてのメソッドとその説明・ドキュメントの一覧については、ゲーム内の [IPvGO API ドキュメントページ](../../../../../markdown/bitburner.go.md) を使用できます。

&nbsp;

#### 概要

囲碁のルールは、本質的にとても単純です。そのため、IPvGO のサブネットからノードパワーを自動で集めるごく単純なスクリプトを作るのに使えます。

このスクリプトは反復的に改良でき、徐々により多くの道具や手の種類を探せるようになり、現在のサブネット上の領域を安定して確保できるようになっていきます。

このドキュメントは、最初は詳しい説明と例のコードで始めますが、進むにつれて、より高レベルなアルゴリズム設計と擬似コードへと移行します。これらのアイデアの実装で行き詰まったら、[公式 Discord サーバー](https://discord.gg/TFc3hKD) で気軽に議論してください。

&nbsp;

### スクリプトの概略: 基本から始める

&nbsp;

#### 有効性の確認

`ns.go` API には、現在のサブネットの状態を把握するための便利なツールが多数用意されています。

`ns.go.analysis.getValidMoves()` は、現在のマスにルーターを置けるかどうかを示す true/false の 2 次元配列を返します。

与えられた手 `x,y` が有効かどうかは、次のようなテストで確認できます。

```js
const validMoves = ns.go.analysis.getValidMoves();

if (validMoves[x][y] === true) {
  // Do something
}
```

&nbsp;

#### ランダムな手の選択

最も単純な手の種類であり、ほかの手が見つからない場合の代替手段は、有効な手をランダムに選ぶことです。

`validMoves` のグリッドは、上で述べた `getValidMoves()` で取得できます。`board` は `ns.go.getBoardState()` から得られます。これについては後で詳しく説明します。

ただし、盤面のすべてのノードを埋めてしまうのは問題です。ネットワークが空のノードとのつながりを失うと、破壊されてしまいます！ そのため、ランダムに選ぶ手から特定の手を除外して、「空間（airspace）」を残しておきましょう。

その方法の一つは、X 座標も y 座標も偶数のノードを除外することです。

```js
/**
 * Choose one of the empty points on the board at random to play
 */
const getRandomMove = (board, validMoves) => {
  const moveOptions = [];
  const size = board[0].length;

  // Look through all the points on the board
  for (let x = 0; x < size; x++) {
    for (let y = 0; y < size; y++) {
      // Make sure the point is a valid move
      const isValidMove = validMoves[x][y] === true;
      // Leave some spaces to make it harder to capture our pieces.
      // We don't want to run out of empty node connections!
      const isNotReservedSpace = x % 2 === 1 || y % 2 === 1;

      if (isValidMove && isNotReservedSpace) {
        moveOptions.push([x, y]);
      }
    }
  }

  // Choose one of the found moves at random
  const randomIndex = Math.floor(Math.random() * moveOptions.length);
  return moveOptions[randomIndex] ?? [];
};
```

この考え方は、盤面全体に一度に広げるのではなく、特定の領域や角を優先して攻めるように改良することもできます。

&nbsp;

#### 手を打つ

単純な手の種類が使えるようになったので、それを使ってサブネット上で打ってみましょう！

`await ns.go.makeMove(x, y)` で、選んだ手 `x,y` を打つことができます。これは `Promise` を返すため、`await` と一緒に使う必要がある点に注意してください。

手が見つからない場合は `await ns.go.passTurn()` を使えます。AI も続けてパスすると（または直前にパスしていると）、ゲームは終了します。

`makeMove()` と `passTurn()` は、`await` されると、AI の応答と、ゲームが終了したかどうかを示すオブジェクトを返します。

```js
{
  // If the opponent moved or passed, or if the game is now over.
  type: "move" | "pass" | "gameOver";
  x: number | null; // Opponent move's x coord (if applicable)
  y: number | null; // Opponent move's y coord (if applicable)
}
```

&nbsp;

先ほど実装した `getRandomMove()` と組み合わせると、スクリプトの枠組みができあがります。以下は、これを実装した `main()` の例です。UI で新しいサブネットを探し、今まで作ってきたスクリプトを起動して、プレイする様子を見てみましょう！

```js
/** @param {NS} ns */
export async function main(ns) {
  let result, x, y;

  do {
    const board = ns.go.getBoardState();
    const validMoves = ns.go.analysis.getValidMoves();

    const [randX, randY] = getRandomMove(board, validMoves);
    // TODO: more move options

    // Choose a move from our options (currently just "random move")
    x = randX;
    y = randY;

    if (x === undefined) {
      // Pass turn if no moves are found
      result = await ns.go.passTurn();
    } else {
      // Play the selected move
      result = await ns.go.makeMove(x, y);
    }

    // Log opponent's next move, once it happens
    await ns.go.opponentNextTurn();

    await ns.sleep(200);

    // Keep looping as long as the opponent is playing moves
  } while (result?.type !== "gameOver");

  // TODO: add a loop to keep playing
  // TODO: reset board, e.g. `ns.go.resetBoardState("Netburners", 7)`
}
```

&nbsp;

### 網の拡張の手を追加する

ただしランダムな手を打つだけでは、あまり効果的ではありません。次のステップは、盤面の状態を使って領域の支配を試みることです。

`ns.go.getBoardState()` は、現在の盤面がどのような状態かを表す単純なグリッドを返します。プレイヤーのルーターは `X`、相手のルーターは `O` で表されます。

ネットワークがそれぞれのプレイヤーごとに複数ある、5x5 盤面の状態の例です。

```text
[  "XX.O.",
   "X..OO",
   ".XO..",
   "XXO..",
   ".XOO.", ]
```

盤面の状態は、隣接する座標のペアを見ることで、ある点に接するすべてのノードを調べるのに使えます。

例えば、現在の点 `x, y` の「北」にある点は `board[x + 1]?.[y]` で取得できます。そこが味方のルーターであれば、値は `"X"` になります。（`x,y` がサブネットの北端にある場合は undefined になります）

その情報を使えば、ルーターをどこに置くかを判断できます。

プレイヤーのネットワークが支配する領域を広げるには、可能であれば味方のルーターに接続するのが強い一手です。これは `getRandomMove()` と非常によく似た実装で、隣接する味方のルーターがあるかどうかを確認する条件を追加すれば実現できます。盤面の各点について、次のようにします。

```text
Detect expansion moves:
   For each point on the board:
      * If the empty point is a valid move, and
      * If the point is not an open space reserved to protect the network [see getRandomMove()], and
      * If a point to the north, south, east, or west is a friendly router

      Then, the move will expand an existing network
```

このような拡張の手が打てるときは、ランダムな手より優先すべきです。どちらも見つからない場合はパスします。

このアイデアは改良できます。異なるネットワークに属しているノードであれば、予約された空間をスキップしてもよい場合があります。`ns.go.analysis.getChains()` を参照してください。

これを実装すると、ほとんどの対戦相手に対して（特に大きな盤面では）、スクリプトは安定してサブネット上の点を獲得できるようになり、最も簡単な派閥に対しては、運が良ければ勝つこともあるでしょう。

&nbsp;

#### 次のステップ

スクリプトを改善する余地はまだたくさんあります。まず、現在のスクリプトは一度に一ゲームしか遊べず、毎回再起動する必要があります！ また、ゲーム終了時にサブネットを再設定する処理もまだありません。

さらに、このスクリプトが知っている手の種類は少数だけで、ネットワークを奪ったり守ったりする方法はまだわかっていません。

&nbsp;

#### 重複したスクリプトを終了する

いつでも有効なサブネットは一つだけなので、スクリプトの複数のコピーが動いて互いに競合するのは避けたいところです。起動時に、IPvGO スクリプトと同じ名前の他のスクリプトを終了させると役立つかもしれません。これは `ns.getRunningScript()` でスクリプトの詳細を取得し、`ns.kill()` で古いコピーを削除することで実現できます。

&nbsp;

### 手の選択肢: 相手のネットワークを奪う

対立する派閥のネットワークが最後の空きポートだけになった場合、その空きノードにルーターを置くと、そのネットワーク全体を奪って破壊できます。

奪われる危険があるネットワークを見つけるには、`ns.go.analysis.getLiberties()` で各ネットワークが持つ空きノード（空きポート）の数がわかります。`getBoardState()` や `getValidMoves()` と同様に、ある点のネットワークの空きポート数は、`getLiberties()` が返すグリッドの座標 `[x][y]` で取得できます。

```text
Detect moves to capture the opponent's routers:
   For each point on the board:
      * If the empty point is a valid move, and
      * If a point to the north, south, east, or west is a router with exactly 1 liberty, and
      * That point is controlled by the opponent [it is a "O" via getBoardState()]

      Then, playing that move will capture the opponent's network.
```

&nbsp;

### 手の選択肢: 自分のネットワークを奪われないよう守る

`getLiberties()` は、奪われる危険がある自分のネットワークを見つけ、それを救うための手を探すのにも使えます。

```text
Detect moves to defend a threatened network:
   For each point on the board:
      * If the empty point is a valid move, and
      * If a point to the north, south, east, or west is a router with exactly 1 liberty, and
      * That point is controlled by the player [it is a "X" via getBoardState()]

      Then, that network is in danger of being captured.


To detect if that network can be saved:

* Ensure the new move will not immediately allow the opponent to capture:
  * That empty point ALSO has two or more empty points adjacent to it [a "." via getBoardState()], OR
  * That empty point has a friendly network adjacent to it, and that network has 3+ liberties

  Then, playing that move will prevent your network from being captured (at least for a turn or two)
```

&nbsp;

### 手の選択肢: 相手のネットワークを包囲する

場合によっては、相手のネットワークをまだ奪えないこともあります。しかし、その周囲にルーターを置いていけば、将来の手でそのネットワークを奪えるようになります。（少なくとも、相手に自分のネットワークを守るための手を強いることはできます。）

方法は多くありますが、最も単純なのは、残りの空きポートが最も少ない（理想的には 2 つ）相手のネットワークを探し、それに接する安全な点を見つけてルーターを置くことです。

その手がすぐに再び奪われないようにするため、打つ点に隣接する空きノードが 2 つあるか、空きポートが 3 つ以上ある味方のネットワークに接しているかを確認してください。（これは味方のチェーンを守る手の確認と同じです。）

&nbsp;

### 手の選択肢: 自分のネットワークの空きノードへの接続を広げる

ネットワークが接する空きノードが多いほど、そのネットワークは強くなり、より多くの領域に影響を与えます。そのため、味方のネットワークに接しつつ、できるだけ多くの空きノードにも接するルーターを置くことは、しばしば強い一手になります。

これは、すぐに奪われる危険から自分のネットワークを守る場合のロジックと似ています。空きポートが最も少ない味方のネットワークを探し、それに隣接していて、ほかの複数の空きノードにも接する空きノードを見つけます。

&nbsp;

### 手の選択肢: 空間を囲んで空きノードを支配する

囲碁の戦略の重要な部分は、空きノードのグループを完全に囲むことです。このドキュメントの冒頭の例は、特定のノードを空けておき、それが空のままであることを期待するだけですが、もっと良い方法もあります。

単純なアプローチとして、次のような手を探してください。

- 2 つの別々の空きノードに隣接している（分割する開けた領域がある）
- 味方の駒と、盤面の端（または最初のチェーンとは異なるチェーンの 2 つ目の味方の駒）に隣接している

これにより、味方のチェーン同士をつなぐか、盤面の端に接続しつつ、空いた空間を分割する手が見つかります。これによって空間を支配でき、その過程で自分のチェーンが奪われにくくなります。

&nbsp;

### 良い手の選択肢を選ぶ

もっともらしい手を複数持っていることは役立ちますが、強い囲碁スクリプトを作るには、正しい選択肢を選ぶことが重要です。場合によっては、ある種類の手が使えるなら、ほとんどの場合それを打つ価値があります（例えば、自分のネットワークがすぐに奪われるのを防ぐ手や、弱った敵のネットワークを奪う手など）。

IPvGO の各派閥には、ほぼ必ず選ぶ手がいくつかあります（例えば The Black Hand は、可能であれば必ず奪いに来ます）。単純な優先順位のリストを作ることは、これらのスクリプトに対抗するための良い出発点です。どれが最も効果的かは、いろいろ試してみてください！

ただし、この考え方は、脅かされているネットワークや奪われやすいネットワークの規模などの情報を含めることで改良できます。例えば、大きな敵のネットワークを奪うためなら、ルーターを 1 つ犠牲にする価値は十分にあるでしょう。大きな味方のネットワークに空きポートを 2 つ追加するのは役立ちますが、相手のネットワークの空きポートを 1 つに制限するほうがもっと良いかもしれません。

&nbsp;

### その他の種類の手の選択肢

**相手への侵攻の準備**

単一のプレイヤーに完全に囲まれ、支配されている空きの領域は、`ns.go.analysis.getControlledEmptyNodes()` で確認できます。ただし、その領域が現在相手に支配されているからといって、攻撃できないわけではありません。まず相手のネットワークを外側から囲み、その内側の空間を攻めることで、そのネットワークを奪うことができます。（これは、内側の空きスペースが 1 つだけのネットワークにしか効果がない点に注意してください。内側に複数の空きポイントがある場合、自殺手のルールにより、そのいずれも埋めることはできません。）

**空間を包み込む**

スクリプトの開始時点では、非常に単純なロジックを使って、ネットワークの内側に空きノードを残しています（`x % 2 === 0 && y % 2 === 0` の点を除外するだけです）。しかし、空いた空間を積極的に囲む方法を探すのは、非常に強力です。

盤面の端にネットワークをつなげ、空きノードに接する手や、2 つのネットワークをつないで空きノードに接する手を探してください。あるいは、味方のネットワークに接し、空きノードのチェーンを分断する手を探してください。

**ジャンプとナイトの動き**

現在、派閥はほとんどの場合、味方または敵のネットワークに直接つながる手しか見ていません。しかし特に大きな盤面では、既存の線やネットワークから数マス離れた場所にルーターを置くことで、一つずつ隣接ノードをつないでいく遅い手と比べて、より多くの領域に影響を与えられます。1〜2 個のノードを飛ばしたり、斜めに打ったり、それらを組み合わせて L 字型のジャンプ（チェスのナイトの動きのような形）を作ったりすることを検討してください。

**パターンマッチング**

囲碁には、再現する価値のある強力な形がたくさんあります。派閥は、プレイヤーのネットワークの間を斜めにすり抜けて切断する方法や、孤立した相手のルーターを包み込む方法を探します。強い形の小さなライブラリを作り、それを盤面（またはその回転や鏡像）に照らし合わせることを検討してください。正確な形を見つけるには囲碁についての調査が必要ですが、このアイデアについては、オンラインに多くの良いドキュメントがあります。

**「眼（eyes）」を作る**

一つのネットワークが、互いに接続されていない 2 つの空きノードを完全に囲んでいる場合、そのネットワークは決して奪われません。（内側の空間が 1 つだけなら、相手が最終的に周囲を囲んで埋め、ネットワークを奪うことができます。しかし 2 つあれば、自殺手のルールにより、相手はどちらの内側の空間も埋められません。）8 の字型の形を作る手や、囲まれた空きノードのチェーンを 2 つの小さなチェーンに分割する手を見つけることは、非常に強力です。

さらに、相手がそのような手を一つしか持っていない場合、先にそこに打って阻止すると、しばしば非常に効果的で、相手のネットワークが奪われることさえあります。

&nbsp;

この考え方をさらに掘り下げるには、駒のチェーン（と連続する空きノード）を識別するための独自のコードを作ることが必要になります。

- 空いた空間を分割し、上の「空間を囲む」のアイデアのように 2 つのチェーンや、チェーンと盤面の端をつなぐすべての手を見つける
- 結果の盤面上で、その手を一つずつメモリ上に適用する
- 結果の盤面上にあるすべてのチェーンと、連続する空きノードのグループを特定し、どの色の駒が新しい空きノードのグループを囲んでいるかを調べる
- 自分の色によって完全に囲まれた空きノードのグループを最も多く作る手を優先する
- あるいは、各味方のチェーンが接している空きノードのグループの数を数え、味方のチェーンのために 2 つ目の「眼」を作る手を優先する
