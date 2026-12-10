# ゲーム内で TypeScript と React を使う方法

Bitburner は TypeScript と React をそのままサポートしています。

TypeScript のスクリプトは `.ts` ファイルで書けます。また、`.jsx` と `.tsx` ファイルの中では jsx 構文を使えます。`run` コマンドで通常の JS ファイルと同じように実行できます。例えば、次のセクションの `timer.tsx` は、ターミナルタブで `run timer.tsx` を実行すると動かせます。

## 例

`ns.printRaw` と `ns.tprintRaw` を使うと、ログとターミナルに React 要素を描画できます。

```tsx
// timer.tsx
function Timer() {
  const [seconds, setSeconds] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((seconds) => seconds + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return <div>Seconds: {seconds}</div>;
}

export async function main(ns: NS) {
  ns.ui.openTail();
  ns.printRaw(<Timer />);
  await ns.asleep(10000);
}
```
