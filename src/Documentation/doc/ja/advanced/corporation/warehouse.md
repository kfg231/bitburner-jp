# 倉庫

Warehouse は購入後、レベル 1 から始まります。初期価格は 5e9 です。

以下の式における `BasePrice` は、上記の初期価格ではなく、アップグレードの基本価格（1e9）です。

Warehouse のアップグレード費用: その式は他のアップグレードとは少し異なります（指数が `CurrentLevel` ではなく `CurrentLevel+1` です）。

$$
UpgradeCost = BasePrice\ast{1.07}^{CurrentLevel + 1}
$$

レベル 1 からレベル n まで購入する場合のアップグレード費用:

$$
UpgradeCost_{From\ 1\ to\ n} = \sum_{k = 2}^{n}{BasePrice\ast {1.07}^k}
$$

≡

$$
UpgradeCost_{From\ 1\ to\ n} = BasePrice\ast\left( \frac{{1.07}^{n + 1} - {1.07}^{2}}{0.07} \right)
$$

レベル a からレベル b まで購入する場合のアップグレード費用:

$$
UpgradeCost_{From\ a\ to\ b} = BasePrice\ast\left( \frac{{1.07}^{b + 1} - {1.07}^{a + 1}}{0.07} \right)
$$

与えられた `MaxCost` で到達できる最大レベル:

$$
MaxLevel = (log_{1.07}\left(MaxCost\ast\frac{0.07}{BasePrice} + {1.07}^{CurrentLevel+1} \right)) - 1
$$

Warehouse の容量:

- アップグレード倍率: Smart Storage による倍率。
- 研究倍率: 研究による倍率。

$$
WarehouseSize = WarehouseLevel\ast 100\ast UpgradeMultiplier\ast ResearchMultiplier
$$
