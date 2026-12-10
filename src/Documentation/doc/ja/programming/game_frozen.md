# ゲームがフリーズ、または止まっていますか？

## スクリプトの無限ループ

### 概要

ゲームがどのような形であれフリーズしたり止まったりしている場合、最も可能性が高い原因は、スクリプト内の無限ループです。
フリーズから復帰するには、URL に `?noScripts` を付けてゲームを起動します。

[フリーズを回避するリンク](https://bitburner-official.github.io?noScripts)

Steam 版をプレイしている場合は、メニューの「Reloads => Reload & Kill All Scripts」オプションを使うと、スクリプトを実行せずにゲームを再読み込みできます。

コマンドラインから実行ファイルを起動している場合は、`--no-scripts` パラメータを使用できます。

### 無限ループを修正する

次に、スクリプトを修正するために、無限ループの中に必ず `sleep()` か、`hack()` や `grow()` などの時間を消費する関数を入れてください。

```js
// This is an infinite loop that does something
while (true) {
  // Other code
  doSomething();
  // Add a 1s sleep to prevent freezing
  await ns.sleep(1000);
}
```

また、すべての while ループが `await` された関数または `break` に到達するようにしてください。たとえば次のスニペットには `sleep()` 関数がありますが、それも、条件による break も決して到達しないため、ゲームがクラッシュします。

```js
while (true) {
  let currentMoney = ns.getServerMoneyAvailable("n00dles");
  const maxMoney = ns.getServerMaxMoney("n00dles");
  if (currentMoney < maxMoney / 2) {
    await ns.grow("n00dles");
  }
  if (currentMoney === maxMoney) {
    break;
  }
}
```

たとえば `n00dles` の現在の資金が最大資金の 75% である場合、スクリプトは `grow()` にも `break` にも到達せず、ゲームがクラッシュします。
最初の例のように sleep を追加するか、`await` された関数や `break` が必ず到達するようにコードを変更すれば、クラッシュは防げます。

スタートガイドにあるサーバー購入スクリプトをスクリプトに書き換えるときによくある無限ループは、ループ条件の変化が条件付きになっている while ループです。

```js
const ram = 8;
let i = ns.cloud.getServerNames().length;

while (i < ns.cloud.getServerLimit()) {
  if (ns.getServerMoneyAvailable("home") > ns.cloud.getServerCost(ram)) {
    const hostname = ns.cloud.purchaseServer("cloud-server-" + i, ram);
    ns.scp("early-hack-template.js", hostname);
    ns.exec("early-hack-template.js", hostname, 3);
    ++i;
  }
}
```

プレイヤーの現在の資金でサーバーを購入するのに足りない場合、`if` の条件は偽になり、`++i` には到達しません。
スクリプトには `sleep()` がなく、`if` が真にならない限り値 `i` は変わらないため、ゲームがクラッシュします。
常に到達する `sleep()` を追加すれば、クラッシュは防げます。

### デバッガーを使う

無限ループがどこにあるかわからない場合は、デバッガーの一時停止ボタンを使えます。

最初のステップは、ブラウザに組み込まれている開発者ツールを開くことです。

- Web 版:
  - Windows/Linux: Ctrl + Shift + I または F12
  - macOS: Cmd + Option + I
- Steam 版:
  - メニュー: Debug => Activate
  - ショートカット:
    - Windows/Linux: F12
    - macOS: Cmd + Option + I

開発者ツールで次の操作を行います。

- Sources タブ（Chrome/Safari）または Debugger タブ（Firefox）を開きます。
- 一時停止ボタンをクリックします。通常は ⏸ のような形をしており、Sources/Debugger タブの右側にあります。

これで実行が一時停止するので、無限ループをデバッグできます。呼び出しスタックもとても役に立ちます。

## 画面が真っ黒になる

ゲーム自体はクラッシュしていないのに、ゲーム画面が真っ黒になる場合は、ゲームが同時に実行しているスクリプトの数が多すぎることが原因です（ゲームはブラウザ上で動作し、各タブが使用できるメモリ量には限りがあり、それを超えるとクラッシュします）。
実行しているスクリプトやお使いのハードウェアによって、この数は 50000 から 100000 インスタンスの間で変わります（バージョン 2.0.2 の場合。それ以前のバージョンでは、この数はその約 5 分の 1 でした）。
これを防ぐには、スクリプトをできるだけマルチスレッド化するようにしてください。

## バグ

それ以外の場合、ゲームはバグによりフリーズ、または止まっている可能性があります。
バグを報告するには、[こちら](../../../../../CONTRIBUTING.md#reporting-bugs)のガイドラインに従ってください。
