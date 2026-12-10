# 初心者プログラマー向けスタートガイド

_注意_: このガイドで紹介する[スクリプト](../basic/scripts.md)や戦略は、必ずしも最適または網羅的なものではありません。
このガイドは、プログラミングの知識がほとんどない方が、ゲーム序盤の Bitburner を遊べるように作られています。

ゲームのコーディングやスクリプトの部分で混乱したり、圧倒されたりしている方には、このガイドがぴったりです!

## はじめに

Bitburner はサイバーパンクをテーマにしたインクリメンタル RPG です。
[ステータス](../basic/stats.md)を上げ、お金を稼ぎ、練習を重ねることで、実際のプログラミングスキルも身につけながら進めていきます。
一定の条件を満たすと、ゲーム内の[派閥](../basic/factions.md)から招待が届くようになります。
[派閥](../basic/factions.md)に加入して活動すると、さまざまな[Augmentation](../basic/augmentations.md)が解放されます。
[Augmentation](../basic/augmentations.md)は購入して「インストール」すると、[ステータス](../basic/stats.md)などに永続的なボーナスを与えてくれます。派閥と協力して Augmentation をインストールすることは、Bitburner を進めるうえでの基本的なステップです。

このゲームには、自由度が高くシンプルなストーリーがあり、目標に到達するまでの道筋は一つではありません。
このガイドは Bitburner の基本的な入門書として書かれているため、ゲーム全体の広がりやストーリーのすべては扱いません。

## 最初のステップ

最初にチュートリアルを進めたものとして説明します。
このチュートリアルでは、`n00dles.js` という[スクリプト](../basic/scripts.md)を作成し、`n00dles` サーバー上で実行しました。
では、この[スクリプト](../basic/scripts.md)を停止しましょう。停止する方法は次の 2 つです:

- ターミナルで `kill n00dles.js` と入力する
- `Active Scripts` ページ (Alt + s) を開き、`n00dles.js` の `Kill Script` ボタンを押す

チュートリアルを飛ばした場合は、上の部分は読み飛ばしてください。
その代わりに、`Hacknet Nodes` ページ (Alt + h) に移動し、[Hacknet Node](../basic/hacknet_nodes.md) を購入して、受動的な収入を得られるようにしましょう。

## 最初のスクリプトを作成する

それでは、ゲーム序盤から使える汎用的な[ハッキング](../basic/hacking.md)[スクリプト](../basic/scripts.md)を作成しましょう。ゲーム全体を通して使い続けることもできます。このスクリプトは一般に「early hack template」(EHT) と呼ばれます。

[スクリプト](../basic/scripts.md)を書く前に、次の用語に慣れておきましょう:

- `hacking`
- `security`
- `hack`
- `grow`
- `weaken`
- `brutessh`
- `nuke`

簡単にまとめると、次のとおりです。各[サーバー](../basic/servers.md)にはセキュリティレベルがあり、これがハッキングの難しさに影響します。
また、各[サーバー](../basic/servers.md)にはお金があり、保持できる上限額も決まっています。
[ハッキング](../basic/hacking.md)すると、その[サーバー](../basic/servers.md)のお金の一定割合を盗み取ります。
`hack()` 関数は[サーバー](../basic/servers.md)をハッキングするために使います。
`grow()` 関数は[サーバー](../basic/servers.md)で利用できるお金を増やすために使います。
`weaken()` 関数は[サーバー](../basic/servers.md)のセキュリティレベルを下げるために使います。

では、実際に[スクリプト](../basic/scripts.md)を作成しましょう。
ホームコンピューターに移動し、[ターミナル](../basic/terminal.md)で次の 2 つのコマンドを入力して、`early-hack-template.js` という[スクリプト](../basic/scripts.md)を作成します:

```text
$ home
$ nano early-hack-template.js
```

これで[スクリプト](../basic/scripts.md)エディタが開きます。このエディタでコードを書いて、[スクリプト](../basic/scripts.md)を作成できます。

[スクリプト](../basic/scripts.md)エディタに、次のコードを入力してください:

```js
/** @param {NS} ns */
export async function main(ns) {
  // Defines the "target server", which is the server
  // that we're going to hack. In this case, it's "n00dles"
  const target = "n00dles";

  // Defines how much money a server should have before we hack it
  // In this case, it is set to the maximum amount of money.
  const moneyThresh = ns.getServerMaxMoney(target);

  // Defines the minimum security level the target server can
  // have. If the target's security level is higher than this,
  // we'll weaken it before doing anything else
  const securityThresh = ns.getServerMinSecurityLevel(target);

  // If we have the BruteSSH.exe program, use it to open the SSH Port
  // on the target server
  if (ns.fileExists("BruteSSH.exe", "home")) {
    ns.brutessh(target);
  }

  // Get root access to target server
  ns.nuke(target);

  // Infinite loop that continously hacks/grows/weakens the target server
  while (true) {
    if (ns.getServerSecurityLevel(target) > securityThresh) {
      // If the server's security level is above our threshold, weaken it
      await ns.weaken(target);
    } else if (ns.getServerMoneyAvailable(target) < moneyThresh) {
      // If the server's money is less than our threshold, grow it
      await ns.grow(target);
    } else {
      // Otherwise, hack it
      await ns.hack(target);
    }
  }
}
```

上の[スクリプト](../basic/scripts.md)にはコメントで動作の説明が書かれていますが、それでも一つずつ順番に見ていきましょう。

```js
const target = "n00dles";
```

この最初の行は、対象の[サーバー](../basic/servers.md)を表す文字列を定義しています。
これが[ハッキング](../basic/hacking.md)する[サーバー](../basic/servers.md)です。
ここでは `"n00dles"` を指定しています。必要なハッキングレベルが `1` のサーバーは、これだけだからです。
別の[サーバー](../basic/servers.md)をハッキングしたい場合は、この変数に別のサーバーのホスト名を設定するだけで構いません。

```js
const moneyThresh = ns.getServerMaxMoney(target);
```

この 2 行目は、[スクリプト](../basic/scripts.md)が対象の[サーバー](../basic/servers.md)をハッキングするために、その[サーバー](../basic/servers.md)に必要な最低限のお金の額を数値で定義しています。
対象の[サーバー](../basic/servers.md)で利用可能なお金がこの値より少ない場合、[スクリプト](../basic/scripts.md)はハッキングする代わりに `grow()` で[サーバー](../basic/servers.md)のお金を増やします。
この値は、[サーバー](../basic/servers.md)が保持できるお金の上限額に設定されています。
この値は `getServerMaxMoney()` 関数で取得しています。

```js
const securityThresh = ns.getServerMinSecurityLevel(target);
```

この 3 行目は、対象の[サーバー](../basic/servers.md)が取り得る最低のセキュリティレベルを数値で定義しています。
対象の[サーバー](../basic/servers.md)のセキュリティレベルがこの値より高い場合、[スクリプト](../basic/scripts.md)は何よりも先に `weaken()` でサーバーを弱体化させます。

```js
if (ns.fileExists("BruteSSH.exe", "home")) {
  ns.brutessh(target);
}

ns.nuke(target);
```

このコードは、対象の[サーバー](../basic/servers.md)に対するルート権限を取得するためのものです。
これは[ハッキング](../basic/hacking.md)に欠かせない処理です。

```js
while (true) {
  if (ns.getServerSecurityLevel(target) > securityThresh) {
    // If the server's security level is above our threshold, weaken it
    await ns.weaken(target);
  } else if (ns.getServerMoneyAvailable(target) < moneyThresh) {
    // Otherwise, if the server's money is less than our threshold, grow it
    await ns.grow(target);
  } else {
    // Otherwise, hack it
    await ns.hack(target);
  }
}
```

これが[スクリプト](../basic/scripts.md)を動かすメインの部分です。
[スクリプト](../basic/scripts.md)のロジックを決め、[ハッキング](../basic/hacking.md)の操作を実行します。
`while (true)` は無限ループを作ります。このループは[スクリプト](../basic/scripts.md)が停止されるまで、ハッキングのロジックを繰り返し実行し続けます。

`hack()` / `grow()` / `weaken()` には `await` キーワードが必要です。これらのコマンドは、他のコマンドと違って実行に時間がかかるからです。
もし `await` を付け忘れると、関数呼び出しの完了を待たずにコードが先へ進んでしまい、「複数の処理を同時に行おうとした」という例外が出ます。
また、`await` は `async` と指定された関数の中でしか使えません(`main()` は `async` と指定されています)。

## スクリプトを実行する

それでは、[ハッキング](../basic/hacking.md)[スクリプト](../basic/scripts.md)を動かして、お金と経験値を稼ぎ始めましょう。
ホームコンピューターの[RAM](../basic/ram.md)は 8GB しかありません。しかも、後でこの[RAM](../basic/ram.md)は別の用途に使う予定です。
そこで、他のマシンの[RAM](../basic/ram.md)を活用しましょう。

`Terminal` を開き、次のコマンドを入力してください:

```text
$ scan-analyze 2
```

これで、ネットワーク上の[サーバー](../basic/servers.md)について詳しい情報が表示されます。

**_ネットワークはランダムに生成されるため、プレイヤーごとに内容が異なります。_**

このガイドを作成した時点で、私の環境には次のように表示されていました:

```text
[home ~]> scan-analyze 2
┕ home
    ┃   Root Access: YES, Required hacking skill: 1
    ┃   Number of open ports required to NUKE: 5
    ┃   RAM: 8.00GB
    ┣ n00dles
    ┃ ┃   Root Access: YES, Required hacking skill: 1
    ┃ ┃   Number of open ports required to NUKE: 0
    ┃ ┃   RAM: 4.00GB
    ┃ ┕ nectar-net
    ┃       Root Access: NO, Required hacking skill: 20
    ┃       Number of open ports required to NUKE: 0
    ┃       RAM: 16.00GB
    ┣ foodnstuff
    ┃ ┃   Root Access: NO, Required hacking skill: 1
    ┃ ┃   Number of open ports required to NUKE: 0
    ┃ ┃   RAM: 16.00GB
    ┃ ┕ zer0
    ┃       Root Access: NO, Required hacking skill: 75
    ┃       Number of open ports required to NUKE: 1
    ┃       RAM: 32.00GB
    ┣ sigma-cosmetics
    ┃ ┃   Root Access: NO, Required hacking skill: 5
    ┃ ┃   Number of open ports required to NUKE: 0
    ┃ ┃   RAM: 16.00GB
    ┃ ┕ max-hardware
    ┃       Root Access: NO, Required hacking skill: 80
    ┃       Number of open ports required to NUKE: 1
    ┃       RAM: 32.00GB
    ┣ joesguns
    ┃     Root Access: NO, Required hacking skill: 10
    ┃     Number of open ports required to NUKE: 0
    ┃     RAM: 16.00GB
    ┣ hong-fang-tea
    ┃     Root Access: NO, Required hacking skill: 30
    ┃     Number of open ports required to NUKE: 0
    ┃     RAM: 16.00GB
    ┣ harakiri-sushi
    ┃     Root Access: NO, Required hacking skill: 40
    ┃     Number of open ports required to NUKE: 0
    ┃     RAM: 16.00GB
    ┕ iron-gym
    ┃   Root Access: NO, Required hacking skill: 100
    ┃   Number of open ports required to NUKE: 1
    ┃   RAM: 32.00GB
    ┕ CSEC
            Root Access: NO, Required hacking skill: 55
            Number of open ports required to NUKE: 1
            RAM: 8.00GB
```

次の[サーバー](../basic/servers.md)に注目してください:

- `sigma-cosmetics`
- `joesguns`
- `nectar-net`
- `hong-fang-tea`
- `harakiri-sushi`
- `foodnstuff`

これらの[サーバー](../basic/servers.md)はすべて 16GB の[RAM](../basic/ram.md)を持っています。
さらに、これらの[サーバー](../basic/servers.md)はいずれも NUKE するために開放すべきポートが必要ありません。
言い換えれば、これらすべての[サーバー](../basic/servers.md)でルート権限を取得し、[スクリプト](../basic/scripts.md)を実行できます。

まずは、[ハッキング](../basic/hacking.md)[スクリプト](../basic/scripts.md)を何スレッドで実行できるか調べましょう。
(マルチスレッド実行の詳細は[スクリプト](../basic/scripts.md)のページを参照してください。)

今回書いた[スクリプト](../basic/scripts.md)は 2.6GB の[RAM](../basic/ram.md)を使用します。
次の `Terminal` コマンドで確認できます:

```text
$ mem early-hack-template.js
```

つまり、16GB のサーバーでは 6 スレッド実行できることになります。
では、これらの[スクリプト](../basic/scripts.md)をすべてのサーバーで動かすには、次の手順を行います:

1. `scp` コマンドで、[スクリプト](../basic/scripts.md)を各サーバーにコピーする。
2. `connect` コマンドで、サーバーに接続する。
3. `run` コマンドで `NUKE.exe` を実行し、ルート権限を取得する。
4. もう一度 `run` コマンドで、[スクリプト](../basic/scripts.md)を実行する。
5. 各サーバーについて、手順 2〜4 を繰り返す。

私が実際に使った `Terminal` コマンドの順番は次のとおりです:

```text
$ home
$ scp early-hack-template.js n00dles
$ scp early-hack-template.js sigma-cosmetics
$ scp early-hack-template.js joesguns
$ scp early-hack-template.js nectar-net
$ scp early-hack-template.js hong-fang-tea
$ scp early-hack-template.js harakiri-sushi
$ scp early-hack-template.js foodnstuff
$ connect n00dles
$ run NUKE.exe
$ run early-hack-template.js -t 1
$ home
$ connect sigma-cosmetics
$ run NUKE.exe
$ run early-hack-template.js -t 6
$ home
$ connect joesguns
$ run NUKE.exe
$ run early-hack-template.js -t 6
$ home
$ connect hong-fang-tea
$ run NUKE.exe
$ run early-hack-template.js -t 6
$ home
$ connect harakiri-sushi
$ run NUKE.exe
$ run early-hack-template.js -t 6
$ home
$ connect n00dles
$ connect nectar-net
$ run NUKE.exe
$ run early-hack-template.js -t 6
$ home
$ connect foodnstuff
$ run NUKE.exe
$ run early-hack-template.js -t 6
```

`Terminal` でコマンドを入力している途中に `Tab` キーを押すと、コマンドを自動補完しようとします。
たとえば `scp ea` と入力して `Tab` を押すと、[スクリプト](../basic/scripts.md)名の残りの部分が自動で入力されます。
これはゲーム内のほとんどのコマンドで使えます!

`home` コマンドは、ホームコンピューターに接続するためのものです。`run early-hack-template.js -t 6` コマンドで[スクリプト](../basic/scripts.md)を実行するときの `-t 6` は、その[スクリプト](../basic/scripts.md)を 6 スレッドで実行することを指定しています。

`nectar-net` [サーバー](../basic/servers.md)は、ホームコンピューターの直接のネットワーク内にはないことに注意してください。
つまり、ホームから直接接続することはできません。ネットワーク内を辿って探す必要があります。
先ほど実行した `scan-analyze 2` コマンドの結果で、その場所がわかります。
私の場合は `n00dles` -> `nectar-net` の順に進むことで接続できました。
ただし、あなたの環境では異なる可能性があります。

これらの `Terminal` コマンドをすべて実行すると、[スクリプト](../basic/scripts.md)が動き出します。
時間とともにお金と[ハッキング](../basic/hacking.md)の経験値が得られます。
今はまだ稼ぎは非常にゆっくりですが、ハッキングスキルが上がり、より多くの[スクリプト](../basic/scripts.md)を動かせるようになれば、増えていきます。

## ハッキングレベルを上げる

`n00dles` のほかにもハッキングできる[サーバー](../basic/servers.md)はたくさんありますが、必要なハッキングレベルはより高くなっています。
そのため、ハッキングレベルを上げるべきです。
ハッキングレベルが上がれば、より多くの[サーバー](../basic/servers.md)をハッキングできるようになるだけでなく、`n00dles` に対するハッキングの効果も高まります。

ハッキングレベルを鍛える最も簡単な方法は、Rothman University を訪れることです。
左側のナビゲーションメニューの `City` タブ (Alt + w) から行けます。
Rothman University は、右下寄りにある「U」のアイコンです。
その「U」をクリックして、その場所へ移動してください。

Rothman University に着くと、いくつかの選択肢が表示された画面が出てきます。
これらの選択肢は、受講できるさまざまなコースを示しています。
最初のボタン `Study Computer Science (free)` をクリックしてください。

ボタンをクリックすると、勉強を開始し、ハッキングの経験値を得られるようになります。
この間は、`Stop taking course` または `Do something else simultaneously` をクリックするまで、ゲームの他の部分は操作できません。

ここでは、ハッキングレベル 10 を目指します。
レベル 10 に到達するには、約 174 のハッキング経験値が必要です。
ハッキング経験値は、左側のナビゲーションメニューにある `Stats` タブ (Alt + c) で確認できます。
Rothman University での勉強では 1 秒に 1 の経験値を得られるため、174 秒、つまり約 3 分かかります。
その間に何か別のことをしても大丈夫です!

## ハッキング用スクリプトを編集する

ハッキングレベルが 10 になったので、`joesguns` [サーバー](../basic/servers.md)をハッキングできるようになりました。
この[サーバー](../basic/servers.md)は `n00dles` よりもわずかに利益が大きいです。
そこで、ハッキング用の[スクリプト](../basic/scripts.md)を、`n00dles` ではなく `joesguns` を対象にするように変更しましょう。

`Terminal` に移動し、次のように入力して[ハッキング](../basic/hacking.md)用の[スクリプト](../basic/scripts.md)を編集します:

```text
$ home
$ nano early-hack-template.js
```

[スクリプト](../basic/scripts.md)の先頭にある `target` 変数を `"joesguns"` に変更してください:

```js
const target = "joesguns";
```

なお、これは既に実行中の[スクリプト](../basic/scripts.md)には**影響しません**。
この時点以降に実行された[スクリプト](../basic/scripts.md)にだけ反映されます。

## クラウドサーバーにアクセスするための新しいスクリプトを作成する

次に、追加のクラウド[サーバー](../basic/servers.md)へのアクセス権を自動で購入する[スクリプト](../basic/scripts.md)を作成しましょう。
これらのクラウド[サーバー](../basic/servers.md)は、多数の[スクリプト](../basic/scripts.md)を実行するために使います。
クラウド[サーバー](../basic/servers.md)を購入するにはお金がかかるため、この[スクリプト](../basic/scripts.md)を実行する初期コストは高くなります。ただ、長い目で見れば元が取れます。

この[スクリプト](../basic/scripts.md)を作成するには、いくつかの関数に慣れておくとよいでしょう。これらの一部は [Cloud API](../../../../../markdown/bitburner.cloud.md) にあります:

- `cloud.purchaseServer()`
- `cloud.getServerCost()`
- `cloud.getServerLimit()`
- `cloud.getRamLimit()`
- `getServerMoneyAvailable()`
- `scp()`
- `exec()`

`Terminal` に移動して次のように入力し、[スクリプト](../basic/scripts.md)を作成します:

```text
$ home
$ nano purchase-server-8gb.js
```

次のコードを[スクリプト](../basic/scripts.md)エディタに貼り付けてください:

```js
/** @param {NS} ns */
export async function main(ns) {
  // How much RAM each cloud server will have. In this case, it'll be 8GB.
  const ram = 8;

  // Iterator we'll use for our loop
  let i = ns.cloud.getServerNames().length;

  // Continuously try to purchase cloud servers until we've reached the maximum
  // amount of servers
  while (i < ns.cloud.getServerLimit()) {
    // Check if we have enough money to purchase access to a server
    if (ns.getServerMoneyAvailable("home") > ns.cloud.getServerCost(ram)) {
      // If we have enough money, then:
      //  1. Purchase the server
      //  2. Copy our hacking script onto the newly purchased cloud server
      //  3. Run our hacking script on the newly purchased cloud server with 3 threads
      //  4. Increment our iterator to indicate that we've bought a new server
      const hostname = ns.cloud.purchaseServer("cloud-server-" + i, ram);
      ns.scp("early-hack-template.js", hostname);
      ns.exec("early-hack-template.js", hostname, 3);
      ++i;
    }
    // Make the script wait for a second before looping again.
    // Removing this line will cause an infinite loop and crash the game.
    await ns.sleep(1000);
  }
}
```

このコードは while ループを使って、`purchaseServer()` 関数で上限数までクラウド[サーバー](../basic/servers.md)を購入します。
購入する各[サーバー](../basic/servers.md)は、`ram` 変数で定義されたとおり 8GB の[RAM](../basic/ram.md)を持ちます。
なお、この[スクリプト](../basic/scripts.md)は `getServerMoneyAvailable("home")` コマンドで現在の所持金を取得しています。
その金額を使って、クラウド[サーバー](../basic/servers.md)を買える余裕があるかを判定しています。

[スクリプト](../basic/scripts.md)が新しいクラウド[サーバー](../basic/servers.md)を購入するたびに、`scp()` 関数で[スクリプト](../basic/scripts.md)をその新しい[サーバー](../basic/servers.md)にコピーし、`exec()` 関数でそのクラウド[サーバー](../basic/servers.md)上で実行します。

この[スクリプト](../basic/scripts.md)を実行するには、`Terminal` に移動して次のように入力します:

```text
$ run purchase-server-8gb.js
```

この購入処理は、購入できるクラウド[サーバー](../basic/servers.md)の上限数に達するまで続きます。
完了すると、`joesguns` [サーバー](../basic/servers.md)を狙って[ハッキング](../basic/hacking.md)[スクリプト](../basic/scripts.md)を実行している新しい[サーバー](../basic/servers.md)が大量に手に入っているはずです!

`joesguns` を狙って多数の[スクリプト](../basic/scripts.md)を動かすのは、他の[サーバー](../basic/servers.md)を狙うより効率的だからです。
ゲーム序盤は、複数の対象をハッキングするのに十分な[RAM](../basic/ram.md)がありません。無理に分散させると処理が遅くなってしまいます。
ただし、この方法は後の段階で必ず試してみてください!

クラウド[サーバー](../basic/servers.md)の購入はかなりの出費になり、上限数まで購入するとさらに高額になることに注意してください。
このガイドを書いた時点では、上の[スクリプト](../basic/scripts.md)が 8GB の[サーバー](../basic/servers.md)をすべて購入し終えるには \$11 million が必要でした。
そのため、購入を早めるには別の収入源を見つける必要があります。
それらは次のセクションで説明します。

## その他の収入源

[スクリプト](../basic/scripts.md)や[ハッキング](../basic/hacking.md)以外にも、このゲームでお金を稼ぐ方法はあります。

## Hacknet Node

チュートリアルを終えていれば、この方法はすでに紹介されています。それが [Hacknet Node](../basic/hacknet_nodes.md) です。
十分なお金が貯まったら、[Hacknet Node](../basic/hacknet_nodes.md) をアップグレードして、受動的な収入を増やせます。
これは完全に任意です。
[Hacknet Node](../basic/hacknet_nodes.md) のアップグレードには、それ自体の元を取るまでに一定の時間がかかるため、必ずしも有利とは限りません。

とはいえ、[Hacknet Node](../basic/hacknet_nodes.md) はゲーム序盤の良い収入源になります。ただし、後半になるにつれて効果は薄れていきます。
もし [Hacknet Node](../basic/hacknet_nodes.md) を購入してアップグレードする場合は、今のところレベルのアップグレードだけをおすすめします。
[RAM](../basic/ram.md) やコアのアップグレードは、もう少し後になってから考えても遅くありません。

## 犯罪

現時点で最も良い収入源は[犯罪](../basic/crimes.md)です。
大きなお金が手に入るだけでなく、ハッキングレベルも上がるからです。
[犯罪](../basic/crimes.md)を行うには、`City` タブ (Alt + w) に移動します。
次に、`The Slums` と書かれたリンクをクリックします。

The Slums では、さまざまな[犯罪](../basic/crimes.md)を試せます。それぞれ成功すると、特定の種類の経験値とお金が得られます。
詳しくは[犯罪](../basic/crimes.md)のページを参照してください。

[犯罪](../basic/crimes.md)は必ず成功するとは限りません。失敗しても悪いことは起きませんが、お金は得られず、得られる経験値も少なくなります。
[ステータス](../basic/stats.md)を上げると、[犯罪](../basic/crimes.md)に成功する確率が高まります。

現時点で最良の選択肢は `Rob Store` [犯罪](../basic/crimes.md)です。
実行に 60 秒かかり、成功すると \$400k が得られ、さらにハッキング経験値も得られます(今はハッキング経験値がとても重要です)。

あるいは、`Shoplift` [犯罪](../basic/crimes.md)を使うこともできます。
実行に 2 秒しかかからず、成功すると \$15k が得られます。
この[犯罪](../basic/crimes.md)は `Rob Store` よりわずかに成功しやすく、利益も大きいですが、ハッキング経験値は得られません。

## 会社で働く

[犯罪](../basic/crimes.md)を行いたくない場合は、別の選択肢があります。それは[会社](../basic/companies.md)で働くことです。
[犯罪](../basic/crimes.md)ほどの利益はありませんが、[会社](../basic/companies.md)での[評判](../basic/reputation.md)が得られます。

左側のナビゲーションメニューの `City` タブに移動し、`Joe's Guns` に行きます。
`Joe's Guns` には `Apply to be an Employee` という選択肢があります。
これをクリックして仕事を得てください。
すると、今度は単に `Work` と書かれた新しい選択肢が表示されます。
これをクリックすると仕事を始められます。
`Joe's Guns` で働くと、1 秒あたり \$110 が得られ、ハッキング以外のすべてのステータスについて経験値も少し得られます。

[会社](../basic/companies.md)で働くことも、[犯罪](../basic/crimes.md)と同じく完全に受動的です。
仕事に集中するか、同時に別のことをするか、またはその 2 つを切り替えるかを選べます。
仕事に集中している間は、ゲーム内で他のことは一切できません。
別のことを同時に行うと、[評判](../basic/reputation.md)の獲得速度は下がります。
仕事はいつでもやめられます。

ハッキングレベルが 75 に達したら、街にある `Carmichael Security` を訪れ、そこでソフトウェア関連の仕事に就くことができます。
この仕事は給料が高く、ハッキング経験値も得られます。

`City` タブには、さらに給料が高く、より多くのゲーム要素を備えた[会社](../basic/companies.md)がたくさんあります。
ぜひ探索してみてください!

## 新しいクラウドサーバーを購入した後

合計で \$11 million を稼ぐと、クラウド[サーバー](../basic/servers.md)を自動購入する[スクリプト](../basic/scripts.md)の実行が終わるはずです。
これでホームコンピューターの[RAM](../basic/ram.md)に空きができます。
この[RAM](../basic/ram.md)を無駄にしたくないので、有効に活用しましょう。
`Terminal` に移動し、次のコマンドを入力してください:

```text
$ home
$ run early-hack-template.js -t 3
```

## ハッキングレベル 50 に到達する

ハッキングレベルが 50 に達すると、ゲームの重要な新しい要素が 2 つ開放されます。

## 最初のプログラムを作成する: BruteSSH.exe

左側のナビゲーションメニューには、赤い通知アイコン付きの `Create Program` タブ (Alt + p) があることに気づくはずです。
これは、作成できるプログラムがあることを示しています。
そのタブに移動すると、現在作成できるすべてのプログラムの一覧が表示されます。
プログラムにマウスカーソルを合わせると、その機能の簡単な説明が表示されます。
作成を始めるには、プログラムをクリックするだけです。

今作成すべきプログラムは `BruteSSH.exe` です。
このプログラムは、[サーバー](../basic/servers.md)の SSH ポートを開くために使います。
ゲーム内の多くの[サーバー](../basic/servers.md)では、`NUKE.exe` でルート権限を取得するために一定数のポートを開いておく必要があります。BruteSSH.exe があれば、より多くの[サーバー](../basic/servers.md)をハッキングできるようになります。

プログラムの作成はいつでも中断して構いません。進行状況は保存されるので、後から再開できます。
`BruteSSH.exe` は完成まで約 10 分かかります。

## 任意: AutoLink.exe を作成する

`Create Programs` ページには、`AutoLink.exe` という別のプログラムも作成できると表示されています。
さらに 10〜15 分待ってもかまわないなら、このプログラムも作成しておくとよいでしょう。
他の[サーバー](../basic/servers.md)への接続がずっと楽になりますが、ゲームを進めるうえでは必須ではありません。

## 最初の派閥 CyberSec に加入する

ハッキングレベル 50 に到達した直後、次のようなメッセージを受け取っているはずです:

```text
Message received from unknown sender:

We've been watching you. Your skills are very impressive. But you're wasting your talents.
If you join us, you can put your skills to good use and change the world for the better.
If you join us, we can unlock your full potential.
But first, you must pass our test. Find and install the backdoor on our server.

-CyberSec

This message was saved as csec-test.msg onto your home computer.
```

もし受け取っていなくても、メッセージを閉じてしまっていても大丈夫です!
メッセージはホームコンピューターに保存されています。
次の `Terminal` コマンドを入力すると、メッセージを表示できます:

```text
$ home
$ cat csec-test.msg
```

このメッセージはゲームのメインの「クエストライン」の一部です。
`CyberSec` [派閥](../basic/factions.md)からのメッセージで、彼らのテストに合格するよう求めています。
テストに合格するのは簡単です。彼らの[サーバー](../basic/servers.md)を見つけてハッキングし、`Terminal` からバックドアをインストールするだけです。
その[サーバー](../basic/servers.md)の名前は `CSEC` です。
そのためには、先ほどと同じように `scan-analyze` の `Terminal` コマンドを使います:

```text
$ home
$ scan-analyze 2
```

これで、ホームコンピューターから「2 ノード」以内にあるすべての[サーバー](../basic/servers.md)のネットワークが表示されます。
ネットワークはランダムに生成されるため、プレイヤーごとに見え方が異なることを覚えておいてください。
私の `scan-analyze` の結果の関連部分は次のとおりです:

```text
┕ home
    ┃   Root Access: YES, Required hacking skill: 1
    ┃   Number of open ports required to NUKE: 5
    ┃   RAM: 8.00GB
    ┣ harakiri-sushi
    ┃     Root Access: NO, Required hacking skill: 40
    ┃     Number of open ports required to NUKE: 0
    ┃     RAM: 16.00GB
    ┕ iron-gym
    ┃   Root Access: NO, Required hacking skill: 100
    ┃   Number of open ports required to NUKE: 1
    ┃   RAM: 32.00GB
    ┕ CSEC
                Root Access: NO, Required hacking skill: 55
            Number of open ports required to NUKE: 1
            RAM: 8.00GB
```

この結果から、私は `iron-gym` を経由すると `CSEC` に到達できることがわかります:

```text
$ connect iron-gym
$ connect CSEC
```

先ほど `AutoLink.exe` を作成していれば、`CSEC` へ接続するもっと簡単な方法があります。
`scan-analyze` の結果では、すべての[サーバー](../basic/servers.md)のホスト名が白色で下線付きで表示されています。
そのホスト名を一つクリックするだけで、そのサーバーに接続できます。
つまり、`CSEC` をクリックすればよいのです!

`CSEC` [サーバー](../basic/servers.md)に必要なハッキングスキルにも注意してください。
これは 51 から 60 の間でランダムに決まる値です。
ハッキングレベル 50 に達した時点で CSEC からメッセージを受け取りますが、[サーバー](../basic/servers.md)にバックドアをインストールできるほどハッキングレベルが高くなるまで、テストには合格できません。

`CSEC` [サーバー](../basic/servers.md)に接続できたら、バックドアを仕掛けられます。
この[サーバー](../basic/servers.md)では、ルート権限を取得するために開放すべきポートが 1 つ必要です。
先ほど作成した `BruteSSH.exe` プログラムで SSH ポートを開けられます。
`Terminal` では次のとおりです:

```text
$ run BruteSSH.exe
$ run NUKE.exe
$ backdoor
```

バックドアのインストールに成功すると、まもなく `CyberSec` から[派閥](../basic/factions.md)への招待が届くはずです。
それを受け入れてください。
誤って招待を断ってしまっても大丈夫です。
`Factions` タブ (Alt + f) に移動すると、招待を受け入れる選択肢が表示されているはずです。

おめでとうございます!
最初の[派閥](../basic/factions.md)に加入できました。
この[派閥](../basic/factions.md)について、今は何もしなくても大丈夫です。後で改めて取り上げます。

## 追加のサーバーを使って joesguns をハッキングする

`BruteSSH` プログラムを手に入れると、さらに多くの[サーバー](../basic/servers.md)でルート権限を取得できるようになります。
これらの[サーバー](../basic/servers.md)には、[スクリプト](../basic/scripts.md)を動かすために使える[RAM](../basic/ram.md)がより多くあります。
これらの[サーバー](../basic/servers.md)の[RAM](../basic/ram.md)を使って、`joesguns` を狙う[スクリプト](../basic/scripts.md)をさらに動かしましょう。

## スクリプトをコピーする

[スクリプト](../basic/scripts.md)を動かすために使う[サーバー](../basic/servers.md)は次のとおりです:

- `neo-net`
- `zer0`
- `max-hardware`
- `iron-gym`

これらの[サーバー](../basic/servers.md)はすべて 32GB の[RAM](../basic/ram.md)を持っています。
`scan-analyze 3` という `Terminal` コマンドで、実際に確認できます。
ハッキング用の[スクリプト](../basic/scripts.md)をこれらの[サーバー](../basic/servers.md)にコピーするには、`Terminal` に移動して次のように実行します:

```text
$ home
$ scp early-hack-template.js neo-net
$ scp early-hack-template.js zer0
$ scp early-hack-template.js max-hardware
$ scp early-hack-template.js iron-gym
```

これらの[サーバー](../basic/servers.md)はいずれも 32GB の[RAM](../basic/ram.md)を持っているため、各[サーバー](../basic/servers.md)でハッキング用の[スクリプト](../basic/scripts.md)を 12 スレッドで実行できます。
ここまでで、[サーバー](../basic/servers.md)への接続方法はわかっているはずです。
上の各[サーバー](../basic/servers.md)を、`scan-analyze 3` の `Terminal` コマンドで探して接続してください。
それから、次の `Terminal` コマンドで、ハッキング用の[スクリプト](../basic/scripts.md)を 12 スレッドで実行します:

```text
$ run early-hack-template.js -t 12
```

`AutoLink` プログラムを持っていれば、`scan-analyze` を実行した後に[サーバー](../basic/servers.md)のホスト名をクリックするだけで接続できることも覚えておいてください。

## スクリプトで稼ぎながら CyberSec から評判を得る

ここからは、待つ時間です。
[スクリプト](../basic/scripts.md)がお金を稼ぎ始めるまでには、しばらく時間がかかります。
ほとんどの[スクリプト](../basic/scripts.md)は `joesguns` を狙っていることを覚えておいてください。
適切な値になるまで `grow()` と `weaken()` で[サーバー](../basic/servers.md)を調整するのに少し時間がかかり、その後ようやく[ハッキング](../basic/hacking.md)を始めます。
ただし、一度始まれば[スクリプト](../basic/scripts.md)は非常に大きな利益を生みます。

参考までに、私が最初の[スクリプト](../basic/scripts.md)を開始してから約 2 時間後、私の[スクリプト](../basic/scripts.md)の生産レートは 1 秒あたり \$20k に達し、合計で \$70 million を稼いでいました。
(これらのステータスは `Active Scripts` タブで確認できます。)

さらに 15 分後、生産レートは 1 秒あたり \$25k に上がり、[スクリプト](../basic/scripts.md)はさらに \$55 million を稼いでいました。

あなたの結果は、[犯罪](../basic/crimes.md)、[仕事](../basic/companies.md)、[Hacknet Node](../basic/hacknet_nodes.md) からどれだけ早く稼げるかによって変わります。ただ、[スクリプト](../basic/scripts.md)がどれくらい稼げるかの目安にはなるはずです。

その間に、私たちは `CyberSec` [派閥](../basic/factions.md)から評判を得ていきます。
左側のナビゲーションメニューにある `Factions` タブ (Alt + f) に移動し、そこから `CyberSec` を選択してください。
ページの中央付近に `Hacking Contracts` のボタンがあるはずです。
それをクリックすると、`CyberSec` [派閥](../basic/factions.md)での評判(およびハッキング経験値の一部)を得られるようになります。
ハッキングレベルが高いほど、より多くの評判を得られます。
[派閥](../basic/factions.md)のために活動している間は、ゲームの他の部分には一切触れないことで、全速力で評判を得られます。
また、別のことを同時に行うことも選べます。その場合、集中するまでは評判の獲得はやや遅くなります。
[派閥](../basic/factions.md)での活動は、いつでもペナルティなしでやめられます。それまでに得た評判は失われません。

## アップグレードと Augmentation を購入する

前にも書いたとおり、1〜2 時間で私は \$200 million 以上を稼ぎました。
さあ、このお金をすべて使って、先へ進むための永続的なアップグレードを購入しましょう!

## ホームコンピューターの RAM をアップグレードする

今いちばん重要なアップグレードは、ホームコンピューターの[RAM](../basic/ram.md)です。
これにより、より多くの[スクリプト](../basic/scripts.md)を動かせるようになります。

[RAM](../basic/ram.md) をアップグレードするには、`City` タブに移動して、`Alpha Enterprises` という会社を訪れてください。
`Upgrade 'home' RAM (8.00GB -> 16.00GB) - $1.010m` と書かれたボタンがあります。
それをクリックして、[RAM](../basic/ram.md) をアップグレードしてください。

ホームコンピューターの[RAM](../basic/ram.md)は、**少なくとも** 128GB にすることをおすすめします。
それ以上あれば、さらに良いです。

## 最初の Augmentation を購入する

`CyberSec` [派閥](../basic/factions.md)から約 1000 の[評判](../basic/reputation.md)を得られたら、彼らから最初の [Augmentation](../basic/augmentations.md) を購入できます。

そのためには、左側のナビゲーションメニューの `Factions` タブ (Alt + f) に移動し、`CyberSec` を選択します。
ページの下の方に `Purchase Augmentations` と書かれたボタンがあります。
これをクリックすると、`CyberSec` から提供されているすべての [Augmentation](../basic/augmentations.md) が表示されるページが開きます。
今は一部がロックされている場合があります。
それらをロック解除するには、`CyberSec` からさらに多くの[評判](../basic/reputation.md)を得る必要があります。

[Augmentation](../basic/augmentations.md) は、倍率という形で永続的なアップグレードを与えます。
序盤は倍率の増加量が小さいため、あまり強力ではありません。
しかし、[Augmentation](../basic/augmentations.md) の効果は**互いに掛け合わさって**積み上がるため、多くの [Augmentation](../basic/augmentations.md) をインストールしていくほど、効果は大きく伸びていきます。

そのため、序盤は [Augmentation](../basic/augmentations.md) よりもホームコンピューターの[RAM](../basic/ram.md)アップグレードに投資することをおすすめします。
多くの[スクリプト](../basic/scripts.md)を動かせるだけの[RAM](../basic/ram.md)があれば、ずっと多くのお金を稼げます。その後で改めて、すべての [Augmentation](../basic/augmentations.md) を入手すればよいのです。

今のところ、最低限 `CyberSec` から `Neurotrainer I` [Augmentation](../basic/augmentations.md) を購入することをおすすめします。
お金に余裕があれば、`BitWire` と、`NeuroFlux Governor` (`NFG`) [Augmentation](../basic/augmentations.md) の数レベルも取得するとよいでしょう。
ただし、[Augmentation](../basic/augmentations.md) を 1 つ購入するたびに、**次に購入する価格が 90% 上がる**ことに注意してください。ですから、一番高価な [Augmentation](../basic/augmentations.md) から先に購入しましょう。
心配はいりません。[Augmentation](../basic/augmentations.md) をインストールすると、その価格は元の値に戻ります。

## 次のステップ

このガイドの手順解説パートはここで終わりです!
ゲームにはまだまだ探索すべきことがたくさんあります。
このガイドで扱っていない機能も多くありますし、遊び続けると解放される要素はさらに多くあります!

また、API ドキュメントもぜひ確認してください。
さまざまな作業を自動化する[スクリプト](../basic/scripts.md)を書くことこそ、このゲームの醍醐味だと私は思います!

近いうちに検討するとよいことを、以下にいくつか挙げます。

## Augmentation のインストール(およびリセット)

[Augmentation](../basic/augmentations.md) を購入していれば、その効果を得るにはインストールが必要です。
[Augmentation](../basic/augmentations.md) のインストールは、ゲームの「ソフトリセット」または「プレステージ」の仕組みです。

[Augmentation](../basic/augmentations.md) をインストールするには、左側のナビゲーションメニューの `Augmentations` タブ (Alt + a) に移動してください。
購入したすべての [Augmentation](../basic/augmentations.md) の一覧が表示されます。
その下には `Install Augmentations` と書かれたボタンがあります。
ご注意ください。このボタンをクリックすると、(以前のセーブデータを読み込まない限り)取り消すことはできません。

## スクリプトの起動処理を自動化する

[Augmentation](../basic/augmentations.md) をインストールするたびに、すべての[スクリプト](../basic/scripts.md)は停止されるので、もう一度実行し直す必要があります。
毎回これを行うのは非常に面倒なので、起動処理を自動化する[スクリプト](../basic/scripts.md)を書くとよいでしょう。
以下は、起動用[スクリプト](../basic/scripts.md)の簡単な例です。
好みに合わせて自由に変更してください。

```js
/** @param {NS} ns */
export async function main(ns) {
  // Array of all servers that don't need any ports opened
  // to gain root access. These have 16 GB of RAM
  const servers0Port = ["sigma-cosmetics", "joesguns", "nectar-net", "hong-fang-tea", "harakiri-sushi"];

  // Array of all servers that only need 1 port opened
  // to gain root access. These have 32 GB of RAM
  const servers1Port = ["neo-net", "zer0", "max-hardware", "iron-gym"];

  // Copy our scripts onto each server that requires 0 ports
  // to gain root access. Then use nuke() to gain admin access and
  // run the scripts.
  for (let i = 0; i < servers0Port.length; ++i) {
    const serv = servers0Port[i];

    ns.scp("early-hack-template.js", serv);
    ns.nuke(serv);
    ns.exec("early-hack-template.js", serv, 6);
  }

  // Wait until we acquire the "BruteSSH.exe" program
  while (!ns.fileExists("BruteSSH.exe")) {
    await ns.sleep(60000);
  }

  // Copy our scripts onto each server that requires 1 port
  // to gain root access. Then use brutessh() and nuke()
  // to gain admin access and run the scripts.
  for (let i = 0; i < servers1Port.length; ++i) {
    const serv = servers1Port[i];

    ns.scp("early-hack-template.js", serv);
    ns.brutessh(serv);
    ns.nuke(serv);
    ns.exec("early-hack-template.js", serv, 12);
  }
}
```

## ちょっとしたヒント

- ゲーム序盤は、お金を[Augmentation](../basic/augmentations.md)に使うより、[RAM](../basic/ram.md)のアップグレードや新しいクラウド[サーバー](../basic/servers.md)の購入に使う方がよいです
- [サーバー](../basic/servers.md)にお金が多いほど、`hack()` と `grow()` 関数の効果は高くなります。
  これは両方の関数が、固定額ではなく割合で作用するからです。`hack()` は[サーバー](../basic/servers.md)の利用可能な総額の一定割合を盗み取り、`grow()` は[サーバー](../basic/servers.md)のお金を X% 増やします。
- [サーバー](../basic/servers.md)に保持できるお金の量には上限があります。
  この上限値は[サーバー](../basic/servers.md)ごとに異なります。
  `getServerMaxMoney()` 関数で、この最大値を確認できます。
- ゲームのこの段階では、戦闘系のステータス(strength、defense など)はハッキングのステータスほど役立ちません。
  戦闘系ステータスの経験値を得るために、時間やお金を使いすぎないでください。
- 経験則として、ハッキングの対象は `MaxMoney / MinimumSecurityLevel` の比率が最も高く、かつ `RequiredHackingLevel` がハッキングレベルの半分未満の[サーバー](../basic/servers.md)にするとよいでしょう。
