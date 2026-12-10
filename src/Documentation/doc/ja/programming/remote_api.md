# Remote API

Bitburner は WebSocket サーバーに接続でき、そのサーバーは一部の API を通じて Bitburner のデータを読み書きできます。この機能の最も一般的な用途は、Bitburner と外部システムの間でファイルを同期することです。Remote API ツールを使うと、任意のテキストエディタでスクリプトを書き、それを Bitburner と同期できます。

必要なことは 2 つだけです:

- Remote API ツールを起動する。
- Bitburner で Options -> Remote API を開く。"hostname" と "port" を設定し、"Connect" を押す。

## コミュニティツール

これらのツールはすべて、スクリプトを Bitburner に同期できます。一部のツールは TypeScript/JSX から JavaScript へのトランスパイルに対応しています。
なお、Bitburner は TypeScript/JSX をネイティブでサポートしています。

リンク:

- [typescript-template](https://github.com/bitburner-official/typescript-template): コンピューター上の Typescript/Javascript をゲームに同期するためのテンプレートです。
- [viteburner](https://github.com/Tanimodori/viteburner): vite を使ってスクリプトの変換、ファイルの同期、RAM の監視などを行う Bitburner 用のデーモンツールです。
- [bb-external-editor](https://github.com/shyguy1412/bb-external-editor): esbuild を使ってスクリプトをトランスパイルおよびバンドルするツールです。JS、TS、React をサポートし、ブラウザ互換の任意の npm ライブラリからのインポートにもすぐ対応しています。
- [BitburnerGoFilesync](https://github.com/CTNOriginals/BitburnerGoFilesync): セットアップやサードパーティ製ライブラリが不要なスタンドアロンのバイナリ CLI ツールです。非常にシンプルで、すぐに使えるように設計されています。
- [VS Code Extension: Bitburner File Sync Plugin](https://github.com/ficocelliguy/bitburner-file-sync-plugin): ローカルのスクリプトファイルを Bitburner に同期する VS Code 拡張機能です。

`typescript-template` と `BitburnerGoFilesync` は、オプションと機能が少ないのが特徴です。シンプルさは設計上の意図によるものです。  
`viteburner`、`bb-external-editor`、`VS Code Extension: Bitburner File Sync Plugin` はより高度な機能を備えており、特定の用途に対してより細かい制御を提供する場合があります。

## トラブルシューティングのヒント

- ツールを更新して再起動してみてください。ターミナルに表示されるエラーメッセージを確認し、何が問題だったのかを調べてください。
- マシンの電源を切ったりスリープにしたりすると、Bitburner とツールの間の接続が閉じられます。再度接続し直す必要があります。
- 外部プログラムやブラウザ拡張機能が接続を妨げる場合があります。たとえば、一部のウイルス対策ソフトや広告ブロック拡張機能は WebSocket 接続をブロックすることがあります。
- 一部のツールは「ミラーリング」と呼ばれる機能に対応しています。使用する前に、必ず説明をよく読んでください。この機能では双方向の同期が可能ですが、設定を誤ると _お使いのマシン上の_ スクリプトやその他のファイルが上書きされるおそれがあります。
- さらに助けが必要な場合は、[external-editors](https://discord.com/channels/415207508303544321/923428435618058311) チャンネルで質問してください。

## 仕組み

![remote-file-api-sequence-diagram.svg](../../../images/remote-file-api-sequence-diagram.svg)

## API 仕様

### 概要

すべての API は、JSON RPC 2.0 プロトコルに似たリクエスト/レスポンス形式を使用します。

リクエスト内の未知のパラメータは無視されます。

ページネーションには対応していません。

リクエスト:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "method": string,
  "params": any
}
```

成功時のレスポンス:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "result": any
}
```

エラー時のレスポンス:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "error": string
}
```

### API 一覧

#### pushFile

ファイルを作成または更新します。

リクエスト:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "method": "pushFile",
  "params": {
    "filename": string,
    "content": string,
    "server": string
  }
}
```

レスポンス:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "result": "OK"
}
```

#### getFile

ファイルとその内容を読み取ります。

リクエスト:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "method": "getFile",
  "params": {
    "filename": string,
    "server": string
  }
}
```

レスポンス:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "result": string
}
```

#### getFileMetadata

ファイルのメタデータを読み取ります。

リクエスト:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "method": "getFileMetadata",
  "params": {
    "filename": string,
    "server": string
  }
}
```

レスポンス:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "result": {
    "filename": string,
    "size": number,
    "atime": number,
    "btime": number,
    "mtime": number
  }
}
```

#### deleteFile

ファイルを削除します。

リクエスト:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "method": "deleteFile",
  "params": {
    "filename": string,
    "server": string
  }
}
```

レスポンス:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "result": "OK"
}
```

#### getFileNames

サーバー上のすべてのファイル名を一覧表示します。

リクエスト:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "method": "getFileNames",
  "params": {
    "server": string
  }
}
```

レスポンス:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "result": string[]
}
```

#### getAllFiles

サーバー上のすべてのファイルの内容を取得します。

リクエスト:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "method": "getAllFiles",
  "params": {
    "server": string
  }
}
```

レスポンス:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "result": {
    "filename": string,
    "content": string
  }[]
}
```

#### getAllFileMetadata

サーバー上のすべてのファイルの内容を取得します。

リクエスト:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "method": "getAllFileMetadata",
  "params": {
    "server": string
  }
}
```

レスポンス:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "result": {
    "filename": string,
    "size": number,
    "atime": number,
    "btime": number,
    "mtime": number
  }[]
}
```

#### calculateRam

スクリプトのゲーム内 RAM コストを計算します。

リクエスト:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "method": "calculateRam",
  "params": {
    "filename": string,
    "server": string
  }
}
```

レスポンス:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "result": number
}
```

#### getDefinitionFile

NS API の定義ファイルを取得します。

リクエスト:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "method": "getDefinitionFile"
}
```

レスポンス:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "result": string
}
```

#### getSaveFile

セーブデータを取得します。

リクエスト:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "method": "getSaveFile"
}
```

レスポンス:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "result": {
    "identifier": string,
    "binary": boolean,
    "save": string
  }
}
```

#### getAllServers

すべてのサーバーを取得します。

リクエスト:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "method": "getAllServers"
}
```

レスポンス:

```text
{
  "jsonrpc": "2.0",
  "id": number,
  "result": {
    "hostname": string,
    "hasAdminRights": boolean,
    "purchasedByPlayer": boolean
  }[]
}
```
