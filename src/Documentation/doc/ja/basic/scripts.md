# 始める前に

スクリプトを書き始める前に、[`for`/`while` ループ](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for)、[`if`/`else` などの条件分岐](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else)、[`functions`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions)、[`arrays`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)、[`variables`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const) といったプログラミングの基本的な概念に慣れておくことを強くおすすめします。ただし、基本的なスキルからで構いません。練習しながら学べます。

プログラミングについて少し学びたい場合は、[このページ](../programming/learn.md)を見てください。

# スクリプト

Bitburner で書くスクリプトは実際に動作する JavaScript であり、基本的なハッキングのロジックや、ゲーム内のほぼすべての仕組みを自動化するために使えます。

スクリプトを実行するには、ゲーム内の [RAM](ram.md) が必要です。スクリプト1つあたりの最低コストは 1.6 GB です。
より複雑なスクリプトや API 関数には、一般的により多くの [RAM](ram.md) が必要になります。RAM は、さまざまな方法で増やせます。
スクリプトは、root アクセス権を持つ任意の [サーバー](servers.md) で実行できます。ただし、見つけたサーバーすべてが使用可能な RAM を持っているとは限りません。

## スクリプトはオフラインでどう動くか

Bitburner は実際の JavaScript であるため、いくつかの癖や制約もあります。
そのため、Bitburner のスクリプトがいつでも同じように動くわけではありません。
ただし、Bitburner が起動していないときも、お金と経験値は少ないペースで獲得し続けます。
詳細は [スクリプトのオフライン時の動作](../programming/offlineandbonustime.md) を参照してください。

## スクリプトの識別

多くのコマンドや関数は、同じサーバーまたは別のサーバーで実行中の他のスクリプトを対象にします。
そのため、影響を与えたいスクリプトを指定する方法が必要です。

スクリプトを識別する1つ目の方法は、一意の PID (Process IDentifier) を使うことです。
PID の番号は `ns.run()`、`ns.exec()` などから返され、`ns.ps()` の出力にも表示されます。

2つ目の方法は、ファイル名、ホスト名、**および**引数で識別することです。
ただし、同じ引数のスクリプトを複数実行することはよくあるため、この方法ではスクリプトを**一意に**特定できるとは限りません。
複数の一致がある場合、ほとんどの関数は任意の1つ(通常は最も古いもの)を返します。

ファイル名で検索する場合、引数は**完全に**一致している必要があります。渡す引数の順番と[型](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof)の両方が重要です。

## ほかのスクリプトの参照

ファイルを参照するには、`functions` で**完全な**絶対パスを指定する必要があります。
例えば次のとおりです:

```js
ns.run("/scripts/hacking/helpers.myHelperScripts.js");
ns.rm("/logs/myHackingLogs.txt");
ns.rm("thisIsAFileInTheRootDirectory.txt");
```

ファイルがルートディレクトリにない場合、完全なファイルパスは必ず斜線 (/) で始まる必要があります。
ターミナルコマンドでの参照については、[ターミナル](terminal.md) を参照してください。

## スクリプトの引数

スクリプトを実行するとき、[フラグ](../../../../../markdown/bitburner.ns.flags.md)と[引数](../../../../../markdown/bitburner.ns.args.md)を使えます。スクリプトのロジックはこれらにアクセスして処理できるため、コードを書き直さなくても、異なる結果を得たり、別のターゲットを攻撃したりでき、スクリプトの設計に柔軟性が生まれます。例えば次のとおりです:

```text
$ run hack.js "harakiri-sushi"
$ run hack.js "silver-helix"
```

## スクリプトのマルチスレッド化

スクリプトは複数のスレッドで実行できます。これを「マルチスレッド化」と呼びます。
マルチスレッド化は `ns.hack()`、`ns.grow()`、`ns.weaken()` の各メソッドの呼び出しすべてに影響し、その効果は使用したスレッド数に応じて倍増します。
例えば、1スレッドで実行したスクリプトが \$10,000 をハッキングできる場合、同じスクリプトを5スレッドで実行すると \$50,000 をハッキングできます。

[注意 -- スクリプトは、現実的な意味で本当にマルチスレッド化されるわけではありません。JavaScript は「シングルスレッド」のプログラミング言語だからです。]

スクリプトを「マルチスレッド化」した場合の合計 [RAM](ram.md) のコストは、スクリプト1つ分の [RAM](ram.md) コストに、使用するスレッド数を掛けるだけで計算できます。[[`ns.getScriptRam()`](../../../../../markdown/bitburner.ns.getscriptram.md) または後述の `mem` ターミナルコマンドを参照してください]

## 終わらないスクリプト

スクリプトを終わらせず、特定の作業を延々と続けさせたい場合があります。
その場合は、`while (true)` のような無限ループでスクリプトを書きます。

ただし、注意しないと、ゲームがクラッシュすることがあります。
ループ内のコードが一定時間 `await` しないと、ほかのスクリプトやゲーム自体に処理の時間を与えられなくなります。

この潜在的なバグを見つけやすくするため、中に `await` 文がない `while (true)` ループはすべてマークされます。
スクリプトエディタの左側に赤い装飾が表示され、この問題が示されます。

もしこれが見落としではないと確信している場合は、ループの直前に `// @ignore-infinite` というコメントを書けば、警告を抑制できます。

## ターミナルでのスクリプトの操作

スクリプトを扱うときに役立つ [ターミナル](terminal.md) のコマンドは次のとおりです:

**check [script] [args...]**

名前と引数で指定したスクリプトのログを [ターミナル](terminal.md) に表示します。
スクリプトは名前だけでなく引数によっても一意に識別されることを忘れないでください。また、引数はスペースで区切ってください。
例えば、引数 `foodnstuff` を付けて `foo.js` スクリプトを実行した場合、'check' で確認するには、`check` コマンドにも `foodnstuff` を引数として付ける必要があります:

```text
$ check foo.js foodnstuff
```

**free**

現在のサーバーの [RAM](ram.md) の使用状況と空き状況を表示します。

**kill [pid]** または **kill [script] [args...]**

指定した PID、またはスクリプト名と引数で実行中のスクリプトを停止します。
スクリプトは名前だけでなく引数によっても識別されることを忘れないでください。また、引数はスペースで区切ってください。
例えば、引数 `1` と `2` を付けて `foo.js` スクリプトを実行した場合、`kill foo.js` とだけ入力しても機能しません。
代わりに次のように入力してください:

```text
$ kill foo.js 1 2
```

**mem [script] [-t] [n]**

スクリプトを "n" スレッドで実行するのに必要な [RAM](ram.md) の量を確認します。

```text
$ mem [scriptname] -t n
$ mem hack.js -t 500
```

**nano [script]**

スクリプトを作成または編集します。
スクリプト名は、スクリプトの拡張子(.js、.jsx、.ts、.tsx)で終わる必要があります。テキストの拡張子(.txt、.json、.css)を持つテキストファイルも作成できます。

**ps**

現在の [サーバー](servers.md) で実行中のすべてのスクリプトを表示します。

**rm [script]**

[サーバー](servers.md) からスクリプトを完全に削除します。セーブデータのインポートによってのみ元に戻せます。

**run [script] [-t] [n] [args...]**

指定した引数を付けて、スクリプトを n スレッドで実行します。
各引数はスペースで区切ってください。
スレッド数と引数はどちらも省略可能です。
どちらも指定しない場合、スクリプトは1スレッド、引数なしで実行されます。

例:

`foo.js` を、1スレッド、引数なしで実行する:

```text
$ run foo.js
```

`foo.js` を、10スレッド、引数なしで実行する:

```text
$ run foo.js -t 10
```

`foo.js` を、1スレッド、3つの引数 `[foodnstuff, sigma-cosmetics, 10]` で実行する:

```text
$ run foo.js foodnstuff sigma-cosmetics 10
```

`foo.js` を、50スレッド、1つの引数 `foodnstuff` で実行する:

```text
$ run foo.js -t 50 foodnstuff
```

**tail [pid]** または **tail [script] [args...]**

PID、またはファイル名と引数で指定したスクリプトのログを表示します。
スクリプトは、ファイル名だけでなく引数によっても識別されることを忘れないでください。
例えば、引数 `foodnstuff` を付けて `foo.js` スクリプトを実行した場合、`tail` で確認するには、次のように `tail` コマンドにも `foodnstuff` 引数を付ける必要があります:

```text
$ tail foo.js foodnstuff
```

**top**

サーバーで実行中のすべてのスクリプトと、それぞれの [RAM](ram.md) の使用量を表示します。

```text
$ top
```
