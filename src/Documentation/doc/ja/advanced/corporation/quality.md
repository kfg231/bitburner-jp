# 品質

## 基本用語

用語を定義します。

- `AvgInputQuality`: 入力素材の平均品質。
- `MaxOutputQuality`: 出力素材の品質の最大値。
- `OutputQuality`: 出力素材の品質の最終値。この値は常に `MaxOutputQuality` 以下です。
- `MaxOutputRating`: 出力製品の評価の最大値。
- `OutputRating`: 出力製品の評価の最終値。この値は常に `MaxOutputRating` 以下です。

各業界には、入力素材とその係数のセットがあります。たとえば、Agriculture では Water と Chemicals が必要で、それぞれの係数は [0.5, 0.2] です。これらの係数は `AvgInputQuality` に影響しません。`AvgInputQuality` は、倉庫内の入力素材の品質の平均値です。たとえば、Agriculture 事業部の倉庫に Water（品質 1）と Chemicals（品質 11）がある場合、`AvgInputQuality` は (1+11)/2 です。

購入した素材は低品質です。その品質は常に 1 です。

異なる事業部の間で素材をインポート/エクスポートすると、一部の入力素材の品質が絶えず変化するのがわかります。品質は EXPORT 状態の後には高くなりますが、PURCHASE 状態の後には下がります。倉庫内の素材の品質は、これら 2 つの状態で再計算されます。

PURCHASE 状態では、素材の品質は低品質の購入素材（品質 1）によって「希釈」されます。

$$
Quality = \frac{Quality\ast CurrentQuantity + BuyAmount}{CurrentQuantity + BuyAmount}
$$

PRODUCTION 状態では、`AvgInputQuality` の計算に、この「希釈」された品質の値が使われます。

EXPORT 状態では次のとおりです。

$$
Quality = \frac{Quality\ast CurrentQuantity + ImportQuality\ast ImportAmount}{CurrentQuantity + ImportAmount}
$$

支援事業部の生産能力はバランスよく保つべきです。`ImportAmount`（支援事業部がエクスポートする素材の数量）は、必要な入力素材の数量と一致させる必要はありませんが、少なすぎてもいけません。

## 素材

`MaxOutputQuality` は、次の 3 つの値の合計です。

- エンジニアの加算値:
  - `EngineerProduction = office.employeeProductionByJob["Engineer"]`

$$
EngineerSummand = \frac{EngineerProduction}{90}
$$

- 研究ポイントの加算値:

$$
ResearchPointSummand = (RP)^{IndustryScienceFactor}
$$

- AI Cores の加算値（倉庫に AI Cores がある場合）:

$$
AICoresSummand = AICoresQuantity^{IndustryAICoreFactor}\ast{0.001}
$$

出力品質:

$$
OutputQuality = \sqrt{MaxOutputQuality}\ast AvgInputQuality
$$

上記の式から、次の結論が導けます。

- 序盤のラウンドでは、RP を増やすことが `MaxOutputQuality` を向上させる最善の方法です。これは、Chemical のような science factor の高い業界では特に当てはまります。
- 終盤のラウンド（3 ラウンド目以降）では、オフィスをアップグレードするための資金が豊富にあります。この場合、`MaxOutputQuality` で最も重要な要素は `EngineerProduction` です。「Engineer」は「Research & Development」よりも重要です。
- `OutputQuality` は、`MaxOutputQuality` の平方根から始まります。`AvgInputQuality` は、`MaxOutputQuality` に達するまで、それを押し上げます。
- `AvgInputQuality` を上げる必要があるかどうかを確認するための簡単な方針は次のとおりです。
  - `AvgInputQuality` の 2 乗が現在の出力品質以上であれば、問題ありません。
  - そうでなければ、入力素材の品質を上げる必要があります。通常は、支援事業部を改善する必要があることを意味します。

## 製品

`MaxOutputRating` は product.rating です。

ゲームの UI では、`OutputRating` は「Effective rating」と表示されます。

出力評価:

$$
OutputRating = \sqrt{MaxOutputRating}\ast AvgInputQuality
$$

`AvgInputQuality` を確認するには、素材の場合と同じ方針を使ってください。
