# Wilson Analytics - 広告

## 認知度と人気

Wilson と Advert は、2 つの重要なステータスである認知度と人気を上げます。この 2 つのステータスは、初期需要と販売可能な製品ユニットの最大数に影響します。それらの計算式は後のセクションで示します。

認知度と人気は `Number.MAX_VALUE`（約 1.7976931348623157E+308）が上限です。

これらのステータスの生の値は重要ですが、その比率も重要です。人気/認知度の比率を高くしたいので、計算式についてはこの[セクション](./optimal-selling-price-market-ta2.md)を確認してください。

## Wilson Analytics

Wilson は、Advert を購入したときに Advert の効果に適用される倍率なので、遡って効果が適用されることはありません。そのため、できるだけ早く購入する必要があります。ただし、Wilson が高すぎて大きな効果が得られない場合もあります。第 1 ラウンドと第 2 ラウンドがそのケースです。

Wilson の `priceMult` は 2 なので、購入するたびに価格が 2 倍になります。Advert のコスト関数の累乗は底が 1.06 のため、価格はずっと緩やかに上がります。

## Advert

Advert は特別なアップグレードです。購入した事業部にのみ効果があります。

コスト: この[セクション](./unlocks-upgrade-research.md)の計算式を使い、`BasePrice` = 1e9、`PriceMult` = 1.06 とします。

効果:

$$
AdvertMultiplier = WilsonUpgradeBenefit\ast ResearchAdvertisingMultiplier
$$

$$
Awareness = (Awareness + 3\ast AdvertMultiplier)\ast(1.005*AdvertMultiplier)
$$

$$
Popularity = (Popularity + AdvertMultiplier)\ast(1 + {Random(1,3)}\ast{0.005})\ast AdvertMultiplier
$$

## アドバイス

予算が極端に少ない第 1 ラウンドや第 2 ラウンドでは、Wilson なしで Advert を購入することも有効な戦略です。

予算が大きい状況では、Wilson が非常に重要になります。通常、Wilson は後半の段階で良い投資になります。

第 3 ラウンド以降は、比較的少ない予算（数サイクル分の利益）で事業部を継続的に改善するのが普通です。この場合は、購入できる余裕ができ次第 Wilson を購入するべきです。
