# Smart Supply

## ロジック

`getLimitedRawProduction` という関数を作成します:

- `RawProduction` を計算します。
- `RawProduction` に 10 を掛けます。
- `RequiredStorageSpaceOfEachOutputUnit` を計算します。これは、出力ユニットを 1 つ生産したときの倉庫の保管スペースの純変化量です。
- `RequiredStorageSpaceOfEachOutputUnit` が 0 より大きい場合:
  - `MaxNumberOfOutputUnits` を計算します。これは、倉庫の空き容量に生産・保管できるユニットの最大数です。
  - 必要に応じて `RawProduction` を `MaxNumberOfOutputUnits` に制限します。

`SmartSupplyData` という map を作成します。キーは `${divisionName}|${city}` です。値は後で計算される `TotalRawProduction` です。

PURCHASE 状態の後:

- `TotalRawProduction` を 0 で初期化します。
- 事業部が素材を生産する場合: `getLimitedRawProduction` を呼び出し、返された値を `TotalRawProduction` に加算します。
- 事業部が製品を生産する場合:
  - 事業部のすべての製品をループします。
  - 製品が完成している場合は、`getLimitedRawProduction` を呼び出し、返された値を `TotalRawProduction` に加算します。
- `TotalRawProduction` を `SmartSupplyData` に設定します。

PURCHASE 状態の前:

- 倉庫が混雑しているか確認します。混雑している場合は、プレイヤーに通知し、状況の緩和を試みます。
- 素材/製品を生産するために必要な各入力素材の数量を求めます:
  - `SmartSupplyData` から `TotalRawProduction` を取得します。
  - `TotalRawProduction` に入力素材の係数を掛けます。
- どの入力素材が最も少ない出力ユニット数しか生み出さないかを求めます。
- すべての入力素材を最小の量に揃えます。
- 購入しようとしているすべての入力素材の合計サイズを計算します。
- 空き容量が不足している場合は、倉庫があふれないように必要数量に倍率を適用します。
- 保管されている入力素材のユニット数を必要数量から差し引きます。
- 入力素材を購入します。

## 倉庫の混雑を検出する

倉庫は複数の理由で混雑することがあります。よくあるケースは、入力素材の必要数量を計算するロジックが、倉庫の空き容量と保管済みの入力素材のユニット数を考慮していない場合です。この場合、倉庫は過剰な入力素材で埋まり、生産されたユニットを置く空き容量がなくなるため、生産工程が完全に停止します。

それぞれのケースについて、混雑を検出して緩和する方法を見つける必要があります。上記のケースでは、次の簡単なヒューリスティックを使えます:

- `WarehouseCongestionData` という map を作成します。キーは `${divisionName}|${city}` です。値は、倉庫が混雑していると疑われた回数です。
- 各サイクルで、出力する素材/製品の `material.productionAmount` と `product.productionAmount` を確認します。
  - `productionAmount` が 0 の場合は、map 内のその倉庫のエントリの値を 1 増やします。そうでない場合は、エントリの値を 0 に設定します。
  - エントリの値が 5 より大きい場合、倉庫はほぼ確実に混雑しています。
- このヒューリスティックは次の観察に基づいています。倉庫が過剰な入力素材で埋まると生産工程が完全に停止するため、`productionAmount` は 0 になります。誤検出を減らすため、5 回待ちます。
- Smart Supply スクリプトを開始したとき、前のサイクルでは生産工程を制御するものがないため、出力する素材/製品の `productionAmount` が 0 のことがあります。

入力素材が過剰な場合、それらをすべて破棄するのが最も単純な緩和策です。効率は悪いですが、生産ラインを再開させる最も速い方法です。
