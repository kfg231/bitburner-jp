# Unlocks - Upgrade - Research

## Unlocks

| **名前**                  | **価格**  | **説明**                                                                                                                                                   |
| ------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Export                    | 20e9      | 事業部間で素材のエクスポートを可能にします。非常に重要です。ラウンド2の開始時に購入してください。                                                           |
| Smart Supply              | 25e9      | 「Smart Supply」機能を有効にします。独自の [Smart Supply](./smart-supply.md) スクリプトを実装しない場合にのみ購入してください。                             |
| Market Research - Demand  | 5e9       | [Demand](./demand-competition.md) データへのアクセスを付与します。独自の [Market-TA2](./optimal-selling-price-market-ta2.md) スクリプトを実装するために必要です。 |
| Market Data - Competition | 5e9       | [Competition](./demand-competition.md) データへのアクセスを付与します。独自の [Market-TA2](./optimal-selling-price-market-ta2.md) スクリプトを実装するために必要です。 |
| Shady Accounting          | 500e12    | [TributeModifier](./financial-statement.md) を 0.05 減少させます。                                                                                         |
| Government Partnership    | 2e15      | [TributeModifier](./financial-statement.md) を 0.1 減少させます。                                                                                          |

&nbsp;

## Upgrade

各アップグレードには、それぞれ異なる `BasePrice`、`PriceMult`、`Benefit` があります。

ほとんどのアップグレードは、すべての事業部に影響します。

特別なアップグレードは 3 種類あります。これらは自身の事業部のみに影響し、コストと効果の計算式が異なります。

- Warehouse。この[部分](./warehouse.md)を確認してください。
- Office。この[部分](./office.md)を確認してください。
- Advert。この[部分](./wilson-analytics-advert.md)を確認してください。

通常のアップグレードの計算式:

- アップグレードのコスト:

$$
UpgradeCost = BasePrice\ast{PriceMult}^{CurrentLevel}
$$

- レベル 0 からレベル n までのアップグレードコスト:

$$
UpgradeCost_{From\ 0\ to\ n} = \sum_{k = 0}^{n - 1}{BasePrice\ast {PriceMult}^k}
$$

≡

$$
UpgradeCost_{From\ 0\ to\ n} = BasePrice\ast\left( \frac{1 - {PriceMult}^{n}}{1 - PriceMult} \right)
$$

≡

$$
UpgradeCost_{From\ 0\ to\ n} = BasePrice\ast\left( \frac{{PriceMult}^{n} - 1}{PriceMult - 1} \right)
$$

- レベル a からレベル b までのアップグレードコスト:

$$
UpgradeCost_{From\ a\ to\ b} = \sum_{k = 0}^{b - 1}{BasePrice\ast {PriceMult}^k} - \sum_{k = 0}^{a - 1}{BasePrice\ast {PriceMult}^k}
$$

≡

$$
UpgradeCost_{From\ a\ to\ b} = BasePrice\ast\left( \frac{{PriceMult}^{b} - 1}{PriceMult - 1} \right) - BasePrice\ast\left( \frac{{PriceMult}^{a} - 1}{PriceMult - 1} \right)
$$

≡

$$
UpgradeCost_{From\ a\ to\ b} = BasePrice\ast\left( \frac{{PriceMult}^{b} - {PriceMult}^{a}}{PriceMult - 1} \right)
$$

- `MaxCost` を指定したときの最大アップグレードレベル:

$$
MaxUpgradeLevel = \log_{PriceMult}\left( MaxCost\ast\frac{PriceMult - 1}{BasePrice} + (PriceMult)^{CurrentLevel} \right)
$$

- 効果: すべての効果は倍率です。`BaseBenefit` は 1 です。

$$
Benefit = BaseBenefit + Benefit\ast CurrentLevel
$$

&nbsp;  
通常のアップグレード:

| **名前**                           | **基本価格**   | **価格倍率**         | **効果**    | **種類**                |
| ---------------------------------- | -------------- | -------------------- | ----------- | ----------------------- |
| SmartFactories                     | 2e9            | 1.06                 | 0.03        | 生産                    |
| SmartStorage                       | 2e9            | 1.06                 | 0.1         | 保管容量                |
| WilsonAnalytics                    | 4e9            | 2                    | 0.005       | Advert の効果           |
| NuoptimalNootropicInjectorImplants | 1e9            | 1.06                 | 0.1         | 従業員の創造性          |
| SpeechProcessorImplants            | 1e9            | 1.06                 | 0.1         | 従業員のカリスマ性      |
| NeuralAccelerators                 | 1e9            | 1.06                 | 0.1         | 従業員の知能            |
| FocusWires                         | 1e9            | 1.06                 | 0.1         | 従業員の効率            |
| ABCSalesBots                       | 1e9            | 1.07                 | 0.01        | 販売                    |
| ProjectInsight                     | 5e9            | 1.07                 | 0.05        | RP                      |

&nbsp;  
特別なアップグレード:

| **名前**  | **基本価格**   | **価格倍率**         | **種類**             |
| --------- | -------------- | -------------------- | -------------------- |
| Warehouse | 1e9            | 1.07                 | 保管容量             |
| Office    | 4e9            | 1.09                 | Office の大きさ      |
| Advert    | 1e9            | 1.06                 | 認知度/人気          |

&nbsp;  
アドバイス:

- ラウンド 1:
  - このラウンドでは SmartStorage と Warehouse が最も重要なアップグレードです。
  - Advert は 1〜2 レベルだけ購入してください。
- ラウンド 2:
  - このラウンドでは SmartFactories、SmartStorage、Warehouse が最も重要なアップグレードです。
  - Office は 1 レベルだけ、Advert は数レベル、Agriculture 事業部のために購入してください。
  - Chemical 事業部では Office/Advert を購入しないでください。
- ラウンド 3 以降を含むその他のアドバイスは、この[セクション](./general-advice.md)を確認してください。

## Research

各研究には一連の倍率があります。例: `sciResearchMult`、`productionMult` など。

研究の種類ごとの効果は、同じ種類のすべての研究の倍率の積です。

| **種類**              | **研究**                                      | **倍率**       | **効果**                |
| --------------------- | --------------------------------------------- | -------------- | ----------------------- |
| advertisingMult       | 研究なし                                      | 1              | Advert の効果           |
| employeeChaMult       | CPH4 Injections                               | 1.1            | 従業員のカリスマ性      |
| employeeCreMult       | CPH4 Injections                               | 1.1            | 従業員の創造性          |
| employeeEffMult       | CPH4 Injections, Overclock                    | 1.1\*1.25      | 従業員の効率            |
| employeeIntMult       | CPH4 Injections, Overclock                    | 1.1\*1.25      | 従業員の知能            |
| productionMult        | Drones -- Assembly Self-Correcting Assemblers | 1.2\*1.1       | 生産                    |
| productProductionMult | uPgrade: Fulcrum                              | 1.05           | 製品の生産              |
| salesMult             | 研究なし                                      | 1              | 販売                    |
| sciResearchMult       | Hi-Tech R&D Laboratory                        | 1.1            | RP                      |
| storageMult           | Drones - Transport                            | 1.5            | 保管容量                |

&nbsp;  
研究一覧:

| **名前**                      | **コスト** | **説明**                                                                                                                                                      |
| ----------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hi-Tech R&D Laboratory        | 5000       | 最優先。RP の獲得率を上げます。他のすべての研究アップグレードの前提条件です。                                                                                  |
| Market-TA.I                   | 20000      | 役に立たない。Market-TA.II の前提条件です。                                                                                                                   |
| Market-TA.II                  | 50000      | 独自のスクリプトを書かない場合は最優先。独自スクリプトの書き方は、この[セクション](./optimal-selling-price-market-ta2.md)を確認してください。                 |
| Automatic Drug Administration | 10000      | Go-Juice と CPH4 Injections の前提条件です。                                                                                                                  |
| Go-Juice                      | 25000      | 有用。最大エネルギーを上げます。                                                                                                                              |
| CPH4 Injections               | 25000      | 有用。従業員のステータスを上げます。                                                                                                                          |
| Overclock                     | 15000      | 有用。従業員のステータスを上げます。Sti.mu の前提条件です。                                                                                                   |
| Sti.mu                        | 30000      | 有用。最大モラルを上げます。                                                                                                                                  |
| Drones                        | 5000       | Drones - Assembly と Drones - Transport の前提条件です。                                                                                                      |
| Drones - Assembly             | 25000      | 有用。すべての生産を上げます。                                                                                                                                |
| Drones - Transport            | 30000      | 有用。Warehouse の保管容量を上げます。                                                                                                                        |
| Self-Correcting Assemblers    | 25000      | 有用。すべての生産を上げます。                                                                                                                                |
| uPgrade: Fulcrum              | 10000      | 有用。製品の生産を上げます。                                                                                                                                  |
| uPgrade: Capacity.I           | 20000      | 役に立たない。効果に対してコストが高すぎます。製品の最大数を 1 つ増やします（3 から 4 へ）。                                                                  |
| uPgrade: Capacity.II          | 30000      | 役に立たない。効果に対してコストが高すぎます。製品の最大数を 1 つ増やします（4 から 5 へ）。                                                                  |
| uPgrade: Dashboard            | 5000       | 役に立たない。                                                                                                                                                |
| AutoBrew                      | 12000      | 役に立たない。                                                                                                                                                |
| AutoPartyManager              | 15000      | 役に立たない。                                                                                                                                                |
| HRBuddy-Recruitment           | 15000      | 役に立たない。                                                                                                                                                |
| HRBuddy-Training              | 20000      | 役に立たない。                                                                                                                                                |

&nbsp;  
アドバイス:

- RP プールを使い切って研究を購入しないでください。研究は、コストが RP プールの半分未満の場合にのみ購入するべきです。私が研究アップグレードを購入する条件は次のとおりです:
  - エネルギー/モラルと従業員のステータス: コストが RP プールの 20% 未満の場合。
  - 生産: コストが RP プールの 10% 未満の場合。
- 独自の Market-TA2 スクリプトがない場合は、Market-TA1 と Market-TA2 を優先する必要があります。Market-TA1 は役に立ちませんが、Market-TA2 の前提条件なので購入する理由はそれだけです。両方を購入する場合は、RP を貯めてからまとめて購入してください。ただし、独自の Market-TA2 スクリプトをできるだけ早く実装することをお勧めします。Market-TA1 と Market-TA2 の合計は 70000 RP で、ラウンド 3 以降の序盤では非常に大きな額です。**独自の Market-TA2 スクリプトを実装することが、ラウンド 3 以降で最良の最適化です。**
- その後は、生産より、最大エネルギー/モラルと従業員のステータスを上げる研究を優先してください。生産向けの研究もあると便利ですが、エネルギー/モラル/従業員のステータスに比べると重要度はずっと低いです。
- 最大エネルギー/モラルと従業員のステータスを上げるための私の研究順: Overclock → Sti.mu → Automatic Drug Administration → Go-Juice → CPH4 Injections。
- 次の役に立たない研究は購入しないでください:
  - uPgrade: Dashboard
  - AutoBrew
  - AutoPartyManager
  - HRBuddy-Recruitment
  - HRBuddy-Training
- ほとんどの場合、uPgrade: Capacity.I と uPgrade: Capacity.II は役に立ちません。新しい製品は通常、古い製品よりずっと優れているため、製品の最大数を増やす意味はあまりありません。例外はエンドゲームに到達した場合です。エンドゲームでは新製品は古い製品よりわずかにしか優れないため、製品スロットを増やすことが有益な場合もあります。ただし、エンドゲームでも、これらの研究アップグレードは益より害の方が大きい場合があります。エンドゲームでは、Warehouse の大きさと高品質な投入素材が深刻なボトルネックになります。製品スロットを増やすと、Warehouse に必要な空きスペースと投入素材の数が増えます。場合によっては、製品スロットを増やすと全体の利益が減ります。ユースケースごとに調整が必要です。

SF9 を持っている場合は、ハッシュを RP と交換できます。この RP の量はすべての事業部に加算されます。

RP 獲得率:

- RP は 4 つの状態で増加します: PURCHASE（購入）、PRODUCTION（生産）、EXPORT（エクスポート）、SALE（販売）。
- 状態ごと・都市ごとの RP 獲得量:
  - `RnDProduction = office.employeeProductionByJob["Research & Development"]`

$$
RPGain = 0.004\ast(RnDProduction)^{0.5}\ast UpgradeMultiplier\ast ResearchMultiplier
$$

- 産業の `ScienceFactor` は RP の獲得率に影響しません。
