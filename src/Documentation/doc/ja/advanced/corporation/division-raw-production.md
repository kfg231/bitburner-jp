# 事業部の基礎生産量

## 定義

各業界では必要とする入力素材が異なります。必要な各素材には、それぞれ固有の係数があります。この値はブースト素材の係数とは同じではなく、別のものです。例えば:

- Agriculture: { Water: 0.5, Chemicals: 0.2 }
- Chemical: { Plants: 1, Water: 0.5 }
- Tobacco: { Plants: 1 }

各事業部には、私が「事業部の基礎生産量」と呼んでいる数値があります。この基礎値は事業部の生産能力です。これを `RawProduction` と呼びましょう。これは次の用途で使われます:

- 必要な入力素材の量を計算します。`RawProduction` に入力素材の係数を掛けて、その入力素材の必要数量を求めます。
- 事業部が生産できる素材/製品の量を計算します。`RawProduction` に `ProducibleFrac` を掛けます。`ProducibleFrac` は 1 から始まり、入力素材が不足すると減少します。

例えば、Agriculture で `RawProduction` が 1000 の場合、Water を 500 ユニットと Chemicals を 200 ユニット消費し、Plants を 1000 ユニットと Food を 1000 ユニット生産します。

## 保管スペース不足による生産量の調整

倉庫の空き容量が不足している場合、`RawProduction` は縮小されます。ゲームは保管スペースの純変化量を計算し、その純変化量と空き容量に基づいて `RawProduction` を縮小します。

例えば、Agriculture では、`RawProduction` の 1 ユニットごとに、Water を 0.5 ユニットと Chemicals を 0.2 ユニット消費して、Plants を 1 ユニットと Food を 1 ユニット生産します。各素材のサイズは次のとおりです:

- Water: 0.05
- Chemicals: 0.05
- Plants: 0.05
- Food: 0.03

保管スペースの純変化量は `0.05 + 0.03 - (0.5 * 0.05 + 0.2 * 0.05) = 0.045` です。

これは、`RawProduction` の 1 ユニットごとに 0.045 ユニットの空き容量が必要であることを意味します。`RawProduction` が 1000 で、空き容量が 22.5 だとします。`RawProduction` 1000 に対しては 45 ユニットの空き容量が必要ですが、空き容量は 22.5 ユニットしかないため、実効的な `RawProduction` は 500 に縮小されます。

## 計算式

`RawProduction` は 4 つの倍率の積です:

- オフィス倍率:
  - 3 つの職種（Operations、Engineer、Management）の従業員の生産量と、その合計:
    - `OperationsProd = office.employeeProductionByJob.Operations`
    - `EngineerProd = office.employeeProductionByJob.Engineer`
    - `ManagementProd = office.employeeProductionByJob.Management`
    - $TotalEmployeesProd = OperationsProd + EngineerProd + ManagementProd$
  - 管理係数:
    $$ManagementFactor = 1 + \frac{ManagementProd}{1.2\ast TotalEmployeesProd}$$
  - 従業員生産倍率:
    $$EmployeeProductionMultiplier = \left( (OperationsProd)^{0.4} + (EngineerProd)^{0.3} \right)\ast ManagementFactor$$
  - バランス調整倍率:
    $$BalancingMultiplier = 0.05$$
  - 出力が素材の場合:
    $$OfficeMultiplier = BalancingMultiplier\ast EmployeeProductionMultiplier$$
  - 出力が製品の場合:
    $$OfficeMultiplier = 0.5\ast BalancingMultiplier\ast EmployeeProductionMultiplier$$
- 事業部の生産倍率: 前の[セクション](./boost-material.md)を参照してください。
- アップグレード倍率: [Smart Factories](./unlocks-upgrade-research.md) による倍率です。
- 研究倍率: [研究](./unlocks-upgrade-research.md) による倍率です。
