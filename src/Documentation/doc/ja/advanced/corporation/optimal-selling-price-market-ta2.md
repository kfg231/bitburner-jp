# 最適な販売価格 - Market-TA2

## 市場価格と価格上限

市場価格:

- 素材: `material.marketPrice`。
- 製品: `product.productionCost`。この値は `ProductMarketPriceMult`、入力素材の `MarketPrice`、`Coefficient` に基づきます。
  - $n = {Number\ of\ input\ materials}$
  - $ProductMarketPriceMult = 5$

$$
ProductMarketPrice = ProductMarketPriceMult\ast\sum_{i = 1}^{n}{MaterialMarketPrice_i\ast MaterialCoefficient_i}
$$

価格上限(Markup limit): 販売数量が悪影響を受け始めるまでに、市場価格からどこまで価格を上げられるかを示す値です。
例: ある製品の MarketPrice = 5000、MarkupLimit = 700 とします。販売価格を 5700 以下に設定すれば、この製品の販売数量はペナルティを受けません。

- 素材:

$$
MaterialMarkupLimit = \frac{MaterialQuality}{MaterialMarkup}
$$

- 製品:

$$
ProductMarkupLimit = \frac{Max(ProductEffectiveRating,0.001)}{ProductMarkup}
$$

## 販売数量

`MaxSalesVolume` は、SALE 状態で販売できる最大数量です。

`PotentialSalesVolume` は、理論上の販売数量です。

`MarkupMultiplier` は、販売価格、市場価格、価格上限に応じて区分関数で定義されます。

$$
MaxSalesVolume = PotentialSalesVolume\ast MarkupMultiplier
$$

### 潜在販売数量

`PotentialSalesVolume` は次の要素に依存します:

- 素材の品質と製品の実効評価(effective rating)。
- Business の社員数。
- Advert。
- 需要(Demand)と競争(Competition)。
- ABC SalesBots。

これは 6 つの倍率の積です:

$$
PotentialSalesVolume = \ ItemMultiplier\ast BusinessFactor\ast AdvertFactor\ast MarketFactor\ast SaleBotsBonus\ast ResearchBonus
$$

- 品質/実効評価の倍率:
  - 素材:
    $$ItemMultiplier = MaterialQuality + 0.001$$
  - 製品:
    $$ItemMultiplier = 0.5\ast(ProductEffectiveRating)^{0.65}$$
- Business 係数:
  - `BusinessProduction = 1 + office.employeeProductionByJob["Business"]`

$$
{BusinessFactor = (BusinessProduction)}^{0.26} + \left({BusinessProduction}\ast{0.0001}\right)
$$

- Advert 係数:

$$
AwarenessFactor = (Awareness + 1)^{IndustryAdvertisingFactor}
$$

$$
PopularityFactor = (Popularity + 1)^{IndustryAdvertisingFactor}
$$

$$
RatioFactor = \begin{cases}Max(0.01,\frac{Popularity + 0.001}{Awareness}), & Awareness \neq 0 \newline 0.01, & Awareness = 0 \end{cases}
$$

$$
AdvertFactor = (AwarenessFactor\ast PopularityFactor\ast RatioFactor)^{0.85}
$$

- 市場係数:

$$
MarketFactor = Max\left(0.1,{Demand\ast(100 - Competition)}\ast{0.01}\right)
$$

- 企業のアップグレード効果: `SalesBots` のボーナス。
- 事業部の研究ボーナス: 現在は常に 1 です。販売ボーナスを上げる研究はまだありません。

### 価格倍率(Markup multiplier)

$$
MarkupMultiplier = \begin{cases}10^{12} & SellingPrice \in (-\infty, 0] \newline \frac{MarketPrice}{SellingPrice} & SellingPrice \in (0, MarketPrice] \newline 1 & SellingPrice \in (MarketPrice, MarketPrice + MarkupLimit] \newline \left(\frac{MarkupLimit}{SellingPrice - MarketPrice}\right)^{2} & SellingPrice \in (MarketPrice + MarkupLimit, \infty) \end{cases}
$$

上の式の順番に、4 つの区間をそれぞれ分析します:

- 区間 1: `SellingPrice` を 0 にすると、極端に大きな `MarkupMultiplier` が得られます。この値が大きければ、他の要因に関係なくすべての在庫を売り切れます。保管中の在庫を最も速く処分する方法です。
- 区間 2: `MarkupMultiplier` は「ボーナス倍率」です。`PotentialSalesVolume` を押し上げます。つまり、`SellingPrice` を `MarketPrice` より低く設定すると、販売数量を増やせます。
- 区間 3: `MaxSalesVolume` = `PotentialSalesVolume`(ボーナスもペナルティもなし)です。Market TA1 は常に `SellingPrice` を `MarketPrice + MarkupLimit` に設定します。つまり、販売数量に悪影響を与えずに、市場価格より高い価格で販売できます。
- 区間 4: `MarkupMultiplier` はペナルティの修正値です。この場合については後で詳しく説明します。

### 販売数量の最大化

`MaxSalesVolume` を上げるには、次の方法があります:

- 素材の品質と製品の実効評価を改善する。
- Business の社員を増やす。
- Advert のレベルを上げる。
- ABC SalesBots のレベルを上げる。
- 販売価格を市場価格より低くする。ただし、ほとんどの場合はこの方法を使うべきではありません。必要だと感じた場合は、戦略に問題がある可能性が高いので、見直してください。

## 最適な販売価格

保管中の在庫をすべて売りたいとします。次のように定義します:

$$
ExpectedSalesVolume = \frac{StoredUnits}{10}
$$

保管中の在庫をすべて販売できると仮定します。

$$
MaxSalesVolume = ExpectedSalesVolume
$$

≡

$$
PotentialSalesVolume\ast MarkupMultiplier = ExpectedSalesVolume
$$

≡

$$
PotentialSalesVolume\ast\left(\frac{MarkupLimit}{SellingPrice - MarketPrice}\right)^{2} = ExpectedSalesVolume
$$

≡

$$
\frac{MarkupLimit}{SellingPrice - MarketPrice} = \sqrt{\frac{ExpectedSalesVolume}{PotentialSalesVolume}}
$$

≡

$$
SellingPrice = \frac{MarkupLimit\ast\sqrt{PotentialSalesVolume}}{\sqrt{ExpectedSalesVolume}} + MarketPrice
$$

ケースは 2 つあります:

- `PotentialSalesVolume` > `ExpectedSalesVolume` の場合、ペナルティの修正値(`MarkupMultiplier` < 1)を受け入れて、価格を `MarketPrice + MarkupLimit` より高くできます。
- `PotentialSalesVolume` <= `ExpectedSalesVolume` の場合: `MarketPrice` <= `SellingPrice` <= `MarketPrice + MarkupLimit`。
  - 販売価格は依然として市場価格より高くなります。
  - ペナルティの修正値はありません。この場合はすでにすべての在庫を売り切れないため、ペナルティがないことは、少なくとも状況が悪化しないことを意味します。

Market-TA2 はこの方法をとります。すべての保管在庫を問題なく販売できる(`PotentialSalesVolume` > `ExpectedSalesVolume`)と仮定し、ペナルティの修正値を受け入れられるとみなします。その場合、`MaxSalesVolume = ExpectedSalesVolume` と仮定し、前の節の区間 4 を利用して、可能な最高価格を求めます。そうでない場合、価格は区間 3 に入り、`MaxSalesVolume` は悪影響を受けません。

Market-TA1 を使う必要がないのも、この理由からです。Market-TA1 は単に `SellingPrice = MarketPrice + MarkupLimit` を設定します。これは「安全な」`SellingPrice` を設定し、価格を高くしすぎてペナルティを受けないことを保証するだけです。しかし、ほとんどの場合(高品質の素材、良い製品、高い Advert など)は、`PotentialSalesVolume` が `ExpectedSalesVolume` よりずっと大きくなります。この場合、Market-TA1 の「安全な」`SellingPrice` は低すぎるため、Market-TA2 を使うとはるかに高い `SellingPrice` を見つけられます。

Market-TA2 の式を使うには `MarkupLimit` が必要です。製品の場合、`MarkupLimit` を計算するには `ProductMarkup` が必要ですが、`ProductMarkup` は NS API からは参照できません。解決策は 2 つあります:

- 近似値を計算する。計算方法は前の節を参照してください。
- `MarkupLimit` を直接計算する:
  - `SellingPrice` をとても高い値に設定します。生産した在庫をすべては売り切れない(`MaxSalesVolume < ExpectedSalesVolume`)ほど高くする必要があります。これにより、ゲームは `MarkupLimit` を含むペナルティの修正値を適用します。
  - 1 サイクル待ち、`ActualSalesVolume` を取得します。これは `product.actualSellAmount` と `material.actualSellAmount` です。
  - 前の式の `ExpectedSalesVolume` の代わりに `ActualSalesVolume` を使います: $MarkupLimit = (SellingPrice - MarketPrice)\ast\sqrt{\frac{ActualSalesVolume}{PotentialSalesVolume}}$
  - `MarkupLimit` から `ProductMarkup` を計算し、後で再利用できるように `ProductMarkup` を保存します。`ProductMarkup` は変化しません。
