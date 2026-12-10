# オートコンプリート

BitBurner のターミナルにはタブ補完があり、コマンドを入力した後に Tab キーを押すと、引数の候補が表示されます。スクリプトに合わせてこの動作をカスタマイズできます。

これは、メイン関数の _外側_、スクリプトのベーススコープに置かれた「autocomplete」という名前のエクスポート関数に依存しています。

この関数は配列を返す必要があり、その配列の中身がオートコンプリートの候補になります。

完全なスクリプトとしての基本的な例は次のとおりです。

```js
/**
 * @param {AutocompleteData} data - context about the game, useful when autocompleting
 * @param {string[]} args - current arguments, not including "run script.js"
 * @returns {string[]} - the array of possible autocomplete options
 */
export function autocomplete(data, args) {
  return ["argument0", "argument1", "argument2"];
}

/** @param {NS} ns */
export function main(ns) {
  const args = ns.args;
  ns.tprint(args[0], args[1], args[2]);
}
```

このスクリプトを `run script.js` や `./script.js` のようにターミナルから実行し、Tab キーを押すと、オートコンプリートの候補として "argument0"、"argument1"、"argument2" が表示されます。

## AutocompleteData

この機能をより便利にするため、autocomplete 関数には [AutocompleteData](../../../../../markdown/bitburner.autocompletedata.md) オブジェクトが渡されます。このオブジェクトには、サーバー名やファイル名など、スクリプトの引数としてよく使われる情報が含まれています。

AutocompleteData は次のプロパティを持つオブジェクトです。

```js
  {
    // The command being run, as seen on the terminal.
    command:
    // The ns.enums object with various in-game strings.
    enums:
    // The name of the script file containing the autocomplete function.
    filename:
    // The name of the host server the script would be running on.
    hostname:
    // List of all processes running on the current server.
    processes:
    // List of all servers in the game. Some servers are hidden until you satisfy their requirements. This array does not
    // contain those servers if you do not satisfy their requirements.
    servers:
    // List of all text files on the current server.
    txts:
    // List of all scripts on the current server.
    scripts:
    // A function similar to ns.flags(). Calling this function adds all the flags as autocomplete arguments.
    flags:
  }
```

より実践的な例として、AutocompleteData オブジェクトの情報を使って値を返す方法を示します。

```js
/**
 * @param {AutocompleteData} data - context about the game, useful when autocompleting
 * @param {string[]} args - current arguments, not including "run script.js"
 * @returns {string[]} - the array of possible autocomplete options
 */
export function autocomplete(data, args) {
  const scripts = data.scripts;
  const servers = data.servers;

  const gymTypesObject = data.enums.GymType; // The data.enums holds the enum information as objects.
  const gymTypes = Object.values(gymTypesObject); // We are only interested in the string values from the enums object.

  // Offer a list of all servers, all scripts on the current server, and gym jobs ("str", "agi" etc) as autocomplete options.
  return [...scripts, ...servers, ...gymTypes];
}
```

## args

args 配列も第2引数として autocomplete 関数に渡されます。通常のスクリプトで `main` に渡される ns.args と同様に、この配列にはターミナルに現在入力されている引数が含まれます。

これを使うと、すでに入力された引数をオートコンプリートの候補から取り除けます。

たとえば次のようになります。

```js
/**
 * @param {AutocompleteData} data - context about the game, useful when autocompleting
 * @param {string[]} args - current arguments, not including "run script.js"
 * @returns {string[]} - the array of possible autocomplete options
 */
export function autocomplete(data, args) {
  const servers = data.servers;
  const serversWithArgsRemoved = servers.filter((server) => !args.includes(server));

  return serversWithArgsRemoved;
}
```

この例では、`run script.js` と入力して Tab キーを押すと、最初はすべてのサーバーが候補として表示されます。その後、引数に "n00dles" を追加して再び Tab キーを押すと、以降のオートコンプリートの呼び出しでは "n00dles" は候補に表示されなくなります。

## data.flags

これは `ns.flags()` とほぼ同じように動作する関数です。唯一の違いは、未知のオプションを許容する点です。例えば次のとおりです。

```js
export function autocomplete(data, args) {
  const parsedFlags = data.flags([["foo", true]]);
  return [];
}

/** @param {NS} ns */
export async function main(ns) {
  const parsedFlags = ns.flags([["foo", true]]);
}
```

ターミナルに `run a.js --f` と入力して Tab キーを押すと、`autocomplete` 内の `parsedFlags` は `{_: ["--f"], foo: true}` になります。

- `f` はスキーマで定義されていないため、`_` に追加されます。
- コマンドで `foo` が指定されていないため、`foo` にはデフォルト値が設定されます。

ターミナルに `run a.js --f` と入力して Enter キーを押すと、エラーが発生します。

```text
ArgError: unknown or unexpected option: --f
```

これは `f` がスキーマで定義されておらず、`ns.flags` が未知のオプションを許可しないためです。

# 注意事項

- ファイル内の autocomplete 関数は、ターミナルで `run file.js` または `./file.js` を入力した後に Tab キーを押すたびに呼び出されます。
- autocomplete 関数は `main` とは別物で、`ns` コンテキストをパラメータとして受け取りません。そのため、autocomplete 関数の中では `ns` のゲームコマンドは一切動作しません。
- 複数の要素を持つ配列を返すと、複数の候補が表示されます。要素が1つだけの配列を返すと、その要素がターミナルに自動入力されます。これは、たとえば "--tail" の実行引数などで便利です。
