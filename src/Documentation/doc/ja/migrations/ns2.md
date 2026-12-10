# 「Netscript 2」移行ガイド

以前のバージョンでは、ゲームは2種類のスクリプト形式に対応していました。

- `.script`（「Netscript 1」または「NS1」と呼ばれることもあります）ファイルは、2009年版の JavaScript（ES5）をベースにしたインタープリターで実行されます。

- `.js`（「Netscript 2」または「NS2」と呼ばれることもあります）ファイルは、Web ブラウザが直接実行するネイティブの JavaScript です。ネイティブ JS として実行されるため、お使いの Web ブラウザがサポートしている最新の JavaScript の機能は `.js` ファイルでも使えます。

`.script` ファイルの実行対応は、バージョン 3.0 で削除されました。

## なぜ何かを変更する必要があるのですか？

ES5 のコードはすべて今でも有効な JavaScript なので、古いコードを単に `.js` に名前変更するだけでは動かないのはなぜか、と思われるかもしれません。このセクションでは、主な違いを説明します。

- **API へのアクセス方法**: `.script` ファイルでは、ゲーム API はファイルのトップレベルのスコープで、まるでグローバルスコープにあるかのように利用できます。`.js` ファイルでは、ゲーム API はスクリプトの `main` 関数の引数として渡され、トップレベルのスコープでは利用できません。
- **実行の違い**: `.script` ファイルを実行すると、ファイルの先頭からコードの実行が始まります。`.js` ファイルを実行すると、`main` 関数が起動します（ゲーム API は、通常 `ns` という名前の最初の引数として渡されます）。
- **タイミングの違い**: `.script` ファイルでは、文と文の間に自動的な遅延が入ります。`.js` ファイルでは、コードはネイティブに実行されるため、組み込みの遅延はありません。必要な遅延は手動で追加しなければなりません。

## スクリプト移行の基本手順

1. スクリプト全体を、次のようにエクスポートされた main 関数の中に入れます。

```js
/** @param {NS} ns */
export async function main(ns) {
  // your code here
}
```

2. すべてのゲーム関数やオブジェクト（`ns.hack()` や `ns.args` など）の前に `ns.` を付けます。
3. 関数が `Promise` を返す場合は、その前に `await` キーワードを付ける必要があります（JSDoc コメントがあれば、関数にカーソルを合わせて戻り値の型を確認できます）。`async` と宣言された関数だけが `await` を使えることに注意してください。また、通常は自分で書いた `async` 関数の呼び出しにも `await` を付けるべきです。
4. 強制的な遅延がないため、遅延を手動で追加しないと無限ループでゲームが固まります。そのようなループでは、少なくとも 1 回は関数（通常は `ns.sleep()`）を `await` して、これを避けるべきです。
5. 最近の JavaScript では、変数の宣言に `var` キーワードがほとんど使われなくなっています。`let`、または変数が再代入されない場合は `const` の使用が推奨されます。この変更は必須ではありません。

## 移行の例

元のコード（`early-hacking-template.script`）:

```js
var target = "n00dles";
var moneyThresh = getServerMaxMoney(target) * 0.9;
var securityThresh = getServerMinSecurityLevel(target) + 5;

while (true) {
  if (getServerSecurityLevel(target) > securityThresh) {
    weaken(target);
  } else if (getServerMoneyAvailable(target) < moneyThresh) {
    grow(target);
  } else {
    hack(target);
  }
}
```

移行後のコード（`early-hacking-template.js`）:

```js
/** @param {NS} ns */
export async function main(ns) {
  const target = "n00dles";
  const moneyThresh = ns.getServerMaxMoney(target) * 0.9;
  const securityThresh = ns.getServerMinSecurityLevel(target) + 5;

  while (true) {
    if (ns.getServerSecurityLevel(target) > securityThresh) {
      await ns.weaken(target);
    } else if (ns.getServerMoneyAvailable(target) < moneyThresh) {
      await ns.grow(target);
    } else {
      await ns.hack(target);
    }
  }
}
```

## その他の問題やエッジケース

移行について追加のサポートが必要な場合は、[公式 Discord サーバー](https://discord.gg/TFc3hKD)に参加してください。
