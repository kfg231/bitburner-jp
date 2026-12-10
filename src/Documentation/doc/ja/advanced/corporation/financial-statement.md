# 財務諸表

## 総資産

`TotalAssets` は次の合計です:

- 資金(Funds)。
- 各事業部について:
  - 事業部の `RecoupableValue`。次の合計の半分です:
    - 業界の開始コスト。
    - その事業部が展開している各都市について(Sector-12 を除く):
      - オフィスの初期コスト。
      - 倉庫の初期コスト。
  - 出力素材: `material.stored * material.averagePrice`。
  - 製品: `product.stored * product.productionCost`。

この値は `TotalAssets` と `PreviousTotalAssets` で追跡されます。

資金は、「アクション」(お茶の購入、パーティーの開催、アップグレードの購入など)ごとに `gainFunds` / `loseFunds` によって増減します。各アクションは「長期」(`FundsSourceLongTerm`)か「短期」(`FundsSourceShortTerm`)のどちらかです。アクションが「長期」の場合、`totalAssets` も変更されます。

```typescript
if (LongTermFundsSources.has(source)) {
  this.totalAssets += amt;
}
this.funds += amt;
```

`FundsSourceLongTerm` と `FundsSourceShortTerm` は `FundsSource.ts` にあります。

## 評価額

サイクルごとの評価額:

- AssetDelta:

$$
AssetDelta = \frac{TotalAssets - PreviousTotalAssets}{10}
$$

- 上場前(Pre-IPO):
  - `AssetDelta` が 0 より大きい場合、評価額の計算に使われます。
  - 計算式:
    $$Valuation = \left( 10^{10} + \frac{Funds}{3} + AssetDelta\ast 315000 \right)\ast\left( \sqrt[12]{1.1} \right)^{NumberOfOfficesAndWarehouses}$$
  - 評価額は百万単位で切り捨てられます。
- 上場後(Post-IPO):
  - `AssetDelta` は `DividendRate` の影響を受けます:
    $$AssetDelta = AssetDelta\ast(1 - DividendRate)$$
  - 計算式:

$$
Valuation = (Funds + AssetDelta\ast 85000)\ast\left(\sqrt[12]{1.1}\right)^{NumberOfOfficesAndWarehouses}
$$

- 評価額の最小値は $10^{10}$ です。
- 評価額には `CorporationValuation` が掛けられます。多くの BitNode では、この倍率によって Corporation が弱体化されます。

Corporation の評価額は、直近 10 サイクルの評価額の平均です。

Corporation の評価額が 100e12 以上になると、派閥への評判のための賄賂が解禁されます。交換レートは 1e9 につき 1 評判です。

## 投資オファー

投資ラウンドは 4 回あります。

各ラウンドには、それぞれ `FundingRoundShares` と `FundingRoundMultiplier` があります。

- $FundingRoundShares = [0.1, 0.35, 0.25, 0.2]$
- $FundingRoundMultiplier = [3, 2, 2, 1.5]$

計算式:

$$
Offer = CorporationValuation\ast FundingRoundShares\ast FundingRoundMultiplier
$$

分析:

- オファーは `Funds`、`AssetDelta`、`NumberOfOfficesAndWarehouses` に依存します。
  - `Funds` は通常、事業部を強化するために使い切られます。
  - `NumberOfOfficesAndWarehouses` は倍率の指数です。[ダミーの事業部](./miscellany.md)を作ることで増やせます。資金が十分にあるラウンド 3 以降で、より高いオファーを得る簡単な方法です。
  - `AssetDelta` には 315000 が掛けられるため、オファーの主な源になります。
- 生産したすべてのユニットを売り切れ、追加のブースト素材を購入しないと仮定すると、`AssetDelta` は資金の差分であり、資金の差分は利益です。そのため、利益を上げることに最大限努める必要があります。

## 配当と貢納(Tribute)の修正値

配当は `TributeModifier` と呼ばれるペナルティの修正値によって悪影響を受けます。`TributeModifier` は `CorporationSoftcap` に依存します。BN3 では `CorporationSoftcap` は 1 です。

$$
TributeModifier = 1.15 - CorporationSoftcap
$$

`ShadyAccounting` は `TributeModifier` を 0.05 下げます。

`GovernmentPartnership` は `TributeModifier` を 0.1 下げます。

計算式:

$$
TotalDividends = DividendRate\ast(Revenue - Expenses)\ast 10
$$

$$
Dividend = \left(OwnedShares\ast\frac{TotalDividends}{TotalShares}\right)^{1 - TributeModifier}
$$

内部留保(Retained earning):

$$
RetainedEarning = (1 - DividendRate)\ast(Revenue - Expenses)\ast 10
$$

配当はプレイヤーの資金に加算されます。内部留保は Corporation の資金に加算されます。つまり `DividendRate` を上げると、Corporation の評価額は下がります。

## 株式

自己資金:

- 費用 150b。
- 発行済み株式の総数: 1b。
- 初期保有株式: 1b。

シード資金を使用:

- 費用はかかりません。
- 発行済み株式の総数: 1.5b。
- 初期保有株式: 1b。

各投資ラウンドでは、投資家が初期保有株式の一定割合を受け取ります。各ラウンドの割合は `FundingRoundShares` にあります。

Corporation が自己資金で、CEO の地位を売却した場合、次の Corporation を作るのに必要なのは 50b だけです。

`TargetSharePrice`:

$$
OwnershipPercentage = \frac{OwnedShares}{TotalShares}
$$

$$
TargetSharePrice = \frac{CorporationValuation*\left(0.5+\sqrt{OwnershipPercentage}\right)}{TotalShares}
$$

Corporation が上場すると、初期の株価は `TargetSharePrice` になります。

株価は START 状態で更新されます。

$$
SharePrice = \begin{cases} SharePrice\ast(1 + Math.random()\ast 0.01), & SharePrice \leq TargetSharePrice \newline SharePrice\ast(1 - Math.random()\ast 0.01), & SharePrice > TargetSharePrice\end{cases}
$$

株価の最小値は 0.01 です。

新株の発行:

- 新株の最大数は発行済み株式総数の 20% です。
- 発行する新株の数は 1000 万の倍数でなければなりません。
- 新株の価格:

$$
NewOwnershipPercentage = \frac{OwnedShares}{TotalShares+NewShares}
$$

$$
NewSharePrice = \frac{CorporationValuation\ast\left(0.5+\sqrt{NewOwnershipPercentage}\right)}{TotalShares}
$$

- 利益:

$$
Profit = {NewShares\ast(SharePrice + NewSharePrice)}\ast{0.5}
$$

- 利益は Corporation の資金に加算されます。
- `DefaultCooldown` は 4 時間です。
- クールダウン:

$$
Cooldown = DefaultCooldown\ast\frac{TotalShares}{10^{9}}
$$

- 新株の一部は `InvestorShares` に加算されます。残りは `IssuedShares` に加算されます。
  - `MaxPrivateShares`:
    $$MaxPrivateShares = {NewShares}\ast{0.5}\ast\frac{InvestorShares}{TotalShares}$$
  - `PrivateShares` は 0 から `MaxPrivateShares` の間でランダムに決まり、1000 万単位に丸められます。
  - `InvestorShares`:
    $$InvestorShares = InvestorShares + PrivateShares$$
  - `IssuedShares`:
    $$IssuedShares = IssuedShares + NewShares - PrivateShares$$

株式の売却:

- 保有株式をすべて売ることはできません。
- 一度に $10^{14}$ 株より多く売ることはできません。
- クールダウンは 1 時間です。
- 売却された株式は `IssuedShares` に加算されます。

株式の買い戻し:

- 発行された株式だけを買い戻せます。政府(シード資金を使った場合)や投資家が保有する株式は買い戻せません。
- 株式は市場価格の 10% 割増で買い戻さなければなりません。
- Corporation の資金で株式を買い戻すことはできません。自分の資金で購入しなければなりません。
- 一度に $10^{14}$ 株より多く買い戻すことはできません。

売却または買い戻された株式は、複数の「イテレーション」で処理されます。

- 各イテレーションで処理される株式数は shareSalesUntilPriceUpdate です。デフォルト値は $10^6$ です。
- 株価は各イテレーションで再計算されます。

$$
OwnershipPercentage = \frac{OwnedShares - ProcessedShares}{TotalShares}
$$

$$
TargetSharePrice = \frac{CorporationValuation\ast\left(0.5 + \sqrt{OwnershipPercentage}\right)}{TotalShares}
$$

$$
SharePrice = \begin{cases} SharePrice\ast 1.005, SharePrice \leq TargetSharePrice \newline SharePrice\ast 0.995, SharePrice > TargetSharePrice\end{cases}
$$
