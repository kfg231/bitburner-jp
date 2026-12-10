# Demand - Competition

## 用途

これらは、マテリアルと製品の `MaxSalesVolume` を計算するために使われます。

`Market Research - Demand` を購入すると、`Demand` のデータを参照できるようになります。

`Market Data - Competition` を購入すると、`Competition` のデータを参照できるようになります。

## マテリアル

各マテリアルには、それぞれ `demandBase`、`demandRange`、`competitionBase`、`competitionRange`、`maxVolatility` があります。`demand` と `competition` はどちらも基準値から始まり、常にそれぞれの範囲内にあります。

直感に反しますが、`demand` と `competition` は `marketPrice` の計算には_使われません_。

START 状態では、ゲームは6つの変数を計算します:

```typescript
const priceVolatility: number = (Math.random() * this.maxVolatility) / 300;
const priceChange: number = 1 + priceVolatility;
const compVolatility: number = (Math.random() * this.maxVolatility) / 100;
const compChange: number = 1 + compVolatility;
const dmdVolatility: number = (Math.random() * this.maxVolatility) / 100;
const dmdChange: number = 1 + dmdVolatility;
```

`priceChange`、`compChange`、`dmdChange` は、次の手順で `marketPrice`、`competition`、`demand` がどれだけ変化するかを表します。

その後、ランダムな判定を2回行います:

- 1回目: `Math.random()` < 0.5 なら、`competition` と `marketPrice` を上げます。そうでなければ、それらを下げます。
- 2回目: `Math.random()` < 0.5 なら、`demand` と `marketPrice` を上げます。そうでなければ、それらを下げます。

## 製品

初期値は、製品が完成したときに設定されます。計算式は次の[セクション](./product.md)を参照してください。

START 状態では、ゲームは製品の `demand` を下げ、`competition` を上げます。

- 変化量:

$$
AmountOfChange = Random(0,3)*0.0004
$$

- 業界が Pharmaceutical、Software、Robotics のいずれかの場合、この変化量は3倍になります。

`Demand` の最小値は 0.001 です。`Competition` の最大値は 99.99 です。
