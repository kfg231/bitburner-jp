# ダークウェブネットワーク

楽な儲け……秘密のオーグメンテーション……いわゆる「ダーク」ネットワークの誘惑的な呼び声は、何年も前から噂として響いてきました。未知で秘密めいたインターネットの奥深くへ踏み込めば、抑圧的な権力や監視からの自由が手に入る、と言われています。

しかし、インターネットを離れてダークウェブへ向かうことには、リスクも潜んでいます……そして報酬も。正しい知識を持ち（そして自分の機転だけで生き延びられるだけの度胸がある）人であれば、この規制のないネットワーク上にある、セキュリティの甘いコンピューターへ入り込めるでしょう。たとえば、あなたのような人です。

API の NS ドキュメント全体は、[API ドキュメントのページ](../../../../../markdown/bitburner.darknet.md)をご覧ください。

### アクセスには DarkscapeNavigator.exe が必要です

これは [TOR Router](../basic/programs.md) か、重慶にある怪しい場所で購入できます。

### ネットワークの構造

従来の BitBurner のネットワークと違い、ダークネットは常に変化しています。サーバーが再起動したり、位置や他のサーバーとの接続を変えたり、そのまま無期限にオフラインになったりすることもあります。また、ネットワークは単純な木構造ではなく、接続のループ、後戻り、そして探索すべき孤立したサーバーの島を含んでいます。

ダークネットの変異のため、遠距離での通信はしばしば困難か不可能です。ダークネット上のサーバーは自由にアクセスできず、スクリプトが認証済みのセッションで動いているときにのみ操作や変更ができます。これは通常、近くに直接接続されている必要があることを意味します。つまり、既知のダークネットの残りの部分から完全に切り離されていることが非常に多いサーバーへ、スクリプトを効果的に配備・探査・移動・複製する方法を見つける必要があるということです。

場合によっては、より深い部分のダークネットへ行く唯一の方法が、サーバーが別の場所へ移動するときに便乗することです！

### 要約: ダークネット API の概要

**このドキュメントの最後に、これらの API メソッドの一部を実際に使うサンプルのスターターススクリプトがあります。**

- `ns.dnet.getServerDetails(hostname)`: サーバーのパスワードのヒントと形式、そしてそのサーバーがオフラインか、現在のサーバーに接続されているかを教えてくれます。
- `ns.dnet.probe()`: スクリプトのサーバーに直接接続されたダークネットサーバーを見つけられます。クラックの対象や、スクリプトをコピーする先を探すのに使います。
- `await ns.dnet.authenticate(hostname, password)`: スクリプトのサーバーに直接接続されたサーバーに対して、パスワードを推測して確認できます。正解すると管理者権限を得られ、`ns.exec()` や `ns.scp()` でそのサーバーへスクリプトを移動できます。
- `await ns.dnet.heartbleed(hostname)`: パスワードを試した後で、サーバーのログを読み取れます。ログには必要な手がかりや、対話的なフィードバックが含まれている場合があります。
- `ns.dnet.connectToSession(hostname, password)`: 既に知っているパスワードを使い、離れた場所からダークネットサーバーにログインできます。直接接続なしで `ns.scp()` によりファイルを遠隔転送するのに必要です。
- `ns.dnet.memoryReallocation(hostname)`: 対象サーバーでブロックされている RAM を解放できます。サーバーにブロックされた RAM がある場合、その量は上のサーバー詳細や `ns.dnet.getBlockedRam(hostname)` で確認できます。
- `ns.dnet.openCache(fileName)`: ダークネットサーバー上の `.cache` ファイルを開けます。中身は非常に価値がある場合があります。
- `ns.dnet.phishingAttack()`: お金や、ときには `.cache` ファイルを生み出す攻撃を仕掛けられます。効果はカリスマ性と犯罪の成功ステータスに応じて変わります。
- `ns.dnet.setStasisLink(boolean)`: ダークネットサーバーを現在の位置に固定できます。これにより、サーバーの移動やオフライン化を防ぐとともに、離れた場所からそのサーバーへ `ns.exec()` でスクリプトを送ることができます。
- `ns.dnet.induceServerMigration(hostname)`: 接続されたサーバーを対象にでき、十分に繰り返すと、そのサーバーをダークネット上の新しい場所へ強制的に移動させます。
- `ns.dnet.promoteStock(stockSymbol)`: プロパガンダにより、対象の株式の変動性を高めます。その株の取引で得られる利益の可能性を高められます。

### 用語集

- **ダークウェブ（Dark Web）** - [TOR Router](../basic/programs.md) が提供するインフラストラクチャ。

- **ダークネット（Darknet）** - ダークウェブ上に存在する「ダーク」なネットワークで、`DarkscapeNavigator.exe` を通じてアクセスします。ここで話題にしているすべてが起きている場所です。

- **"darkweb"** - ダークネット内に存在するサーバーの名前です。ダークウェブそのものと混同しないでください。

- **変異（Mutation）** - ダークネットにおける変化の1回分の発生。サーバーは位置や他のサーバーとの接続を変えることがあり、再起動したりオフラインになったりすることもあります。

- **不安定性（Instability）** - 認証の動作に適用されるペナルティの名称です。

- **認証済み（Authenticated）** - スクリプトが正しいパスワードで dnet.authenticate を呼び出すと、2 つのことが起こります。まず、そのサーバーの管理者権限が与えられます（NUKE を実行したときと同じです）。次に、authenticate を呼び出したスクリプトが対象サーバーとのセッションを得ます。一部の dnet API メソッドでは、対象サーバーとのセッションが必要です。

- **セッション（Session）** - ダークネットサーバーに対して `ns.scp()` や `ns.exec()` を行うには、そのサーバーとのセッションが必要です。スクリプトは正しいパスワードで `ns.dnet.authenticate()` を呼び出すとセッションを得られます。どのスクリプトかが一度そのサーバーの認証に成功していれば、`ns.dnet.connectToSession()`（RAM コストの低い同期 API）を呼び出してセッションを得ることもできます。セッションはPID（スクリプトの実行中のインスタンス）ごとに管理される点に注意してください。`ns.exec()` や `ns.scp()` でそのサーバーへ操作するには、スクリプトごとに個別にセッションを得る必要があります。

- **接続済み（Connected）** - ネットワーク上の各サーバーには、接続されている特定の他のサーバーがあります。これらは UI で見えるリンク、ターミナルで "scan" を使ったときに現れるサーバー、または `ns.dnet.probe()` で確認できるサーバーです。この種の直接接続は、ほとんどの dnet API メソッドで必要です。`ns.exec()` には、直接接続か、対象ダークネットサーバーへのバックドアまたはステーシスリンクが必要です。

- **オフライン（Offline）** - ダークネットサーバーは時々オフラインになります。事実上、そのサーバーは削除され、そこで動いていたスクリプトはすべて停止します。やがて同じ名前のサーバーが再び現れることもありますが、パスワードは異なり、スクリプトは完全に消去された状態になります。オフラインのサーバーを対象にした API 呼び出しは、存在しないサーバーに対して通常発生する例外ではなく、デフォルトの失敗応答を返します。オフラインサーバーのリストは、オーグメンテーションのインストールやゲームの再読み込み時にクリアされるため、注意してください。

### ダークネットスクリプトの設計上の考慮点

ダークネット用のスクリプトを設計する際は、アプローチを決める前に次の点を念頭に置いてください。

#### ダークネットは変化し、スクリプトは時々停止し、サーバーは消えることがあります。

- スクリプトを保持していたプロセスが停止しても失われないように、パスワードをどう保存しますか？
- 再起動された隣接サーバーをどう監視しますか？
- 実行中のスクリプトの多くまたはすべてが停止した場合、どう復旧しますか？

#### ダークネットは複雑に絡み合っており、簡単には遠隔で移動できません。

- ターミナルから接続できるサーバーへの経路をどう見つけますか？
- スクリプトに新しいバージョンができたとき、どう更新しますか？
- 自分がいる場所とつながっていないネットワークの部分へ、どうスクリプトを届けますか？

#### ダークネットには大量の RAM がありますが、標準ネットワークより利用が困難です。

- その大量の RAM を最も有効に使うには、どうすればよいですか？
- 状況が変わったとき、その RAM を使うスクリプト同士をどう連携させますか？

#### ダークネットは、どこを探すかさえ分かれば、データの宝庫です。

- 一部のデータファイルには認証情報が含まれています。
- サーバーが別のサーバーへ認証することがあり、その認証情報はサーバーのログや送受信されるパケットで見えることがあります。
- 一部のデータファイルには、よく再利用されるパスワードの一覧が含まれています。

### dnet.probe() でダークネットを探索する

ダークネットのサーバーは、公式の監視を逃れようとして、`ns.scan()` を使っても表示されません。（これが「ダークネット」という名前の由来です！）
見つけるには、まず [プログラム](../basic/programs.md) の `DarkscapeNavigator.exe` が必要です。これにより `ns.dnet` API が使えるようになります。その後、`ns.dnet.probe()` で現在のサーバーに接続されたダークネットサーバーの一覧を確認できます。probe は遠距離では動作しない点に注意してください。`ns.scan()` のように離れたサーバーを対象にすることはできません。ダークネットを探索するには、スクリプトを 1 台ずつサーバーに配置していく必要があります。

```js
const nearbyDarknetServers = ns.dnet.probe();
for (const hostname of nearbyDarknetServers) {
  /* do something with each server here */
}
```

### サーバーへのアクセスを得る

ダークネットのサーバーは、市販の数種類のポートオープナーで簡単に侵入できるものではありません。代わりに、各サーバーのパスワードを解読して、そのサーバー上でスクリプトを動かし、通過する方法を見つける必要があります。幸い、各サーバーのログがパスワードを推測する際のヒントとフィードバックを与えてくれます。また、似たモデルのコンピューターには似た脆弱性があることに気づくでしょう。サーバーの認証コードの推測方法が分からない場合は、既に解除したダークネットサーバーのメモを探してみてください。パズルの解き方のヒントが書かれていたり、ほかにも役立つデータファイルが見つかったりすることがあります。

### dnet.authenticate() と dnet.heartbleed() でサーバーをクラックする

ダークネットのサーバーとやり取りするには、パスワードが必要です。まずは `ns.dnet.getServerDetails()` を使って、サーバーの重要な情報を確認しましょう。パスワードのヒントが得られ、そのサーバーがまだオンラインかどうかも分かります。

`await ns.dnet.authenticate()` を使うと、推測したパスワードが正しいかどうかを確認できます。（await を忘れないでください。ネットワークリクエストには時間がかかります！）カリスマ性が高いほど、脆弱なサーバーのセキュリティを素早く口先で突破できます。スレッド数を増やすとこの処理も速くなります。複数のスクリプトで連携できるなら、作業を複数のスクリプトに分けたほうが速い場合もあります。（**`ns.dnet.authenticate()` は、近くに接続されたサーバーにしか対象を指定できない**点に注意してください。`ns.dnet.probe()` または `ns.dnet.getServerDetails()` を使うと、サーバーが現在のサーバーに接続されているかを確認できます。）

```js
const details = ns.dnet.getServerDetails(hostname);
if (!details.isConnectedToCurrentServer || !details.isOnline) {
  /* If the server isn't connected or is offline, we can't authenticate */
  return false;
}

if (details.modelId === "ZeroLogon") {
  /* Try to guess the password, based on the model ID and static password hint */
  ns.print(details.passwordHint);
}
```

パスワードを探している間は、`await ns.dnet.heartbleed()` という脆弱性利用を使って、対象サーバーのログを取り出せます。これにより最新のログが取得でき、場合によっては、前回のパスワードが正しくなかった理由を示す追加のヒントや手がかりが見えることがあります。認証の試行に加えて、サーバー自身の通信も一部がログに記録されます。それらは役に立たないことも多いですが、興味深いヒントや、他のサーバーのパスワードが含まれていることさえあります。（これらは、ダークネットの UI でサーバーをクリックしたときに見えるのと同じログです。）

正しいパスワードで `ns.dnet.authenticate()` が成功すると、そのサーバーの管理者権限を得られます（NUKE.EXE を使ったときと似ています）。また、スクリプトにそのサーバーとのセッションが与えられるので、`ns.scp()` と `ns.exec()` でそのサーバーを操作できます。

正しいパスワードが分かったら、後で必要になるので保存しておきましょう。（ほかのスクリプトが接続するためや、サーバーが再起動して、スクリプトを再び起動する必要が生じた場合のためです。）スクリプトが後で停止しても失われないように、耐久性のある場所にパスワードを保存してください。

```js
const result = await ns.dnet.authenticate(hostname, passwordToAttempt);
if (result.success === false) {
  const recentLogResult = await ns.dnet.heartbleed(server, { peek: true });
  ns.print(recentLogResult.logs);
}
```

### ns.exec() と ns.scp() でサーバーを変更する

ダークネットのサーバーはパスワードで保護されています。つまり、管理者権限を得たり、ファイルを `ns.scp()` で送ったり、スクリプトを `ns.exec()` で実行したりするには、セッションを得る必要があります。`ns.dnet.authenticate()` でパスワードを見つけることに成功すると、そのコマンドを実行したスクリプトに自動的にセッションが与えられます。

一度認証に成功すると、他のスクリプトも `ns.dnet.connectToSession()` とそのサーバーのパスワードを使って、同じサーバーに接続できます。これは同期的な処理で、どれだけ離れていても実行できます。`authenticate` の呼び出しを待つ必要はありません。

セッションを確立すれば、`ns.scp()` によるファイル転送は距離に関係なく行えます。しかし、`ns.exec()` では、対象がスクリプトのサーバーに直接接続されているか、バックドアまたはステーシスリンクが設定されている必要があります。
直接接続は `ns.dnet.probe()` または `ns.dnet.getServerDetails()` で確認できます。

```js
// the darknet server in "hostname" must be either backdoored, stasis linked, or directly connected to the server this
// script is running on to allow exec calls from the current server
if (ns.dnet.getServerDetails(hostname).isConnectedToCurrentServer) {
  ns.dnet.connectToSession(hostname, previouslyDiscoveredPassword);
  ns.scp("my_script.js", hostname);
  ns.exec("my_script.js", hostname, {
    preventDuplicates: true, // This prevents running multiple copies of this script, if there is already one on that server
  });
}
```

### dnet.openCache() と dnet.phishingAttack() でサーバーから戦利品を得る

解除したサーバーの `.cache` ファイルに、価値のあるデータが見つかることがあります。お金や経験値、プログラム、さらには株式市場へのアクセスキーが含まれている場合もあります。ターミナルから `run` で開くか、そのサーバー上のスクリプトから `ns.dnet.openCache()` で開けます。現在のサーバーに `.cache` ファイルがあるかどうかは、`ns.ls(ns.getHostname(), '.cache')` で確認できます。

ダークネットサーバーにアクセスできるようになったら、自分の目的のために使い始められます。その選択肢の 1 つは、`ns.dnet.phishingAttack()` を実行して、カリスマ性を高めつつ、技術に疎い中間管理職からお金をだまし取ることです。ときには、その試みの中で `.cache` データファイルを盗み出せることさえあります。

### dnet.memoryReallocation() で RAM を増やす

ダークネットのサーバーは、既に誰かの所有物であり、持ち主がすでに使っていることがよくあります。こうしたサーバーの一部では、最初に認証したときに、RAM の一部が持ち主の（明らかに無駄な）目的で「使用中」になっています。その RAM は、`ns.dnet.memoryReallocation()` を繰り返し呼び出すことで、完全に自分のものとして解放できます。RAM をすべて解放すると、残されていた価値のある `.cache` ファイルが見つかることが多いです。

### dnet.setStasisLink() でサーバーを安定させる

ダークネットのサーバーは、信頼性が非常に低いことで知られています。変異の後は、再起動したりオフラインになったりして、その上で動いていたスクリプトがすべて停止することがあります。また、作業中の場所から離れてしまうこともあります。この問題に対抗するため、利用できる「ステーシスリンク」の数には上限があります。これは `ns.dnet.setStasisLink()` を使って現在のサーバーに設定（または解除）できます。サーバーにステーシスリンクを設定すると、そのサーバーの位置がダークネット上で固定され、オフラインになることも防げます。また、そのサーバーへ離れた場所から `ns.exec()` でスクリプトを送ったり、ターミナルから `connect` したりできるようになります。

`ns.dnet.getStasisLinkedServers()` でステーシスリンクが設定されているサーバーを確認でき、`ns.dnet.getStasisLinkLimit()` で現在の上限を確認できます。

### バックドアと dnet.getDarknetInstability()

ダークネットのサーバーにバックドアを仕掛けると、ターミナルからそのサーバーに接続できるだけでなく、どれだけ離れていても `ns.exec()` でそのサーバー上にスクリプトを遠隔で起動できるようになります。直接接続が常に保証されていないネットワークでは、これは非常に大きな利点です。

しかし、バックドアの設置には大きな欠点もあります。「不安定性（Instability）」により認証の動作が変化し、その度合いはダークネット上の既存のバックドア数に応じて大きくなります。ダークネットの現在の不安定性ペナルティの値は、`ns.dnet.getDarknetInstability()` で確認できます。

### dnet.induceServerMigration() でサーバーを移動させる

ダークネットの一部は他の部分から切り離されており、「エアギャップ」が生じています。これらを越えられるのは、変異でサーバーが移動するときに、そのサーバーに便乗する場合だけです。都合よくサーバーが移動するのを待つのは不確実ですが、移動を早めることはできます。

`ns.dnet.induceServerMigration()` を繰り返し呼び出すと、対象サーバーに力が蓄積され、最終的にそのサーバーは強制的に移動させられます。（多くの場合、ネットのより深い場所へ移動しますが、移動の方向は保証されません。）`ns.dnet.induceServerMigration()` は、スクリプトの現在のサーバーに直接接続されたサーバーにしか対象を指定できませんが、複数のサーバーが同じサーバーを対象にすると効果が重なります。

### dnet.promoteStock() で株式の変動性を高める

株式の変動性は、株式市場の更新ごとに価格がどれだけ上下するかを決めるものです。`ns.dnet.promoteStock()` を繰り返し呼び出すと、対象の株式を選んで変動性を大きく高められます。これは、`ns.hack()` や `ns.grow()` の株式オプションを使ったときのように予測を変えるわけではありません。株価は、おおむね同じ上昇または下降の軌道を進みます。しかし、保有している（または購入を検討している、またはオプションを持っている）重要な株式に対して `ns.dnet.promoteStock()` を慎重に使うと、株式市場からの利益を増やせます。

## サンプルスクリプト

### **警告: 完全にゼロからコードを始めたい場合は、ここで止まってください。**

（ここで止まらなくても構いません。判断はお任せします :)

（これは素早く始められるように用意したものです。使うかどうかは自由に決めてください。）

（これを目で見ることで、あなたは完全に合法とは言えない知識を学ぶことに同意したことになります。）

これは、ダークネット API の使い方を示す、単純な自己複製スクリプトです。

まだ多くの改善が必要で、現時点では 1 種類のモデルにしか対応していません。改善案やアイデアは、コード内の `// TODO` を参照してください。

```js
/** @param {NS} ns */
export async function main(ns) {
  while (true) {
    // Get a list of all darknet hostnames directly connected to the current server
    const nearbyServers = ns.dnet.probe();

    // Attempt to authenticate with each of the nearby servers, and spread this script to them
    for (const hostname of nearbyServers) {
      const authenticationSuccessful = await serverSolver(ns, hostname);
      if (!authenticationSuccessful) {
        continue; // If we failed to auth, just move on to the next server
      }

      // If we have successfully authenticated, we can now copy and run this script on the target server
      ns.scp(ns.getScriptName(), hostname);
      ns.exec(ns.getScriptName(), hostname, {
        preventDuplicates: true, // This prevents running multiple copies of this script
      });
    }

    // TODO: free up blocked RAM on this server using ns.dnet.memoryReallocation(hostname)

    // TODO: look for .cache files on this server and open them with ns.dnet.openCache(filename)

    // TODO: take advantage of the extra RAM on darknet servers to run ns.dnet.phishingAttack() calls for money

    await ns.sleep(5000);
  }
}

/** Attempts to authenticate with the specified server using the Darknet API.
 * @param {NS} ns
 * @param {string} hostname - the name of the server to attempt to authorize on
 */
export const serverSolver = async (ns, hostname) => {
  // Get key info about the server, so we know what kind it is and how to authenticate with it
  const details = ns.dnet.getServerDetails(hostname);
  if (!details.isConnectedToCurrentServer || !details.isOnline) {
    // If the server isn't connected or is offline, we can't authenticate
    return false;
  }
  // If you are already authenticated to that server with this script, you don't need to do it again
  if (details.hasSession) {
    return true;
  }

  switch (details.modelId) {
    case "ZeroLogon":
      return authenticateWithNoPassword(ns, hostname);

    // TODO: handle other models of darknet servers here

    // TODO: get recent server logs with `await ns.dnet.heartbleed(hostname)` for more detailed logging on
    // failed auth attempts

    default:
      ns.tprint(`Unrecognized modelId: ${details.modelId}`);
      return false;
  }
};

/** Authenticates on 'ZeroLogon' type servers, which always have an empty password.
 *  @param {NS} ns
 *  @param {string} hostname - the name of the server to attempt to authorize on
 */
const authenticateWithNoPassword = async (ns, hostname) => {
  const result = await ns.dnet.authenticate(hostname, "");
  // TODO: store discovered passwords somewhere safe, in case we need them later
  return result.success;
};

/** This lets you tab-complete putting "--tail" on the run command so you can see the script logs as it runs, if you want
 *  If you add support to the script to take other arguments, you can add them here as well for convenience
 *  @param {AutocompleteData} data */
export function autocomplete(data) {
  return ["--tail"];
}
```
