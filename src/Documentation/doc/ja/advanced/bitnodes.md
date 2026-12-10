# BitNode

BitNode はゲームのストーリーにおける重要な要素です。
ゲーム内では、謎めいた `jump3r` が残した手がかりをたどることで、BitNode が何であるかを知ることになります。

## BitNode とは

BitNode とは、あなたが暮らしている、この複雑にシミュレートされた現実のことです。
`jump3r` からのメッセージをたどると、人類は Enders と呼ばれる高度なエイリアン種族に支配されてきたことが分かります。Enders は仮想シミュレーションを使って人間の精神を閉じ込めていたのです。

しかし Enders は、人類を支配するための仮想現実を一つだけ作ったのではなく、多数のシミュレーションを作りました。
言い換えると、存在する BitNode は数多くあります。
これらの BitNode は互いにまったく異なります。

jump3r によると、人類に残された唯一の希望は、これらすべての BitNode を破壊することです。
そのため、プレイヤーの最終目標は、それぞれの BitNode に入り、破壊することです。

BitNode を破壊すると、プレイヤーの進行状況のほとんどはリセットされますが、強力な二段階目の永続アップグレードである [Source-File](sourcefiles.md) が得られます。
獲得できる [Source-File](sourcefiles.md) は BitNode によって異なります。

各 BitNode には、それぞれの背景設定に関連した固有の特徴があります。
例えばある BitNode では、世界が市場崩壊を伴う金融危機の真っ只中にあります。
この BitNode では、[会社](../basic/companies.md)での勤務や [Hacknet Nodes](../basic/hacknet_nodes.md) などほとんどの収入源の利益が大幅に減ります。[サーバー](../basic/servers.md)に入っている資金は少なく、成長率も下がりますが、`weaken` 関数を使うとセキュリティレベルを下げやすくなっています。

さらに、新しいコンテンツやメカニクスを導入する BitNode もあります。
例えば、[Singularity API](../../../../../markdown/bitburner.singularity.md) へのアクセスが得られる BitNode があります。
また、[ギャング](gang.md)を管理して資金と [評判](../basic/reputation.md) を稼げる BitNode もあります。

BitNode に入ったあと、すぐに別の BitNode へ移動したい場合は、`b1t_flum3.exe` を実行すると BitVerse の画面に戻れます。
ただし、この方法で現在の BitNode を離れると、その BitNode で得た進行状況はすべて失われるので注意してください。

## BitNode の破壊方法

最初は、BitNode を破壊する方法は一つしかありません。Daedalus に加入することです。
Daedalus からは、お金はかからないものの、相応の量の [派閥](../basic/factions.md) [評判](../basic/reputation.md) を必要とする [Augmentation](../basic/augmentations.md) `The Red Pill` を入手できます。

`The Red Pill` をインストールしたら、`w0r1d_d43m0n` という名前のサーバーを探し、手動で `hack` する必要があります。
このサーバーに成功裏にハッキングするには、ハッキングレベルが `3000` 以上、場合によってはそれ以上必要です。
これにより、プレイヤーの現在の BitNode が破壊されます。

BitNode を破壊する方法はもう一つありますが、これは BitNode-6 か BitNode-7（[Bladeburners](bladeburners.md)）を先に破壊することで解放されます。

BitNode を破壊すると、プレイヤーの進行状況のほとんどがリセットされます。
これには、[Augmentation](../basic/augmentations.md) やホームコンピュータの [RAM](../basic/ram.md) アップグレードなどが含まれます。
BitNode の破壊後も残るのは次のものだけです。

- [Source-Files](sourcefiles.md)
- ホームコンピュータ上の [スクリプト](../basic/scripts.md)
- [知能](intelligence.md)

## BitNode の推奨

次の BitNode を選ぶための助言が欲しい場合は、次の BitNode 推奨ガイドを確認できます。

- [BitNode 推奨 - 簡易ガイド](bitnode_recommendation_short_guide.md)
- [BitNode 推奨 - 詳細ガイド](bitnode_recommendation_comprehensive_guide.md)

## BitNode 一覧

### BitNode 1: Source Genesis

これは、Enders が人類の精神を閉じ込めるために作った最初の BitNode です。以後に作られるすべての BitNode のプロトタイプであり、試験場にもなりました。

これはプレイヤーが最初に攻略する BitNode です。特別な変更や仕組みはありません。

この BitNode を破壊すると Source-File 1 が得られます。すでに Source-File 1 を持っている場合は、そのレベルが最大 3 まで上がります。この Source-File を持っていると、新しい BitNode に入ったときホームコンピュータが 32GB の RAM で始まり、プレイヤーのすべての倍率が次のように上がります。

- レベル1: 16%
- レベル2: 24%
- レベル3: 28%

### BitNode 2: Rise of the Underworld

2050 年代に西側政府の権力が崩壊すると、その空白を組織犯罪グループがすぐに埋めました。社会と文明が崩れるにつれ、人々は簡単に人間の内にある悪と野蛮の衝動に屈しました。組織犯罪の派閥は、あっという間に現代世界の頂点に上り詰めました。

特定の派閥（Slum Snakes、Tetrads、The Syndicate、The Dark Army、Speakers for the Dead、NiteSec、The Black Hand）では、プレイヤーが自分のギャングを結成して管理できます。ギャングは資金と、対応する派閥との評判を稼ぐことができます。ギャング派閥は他の派閥より多くの Augmentation を提供し、BitNode-2 では The Red Pill も提供します。

この BitNode を破壊すると Source-File 2 が得られます。すでに Source-File 2 を持っている場合は、そのレベルが最大 3 まで上がります。この Source-File を持っていると、カルマが一定値まで下がった後、他の BitNode でもギャングを結成できるようになります。また、犯罪の成功率、犯罪による資金、魅力の倍率が次のように上がります。

- レベル1: 24%
- レベル2: 36%
- レベル3: 42%

### BitNode 3: Corporatocracy

私たちの最大の幻想は、健全な社会が富の追求だけを中心に回る、という考えです。

21 世紀初頭、経済と政治のグローバル化によって世界は企業支配社会になり、そのまま後戻りしませんでした。今や特権的なエリートは、喜んで自国の人々を破産させ、自分たちのコミュニティを荒廃させ、富を増やすためなら隣人を家から追い出すことさえ厭いません。

この BitNode では、自分の企業を作って管理できます。成功した企業は莫大な利益を生む可能性があります。

この BitNode を破壊すると Source-File 3 が得られます。すでに Source-File 3 を持っている場合は、そのレベルが最大 3 まで上がります。この Source-File を持っていると、他の BitNode でも企業を作れるようになります（ただし一部の BitNode ではこの仕組みが無効になっています）。また、レベル 3 では完全な API が恒久的に解放されます。この Source-File は、魅力と会社給与の倍率も次のように上げます。

- レベル1: 8%
- レベル2: 12%
- レベル3: 14%

### BitNode 4: The Singularity

シンギュラリティが到来しました。人類は姿を消し、人間というより機械に近い、人工的な超知能の存在に取って代わられました。

この BitNode では、Singularity 関数と呼ばれる新しい Netscript 関数群が使えるようになります。これらの関数を使うと、派閥や会社での勤務、Augmentation の購入やインストール、プログラムの作成など、ゲームのほとんどの側面をスクリプトで制御できます。

この BitNode を破壊すると Source-File 4 が得られます。すでに Source-File 4 を持っている場合は、そのレベルが最大 3 まで上がります。この Source-File を持っていると、他の BitNode でも Singularity 関数にアクセスして使えます。この Source-File は Singularity 関数の RAM コストを、レベルに応じて次の倍率にします。

- レベル1: 16倍
- レベル2: 4倍
- レベル3: 1倍

### BitNode 5: Artificial Intelligence

それは不可能だと言われました。人間の脳と、その意識や知能は再現できないと言われました。脳の複雑さは予測不能で非線形な相互作用から生じるもので、1 と 0 では模倣できないと言われました。しかし、それは間違いでした。

この BitNode を破壊すると Source-File 5 が得られます。すでに Source-File 5 を持っている場合は、そのレベルが最大 3 まで上がります。この Source-File は、知能（Intelligence）という新しいステータスを与えます。知能は恒久的かつ永続的であり（1 に戻されることは決してありません）、特別です。ただし、知能の経験値の獲得はほかのステータスよりずっと遅くなります。知能のレベルが高いほど、ゲーム内の多くの行動の生産性が上がります。

さらに、この Source-File によって次のものが解放されます。

- `getBitNodeMultipliers()` Netscript 関数
- `Formulas.exe` への恒久的なアクセス
- `Stats` ページ上の BitNode 倍率情報へのアクセス

また、ハッキング関連のすべての倍率も次のように上がります。

- レベル1: 8%
- レベル2: 12%
- レベル3: 14%

### BitNode 6: Bladeburners

21 世紀半ば、OmniTek Incorporated は高度な合成人間（略して Synthoid）の設計と製造を始めました。同社は Synthoid の第 6 世代設計である MK-VI で大きな技術的ブレイクスルーを達成し、超知能の AI を開発しました。これは史上初めて生まれた知覚を持つ AI だったと主張する人も多くいます。その結果、Synthoid のモデルは、自分たちを生み出した人間よりも強く、速く、賢いものになりました。

この BitNode では、NSA の Bladeburner 部門にアクセスできるようになります。これは進行の新しい仕組みを提供します。

この BitNode を破壊すると Source-File 6 が得られます。すでに Source-File 6 を持っている場合は、そのレベルが最大 3 まで上がります。この Source-File を持っていると、他の BitNode でも NSA の Bladeburner 部門にアクセスできます。さらに、この Source-File は戦闘系ステータスすべてのレベルと経験値獲得率を次のように上げます。

- レベル1: 8%
- レベル2: 12%
- レベル3: 14%

### BitNode 7: Bladeburners 2079

21 世紀半ば、あなたは OmniTek Incorporated で、高度な合成人間（略して Synthoid）の AI 設計チームの一員として最先端の仕事をしていました。同社の Synthoid 第 6 世代設計である MK-VI の大きな技術的ブレイクスルーに貢献し、超知能の AI を開発しました。これは史上初めて生まれた知覚を持つ AI だったと主張する人も多くいます。その結果、Synthoid のモデルは、自分たちを生み出した人間よりも強く、速く、賢いものになりました。

この BitNode では、NSA の Bladeburner 部門にアクセスできるようになります。これは進行の新しい仕組みを提供します。

この BitNode を破壊すると Source-File 7 が得られます。すでに Source-File 7 を持っている場合は、そのレベルが最大 3 まで上がります。この Source-File を持っていると、他の BitNode でも NSA の Bladeburner 部門にアクセスできます。さらに、この Source-File は Bladeburner の倍率すべてを次のように上げます。

- レベル1: 8%
- レベル2: 12%
- レベル3: 14%。さらに Bladeburner 部門に参加すると、直ちに "The Blade's Simulacrum" Augmentation を入手します

### BitNode 8: Ghost of Wall Street

あなたは、ウォール街で頭角を現そうとする新進気鋭のヘッジファンドマネージャーです。

この BitNode では次のとおりです。

- 開始時の資金は 2.5 億です。
- WSE の会員資格と TIX API を最初から持っています。
- 株の空売りや、さまざまな種類の注文（指値/逸失）を出せます。

この BitNode を破壊すると Source-File 8 が得られます。すでに Source-File 8 を持っている場合は、そのレベルが最大 3 まで上がります。この Source-File は次の効果をもたらします。

- レベル1: WSE と TIX API への恒久的なアクセス
- レベル2: 他の BitNode で株の空売りができる
- レベル3: 他の BitNode で指値/逸失注文が使える

この Source-File は、grow() の威力倍率も次のように上げます。

- レベル1: 12%
- レベル2: 18%
- レベル3: 21%

### BitNode 9: Hacktocracy

Fulcrum Secret Technologies がオープンソースの Linux ディストリビューション Chapeau を公開すると、それはすぐに地下ハッキングコミュニティで好まれる OS になりました。Chapeau は、悪意ある目的で使われるグローバルな分散型ネットワーク Hacknet を動かしていたことで特に悪名高くなりました。Fulcrum Secret Technologies はこのプロジェクトをすぐに見捨て、関係を断ちました。

この BitNode では、Hacknet サーバーが解放されます。これは Hacknet ノードの強化版です。Hacknet サーバーはハッシュを生成し、ハッシュはさまざまなアップグレードに使えます。

この BitNode を破壊すると Source-File 9 が得られます。すでに Source-File 9 を持っている場合は、そのレベルが最大 3 まで上がります。この Source-File は次の効果をもたらします。

- レベル1: 他の BitNode で Hacknet サーバーが恒久的に解放される
- レベル2: 新しい BitNode に入ったとき、ホームコンピュータが 128GB の RAM で始まる
- レベル3: 新しい BitNode に入ったとき、高度に強化された Hacknet サーバーを得られる

（この Source-File のレベル 3 の効果は、新しい BitNode に入ったときにのみ適用され、Augmentation をインストールしたときには適用されないことに注意してください）

この Source-File は、Hacknet の生産量を上げ、Hacknet のコストを下げるものでもあります。

- レベル1: 12%
- レベル2: 18%
- レベル3: 21%

### BitNode 10: Digital Carbon

2084 年、VitaLife は Persona Core を世界に公開しました。これは人々が自分の意識をデジタル化できる技術です。デジタル化されたデータを送信することで、その意識を Synthoid やほかの肉体へ移すことができました。人間の肉体は、人間の意識を入れる「スリーブ」にすぎなくなりました。人類はついに、少なくとも支払える人々にとっては、不死を手に入れたのです。

この BitNode では、Sleeve とグラフト技術が解放されます。

- Sleeve: 自分の意識を Synthoid に複製し、異なるタスクを非同期に実行できるようにします。この BitNode の外では Sleeve を購入したり強化したりすることはできません。
- Grafting: 新東京の VitaLife を訪ねると、この技術を利用できるようになります。Augmentation をグラフトできるようになり、Augmentation をインストールする別の方法となります。

この BitNode を破壊すると Source-File 10 が得られます。すでに Source-File 10 を持っている場合は、そのレベルが最大 3 まで上がります。この Source-File は、他の BitNode で Sleeve と Grafting API を解放します。この Source-File のレベルが上がるごとに、Sleeve が 1 体ずつ与えられます。

### BitNode 11: The Big Crash

2050 年代は、世界中で大規模な暴動と無政府的な反乱が起きた時代でした。この混乱期を経て、アメリカや中国をはじめとする多くの超大国が政府を再編しました。しかし、世界がようやくこの暗い時代から立ち直り始めたところで、金融の大災害が襲いました。

多くの国では、市民の混乱に対処するための莫大な費用によって政府が破産しました。この混乱の中で、ハッカーたちは世界最大の電子銀行から何十億ドルもの金を盗み、政府は支払い不能に陥った銀行を救済できず、国際的な銀行危機を引き起こしました。今や世界は、史上最大の経済危機の真っ只中で、ゆっくりと崩壊しつつあります。

この BitNode を破壊すると Source-File 11 が得られます。すでに Source-File 11 を持っている場合は、そのレベルが最大 3 まで上がります。この Source-File を持っていると、会社の好感度が 1 上がるごとに、その会社でのプレイヤーの給与と評判獲得率が両方とも 1% 上がります（評判獲得率のみが上がるのではありません）。また、この Source-File は会社の給与と評判獲得の倍率も次のように上げます。

- レベル1: 32%
- レベル2: 48%
- レベル3: 56%

さらに、購入する Augmentation ごとの価格上昇も次のように下がります。

- レベル1: 4%
- レベル2: 6%
- レベル3: 7%

### BitNode 12: The Recursion

反復するのは人間的であり、再帰するのは神的である。

この BitNode は、破壊されるたびに少しずつ難しくなります。この BitNode を破壊すると Source-File 12 が得られます。すでに Source-File 12 を持っている場合は、そのレベルが上がります。Source-File 12 に最大レベルはありません。この Source-File のレベルごとに、どの BitNode でも、その Source-File のレベルと同じ値の NeuroFlux Governor を持った状態で開始できます。

### BitNode 13: They're lunatics

2040 年代に Augmentation が発明されて以来、Church of the Machine God という宗教団体が、誰もが望んでいた以上の支持を集めてきました。

その指導者であるアリソン「マザー」スタネックは、ほかのどの Augmentation をも凌ぐ力を持つ、自分だけの Augmentation を作り出したと言われています。彼女は重慶にいます。彼女を見つけて信頼を得てください。

この BitNode を破壊すると Source-File 13 が得られます。すでに Source-File 13 を持っている場合は、そのレベルが最大 3 まで上がります。この Source-File を持っていると、Church of the Machine God が他の BitNode にも現れるようになります。

この Source-File のレベルが上がるごとに、Stanek's Gift のサイズが大きくなります。

Source-File 7.3 の効果により、この Source-File を持っている場合は、Bladeburner 部門に参加する前に Stanek's Gift を受け入れる必要があります。

### BitNode 14: IPvGO Subnet Takeover

2070 年後半、.org バブルが崩壊し、新たに導入された IPvGO の「ネット」の大部分は一夜にして崩壊しました。それ以来、さまざまな派閥が、計算能力を支配するために小さなサブネットを奪い合っています。これらのサブネットは、現在の所有者から奪い取ることさえできれば、適切な者の手の中で非常に価値があります。他の派閥があなたに立ちはだかりますが、慎重な選択によって打ち勝つことができます。ネットの空いた領域を支配して、彼らがあなたのネットワークを破壊しようとする試みを阻止しましょう！

この BitNode を破壊すると Source-File 14 が得られます。すでに Source-File 14 を持っている場合は、そのレベルが最大 3 まで上がります。この Source-File は次の効果をもたらします。

- レベル1: Node Power によるステータス倍率が 100% 増加
- レベル2: go.cheat API が恒久的に解放される
- レベル3: go.cheat API の成功率が加算で 25% 増加

この Source-File は、各派閥に対して連勝によって得られる好感度の上限も次のように上げます。

- レベル1: 20 万 rep 相当
- レベル2: 30 万 rep 相当
- レベル3: 40 万 rep 相当

さらに、2 連勝したときに評判から好感度へ変換される量も次のように上げます。

- レベル1: 1000 rep で好感度 1
- レベル2: 1500 rep で好感度 1
- レベル3: 2000 rep で好感度 1

### BitNode 15: The Secrets of the Dark Net

インターネットの未知の秘密めいた領域に踏み込むと、抑圧的な権力や監視からの自由が約束されます。安定を捨ててダークウェブに向かうことには危険が伴いますが、報酬もあります。従来のサーバーネットワークと違い、「ダーク」ネットは絶えず変化し、複雑で、信頼できない場所です。サーバーはいつでも移動したり消えたりすることがあります。遠距離通信はしばしば不可能で、スクリプトは自給自足で耐久性があり、生き残るために自らを複製する必要があります。

ダークネットのサーバーの弱いパスワードや漏れたログを利用できれば、ダークネットの最も深い部分とその秘密にアクセスできるでしょう。この BitNode では、Daedalus 派閥はまだ伝説の Red Pill Augmentation を見つけて独占していません。
伝説によると、それはどこか、暗闇のどこかに存在するとされています……

この BitNode を破壊すると Source-File 15 が得られます。すでに Source-File 15 を持っている場合は、そのレベルが最大 3 まで上がります。

この Source-File は次の効果をもたらします。

- レベル1: TOR ルーターと DarkscapeNavigator.exe を恒久的に最初から持ち、すべての BitNode でダークウェブ全体を解放する。
- レベル2: 魅力のレベルが仕事の給与と評判獲得を上げる。また、認証速度が 20% 上がる。
- レベル3: 魅力のレベルが派閥の仕事での評判獲得を上げる。また、.cache ファイルから得られる経験値と資金が 50% 増える。
