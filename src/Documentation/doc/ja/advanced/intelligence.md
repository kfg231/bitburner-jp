# Intelligence

Intelligence は、次のいずれかの方法で使用できるスキルです。

- 永続的に: 初めて [BitNode-5](bitnodes.md) をクリアし、[Source-File 5.1](sourcefiles.md) を入手した後。
- 一時的に: [BitNode-5](bitnodes.md) の中で、それをクリアして最初の Source-File レベルを入手する前。

Intelligence の特徴は、完全に解放されると BitNode をまたいで引き継がれ、1 にリセットされることがない点です。唯一の例外は、Source-File 5.1 を入手する_前_の BitNode-5 の中です。Source-File 5.1 を入手しないまま、BitNode-5 以外の別の BitNode に入るために途中で離れた場合、それまでに得た Intelligence は 0 にリセットされます。逆に、BitNode-5 で得た Intelligence を、その BitNode をクリアするまで続けた場合は保持されます。その時点以降、Intelligence は完全に解放されており、永続的なスキルとなるためです。

Intelligence のもう一つの特徴は、永続的であり、さまざまなボーナスを提供することから、他のスキルと比べて経験値の獲得がどれだけ遅いかという点です。

## Intelligence が強化するもの

- Bladeburner
  - アクションの成功率
  - Field Analysis の効果
- 犯罪の成功率
- Darknet
  - `authenticate()` の速度
  - `heartBleed()` の速度
  - `labradar()` の速度
  - `labreport()` の速度
- 派閥と企業の仕事での評判ボーナス
- Grafting の速度
- ハッキング
  - `hack()`、`grow()`、`weaken()` の速度
  - `hack()` の成功率
- 潜入
  - 潜入難易度の低下
  - 潜入報酬
- プログラム作成
  - 作成速度
  - 必要なハッキングスキルレベル
- `share()` の実効スレッド数の倍率
- Sleeve
  - ショック回復の速度（Sleeve 1 体あたり）
  - 同期の速度（Sleeve 1 体あたり）

## Intelligence の経験値を得る方法

- Bladeburner
  - Contracts
  - Operations
  - Black Ops
- 犯罪
  - Rob Store
  - Larceny
  - Bond Forgery
  - Grand Theft Auto
  - Kidnap
  - Assassination
  - Heist
- BitNode を破壊する
- Grafting
- プログラム作成
- Singularity API
  - `goToLocation()`
  - `installAugmentations()`
  - `joinFaction()`
  - `manualHack()`
  - `purchaseTor()`
  - `purchaseAugmentation()`
  - `purchaseProgram()`
  - `travelToCity()`
  - `upgradeHomeCores()`
  - `upgradeHomeRam()`
- 勉強
- ターミナルの `hack` コマンド

## Source-File 5 の上書き

BitNode に入るとき、すでに所持している Source-File 5 のレベルを上書きするオプションがあります。Source-File 5 のレベルを 0 に設定しても、Intelligence の経験値の進捗はリセット_されず_、Intelligence の経験値を得る能力も失われません。

## Intelligence の上書き

BitNode に入るとき、Intelligence スキルのレベルを上書きするオプションがあります。この機能で値を設定すると、その値が現在の値より低い場合に限り、あなたの Intelligence と Sleeve の Intelligence が一時的にその値に設定されます。例えば次のとおりです。

- あなたの Intelligence が 1000 で、この値を 500 に設定した場合、あなたの Intelligence は一時的に 500 になります。
- Sleeve の Intelligence が 200 で、この値を 500 に設定した場合、その Sleeve の Intelligence は引き続き 200 のままです。

なお、Intelligence の経験値は通常どおり獲得されます。

例として、Intelligence の経験値が 1e6（Intelligence スキル = 242）あり、Intelligence の上書きを 100 に設定したとします。BitNode の開始時、あなたの Intelligence スキルは 100 に設定されます（Intelligence の経験値で約 11255.318 相当）。

BitNode 中に 500e3 の Intelligence の経験値を獲得すると、あなたの Intelligence スキルは 220 まで上がります（Intelligence の経験値の合計 = 11255 + 500e3 = 511255）。bitflume を実行すると、BitNode 中に獲得した経験値が元の経験値に加算されます。その後、あなたの Intelligence スキルは 255 になります（Intelligence の経験値の合計 = 1e6 + 500e3 = 1.5e6）。

上書きされた Intelligence は、キャラクター概要に表示されます。マウスをその上に置くと、元の値を確認できます。
