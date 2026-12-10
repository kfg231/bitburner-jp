# Sleeve

VitaLife が、人間が自分の意識をデジタル化して別の器へ移せる Persona Core 技術を発表したことで、人間の身体は人間の意識の「sleeve（スリーブ）」に過ぎないものとなりました。
この技術は「Sleeve 技術」として知られるようになりました。

Sleeve 技術により、次の2つのゲームプレイ機能が解放されます。

- Duplicate Sleeves（複製 Sleeve）
- [Grafting](grafting.md)

Sleeve 技術は [BitNode-10](bitnodes.md) で解放されます。

## Duplicate Sleeves

Duplicate Sleeves は、あなたの意識がコピーされた MK-V Synthoid（合成人間のアンドロイド）です。
言い換えると、これらの Synthoid は、あなたの心の完全な複製を内包しています。

Duplicate Sleeves は本質的にクローンであり、[企業](../basic/companies.md) や [派閥](../basic/factions.md) での仕事、[犯罪](../basic/crimes.md) の実行など、仕事系の行動に使用できます。
Sleeve がこれらのタスクを行うと、お金、経験値、[評判](../basic/reputation.md) を得られます。

Sleeve はそれぞれ独立した個体であり、それぞれ独自の経験値と能力値を持ちます。

Sleeve が経験値を獲得すると、その経験値は Sleeve 自身だけでなく、プレイヤーの元の意識と、プレイヤーのほかのすべての Sleeve にも加算されます。

Duplicate Sleeves は [Augmentation](../basic/augmentations.md) をインストールしてもリセット **されません** が、[BitNode](bitnodes.md) を切り替えるとリセットされます。

## Duplicate Sleeves の入手方法

Duplicate Sleeves を入手する方法は2つあります。

- [BitNode-10](bitnodes.md) を破壊する。
  クリアするたびに Duplicate Sleeve が1体追加されます。
- The Covenant から Duplicate Sleeves を購入する。
  これは [BitNode-10](bitnodes.md) でのみ利用できます。
  この方法で購入した Sleeve は **永続的** です（[BitNode](bitnodes.md) をまたいでも維持されます）。
  The Covenant から購入できる Duplicate Sleeves は最大5体です。

## Synchronization（同調率）

Synchronization（同調率）は、あなたの意識が Duplicate Sleeves とどれだけ一致しているかを示す指標です。
`1` から `100` までの数値であり、Sleeve がタスクを行うときに得られる経験値の量に影響します。

Synchronization は、Sleeve に `Synchronize` タスクを割り当てることで上げられます。

## Sleeve Shock（Sleeve の衝撃）

Sleeve shock（衝撃）は、新しい身体に入れられたことによって Sleeve が受けたトラウマの大きさを示す指標です。
`0` から `100` までの数値であり、`100` が最大の衝撃、`0` が衝撃なしを示します。
衝撃は Sleeve が得る経験値の量に影響します。

Sleeve shock はゆっくりと時間とともに減少します。
Sleeve に `Shock Recovery` タスクを割り当てると、減少する速度をさらに上げられます。

Sleeve の回復率を `X`（`(100 - shock) / 100` で計算）、Sleeve の同調率を `Y`（`synchronize / 100` で計算）とします。
通常であればタスクで `A` の経験値を得られる場合、Sleeve は代わりに `A * X` の経験値を得ます。

プレイヤーの元の本体の意識は、Sleeve が得た経験値の一部、すなわち `A * X * Y` を得ます。

ほかの Sleeve も経験値を得ます。ただし、それらの Sleeve 自身の衝撃がこの獲得量に影響します。
経験値を受け取る Sleeve の回復率を `Z` とすると、その Sleeve は `A * X * Y * Z` の経験値を得ます。

## Augmentation

Duplicate Sleeves のために [Augmentation](../basic/augmentations.md) を購入できます。
これを行うには、Sleeve の衝撃が `0` でなければなりません。
派閥を通じて現在利用可能な [Augmentation](../basic/augmentations.md) は、Duplicate Sleeves でも利用できます。
NeuroFlux Governor や [Bladeburner](bladeburners.md) 専用のものなど、一部の [Augmentation](../basic/augmentations.md) は Duplicate Sleeve には購入できません。

「Unstable Circadian Modulator」の Augmentation の効果は、ゲームを読み込んだときやプレステージ時にランダムに決まるため、この Augmentation を持つ Sleeve ごとに倍率が異なる場合があります。また、ランダムに決まった効果によっては、この Augmentation を購入できない場合もあります。

Duplicate Sleeve のために [Augmentation](../basic/augmentations.md) を購入すると、即座にインストールされます。
このとき、Sleeve の能力値は、通常プレイヤーが [Augmentation](../basic/augmentations.md) をインストールしたときと同様に、即座に 0 にリセットされます。

Duplicate Sleeve のために [Augmentation](../basic/augmentations.md) を購入する費用は、プレイヤー自身がどれだけ [Augmentation](../basic/augmentations.md) を購入したかによって **影響されません**。その逆も同様です。

## Memory（記憶）

Sleeve の memory（記憶）は、[BitNode](bitnodes.md) を切り替えてリセットされたときに、その Sleeve の同調率がどの値になるかを決めます。
たとえば、Sleeve の memory が `10` の場合、[BitNode](bitnodes.md) を切り替えると、その同調率は最初 `1` ではなく `10` に設定されます。

Memory は、The Covenant からアップグレードを購入することでしか増やせません。
Sleeve を追加で購入できる機能と同様に、これは [BitNode-10](bitnodes.md) でのみ利用できます。

Memory は永続的な能力値であり、`1` に戻ることはありません。
Sleeve の memory の最大値は `100` です。

Memory を購入しても同調率に即座の影響はありません。memory が影響するのは、[BitNode](bitnodes.md) に入ったときの開始時の同調率だけです。
