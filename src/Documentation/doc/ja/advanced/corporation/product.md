# 製品

## 概要

製品の業界は、後半フェーズでは素材の業界よりずっと優れています。製品はとんでもなく高い価格で販売できるからです。

Market-TA2 は製品の最適な価格を自動で設定します。カスタムの Market-TA2 スクリプトを実装する方法は、この[節](./optimal-selling-price-market-ta2.md)を確認してください。カスタムの Market-TA2 スクリプトを実装することは、ラウンド 3 以降で最も効果的な最適化です。

製品は生産する前に開発する必要があります。開発キューには複数の製品を入れられますが、同時に開発できるのは 1 つの製品だけです。

事業部が持てる製品数には上限があります。デフォルトの上限は 3 です。この上限を上げる研究アップグレードが 2 つあります。ただし、ほとんどの場合は最大製品数を増やしても意味がないため、これらの研究アップグレードはほぼ役に立ちません。詳しくは、この[節](./unlocks-upgrade-research.md)を確認してください。上限に達したら、新しい製品を開発する前に、既存の製品の販売を中止する必要があります。

新しい製品を継続的に開発する必要があります。新しい製品は、古い製品よりほぼ常に優れており、はるかに多くの利益を生みます。

製品の価格上限と実効評価は、[MaxSalesVolume](./optimal-selling-price-market-ta2.md) の計算の一部となるため、非常に重要です。

製品の実効評価は、製品の評価と入力素材の品質に基づきます。入力素材の品質が製品の評価と実効評価にどう影響するかは、この[節](./quality.md)を確認してください。このため、製品事業部に高品質の素材を供給するサポート事業部が必要になります。

製品の価格上限と評価は、次の要素に基づきます:

- `CreationJobFactors[JobName]`。詳しくは次の部分で説明します。
- RP。だからこそ、RP を蓄えておくべきです。
- `ResearchFactor`。これは業界の `scienceFactor` です。
- 設計投資(Design investment)と広告投資(Advertising investment)。ゲームの UI では "Design investment" と "Marketing investment" と表示されます。これら 2 つの投資は、式の指数がとても低いため、それほど重要ではありません。現在の資金の 1% 程度を使えば十分です。

オフィスのアップグレードと社員ステータスのアップグレードは、社員の生産量を増やすため、製品にとって非常に重要です。社員の生産量が多いと、`CreationJobFactors` と RP が大きくなります。これらのアップグレードと製品は、強力なループを生みます: アップグレードが増える → 製品が良くなる → 利益が増える → さらにアップグレードできる。

新しい製品を効率よく開発するには、オフィスの配置が重要です。オフィスの配置についての助言は、この[節](./general-advice.md)を確認してください。

## 計算式

`CreationJobFactors[JobName]` は、その製品を開発している間に蓄積される値です。`DevelopmentProgress` は 0 から始まります。各サイクルでは次のようになります:

- 社員の総生産量:

$$
TotalEmployeeProd = OperationsProd + EngineerProd + ManagementProd
$$

- Management 係数:

$$
ManagementFactor = 1 + \frac{ManagementProd}{1.2\ast TotalEmployeeProd}
$$

- 製品開発の倍率:

$$
ProductDevelopmentMultiplier = \left( (EngineerProd)^{0.34} + (OperationsProd)^{0.2} \right)\ast ManagementFactor
$$

- 進捗:

$$
Progress = 0.01\ast ProductDevelopmentMultiplier
$$

- 開発の進捗:

$$
DevelopmentProgress = DevelopmentProgress + Progress
$$

- `CreationJobFactors[JobName]`:

$$
CreationJobFactors\lbrack JobName\rbrack = CreationJobFactors\lbrack JobName\rbrack + {\lbrace EmployeeJob\rbrace Prod\ast Progress}\ast{0.01}
$$

&nbsp;  
`DevelopmentProgress` が 100 に達すると、製品は完成します。

- 次のように定義します:

$$
A = \ CreationJobFactors\lbrack Engineer\rbrack
$$

$$
B = \ CreationJobFactors\lbrack Management\rbrack
$$

$$
C = \ CreationJobFactors\lbrack RnD\rbrack
$$

$$
D = \ CreationJobFactors\lbrack Operations\rbrack
$$

$$
E = \ CreationJobFactors\lbrack Business\rbrack
$$

$$
TotalCreationJobFactors = A + B + C + D + E
$$

- {JobName}Ratio:

$$
EngineerRatio = \frac{A}{TotalCreationJobFactors}
$$

$$
ManagementRatio = \frac{B}{TotalCreationJobFactors}
$$

$$
RnDRatio = \frac{C}{TotalCreationJobFactors}
$$

$$
OperationsRatio = \frac{D}{TotalCreationJobFactors}
$$

$$
BusinessRatio = \frac{E}{TotalCreationJobFactors}
$$

- 設計投資の倍率:

$$
DesignInvestMult = 1 + {(DesignInvestment)^{0.1}}\ast{0.01}
$$

- 科学の倍率:

$$
ScienceMult = 1 + {(RP)^{ResearchFactor}}\ast{0.00125}
$$

- バランスの倍率:

$$
BalanceMult = 1.2\ast EngineerRatio + 0.9\ast ManagementRatio + 1.3\ast RnDRatio + 1.5\ast OperationsRatio + BusinessRatio
$$

- 総合倍率:

$$
TotalMult = BalanceMult\ast DesignInvestMult\ast ScienceMult
$$

- 製品の品質:

$$
TotalMult\ast (0.1\ast A + 0.05\ast B + 0.05\ast C + 0.02\ast D + 0.02\ast E)
$$

- 製品の性能:

$$
TotalMult\ast (0.15\ast A + 0.02\ast B + 0.02\ast C + 0.02\ast D + 0.02\ast E)
$$

- 製品の耐久性:

$$
TotalMult\ast (0.05\ast A + 0.02\ast B + 0.08\ast C + 0.05\ast D + 0.05\ast E)
$$

- 製品の信頼性:

$$
TotalMult\ast (0.02\ast A + 0.08\ast B + 0.02\ast C + 0.05\ast D + 0.08\ast E)
$$

- 製品の美観:

$$
TotalMult\ast (0.08\ast B + 0.05\ast C + 0.02\ast D + 0.1\ast E)
$$

- 製品の機能:

$$
TotalMult\ast (0.08\ast A + 0.05\ast B + 0.02\ast C + 0.05\ast D + 0.05\ast E)
$$

- 製品の評価:
  - 業界が製品を生産する場合、その製品用の `RatingWeights` を持っています。`RatingWeights` には、6 つのステータス(品質、性能、耐久性、信頼性、美観、機能)の係数が含まれます。例として、Tobacco の `RatingWeights` は次のとおりです:
    - 品質の係数: 0.7。
    - 耐久性の係数: 0.1。
    - 美観の係数: 0.2。
  - `RatingWeights` は `industryData.product.ratingWeights` です。
  - 計算式:

$$
ProductRating = \sum_{i = 1}^{6}{{ProductStat}_i\ast{StatCoefficient}_i}
$$

- 広告投資の倍率:

$$
AdvertInvestMult = 1 + {(AdvertisingInvestment)^{0.1}}\ast{0.01}
$$

- Business-Management 比率:

$$
BusinessManagementRatio = Max\left( BusinessRatio + ManagementRatio,\ \left( \frac{1}{TotalCreationJobFactors} \right) \right)
$$

- 製品の価格上限(markup):

$$
ProductMarkup = \frac{100}{AdvertInvestMult\ast(ProductQuality + 0.001)^{0.65}\ast BusinessManagementRatio}
$$

- 製品の需要:

$$
Demand = \begin{cases}Min(100,AdvertInvestMult\ast(100\ast(Popularity/Awareness))), & Awareness \neq 0 \newline 20, & Awareness = 0 \end{cases}
$$

- 製品の競争:

$$
Competition = Random(0,70)
$$

- 製品のサイズ:
  - `product.size` です。
  - 計算式:

$$
ProductSize = \sum_{i = 1}^{NumberOfInputMaterials}{{InputMaterialSize}_i\ast{InputMaterialCoefficient}_i}
$$

## 製品の価格上限の近似値

製品の価格上限を計算するには、次が必要です:

- `CreationJobFactors[JobName]`
- `RP`
- `ResearchFactor`
- `DesignInvestment`
- `AdvertisingInvestment`

製品の価格上限は、製品が完成した時点で計算されます。その時点で 1 つだけ取得できないものがあります: `CreationJobFactors[JobName]` です。これを取得する NS API が存在しないためです。この問題への対処法は 2 つあります:

- 手動で記録する。つまり `product.creationJobFactors` を自分でシミュレートします。この方法は単純ですが、大きな問題があります。1 サイクルでも記録を逃すと、データが無効になります。
- 直接計算する。製品のステータスは公開データなので、上記の式を使うと、5 つの変数に対する 6 つの関数からなる連立方程式になります。[Ceres Solver](./miscellany.md) を使って、その解を求められます。
