# CLAUDE.md — itohan（伊藤班電工ツールポータル）で作業するときの決まり

このリポジトリは、電気工事の班（職長＝伊藤、呼び名「たかちゃん」）が現場で使うツールのポータル。
GitHub Pages で公開している：https://mojaris4422.github.io/itohan/

作業する人は2人いる。
- **くろたん**（claude.ai のチャット）：仕様を決める相手。出先のスマホからも直して上げる。現場の事情・班のことはくろたんが持っている
- **Claude Code**（家のPC）：作り込み・見た目の調整・Apps Script のデプロイ

**正本はいつも GitHub。** 作業を始める前に必ず最新を持ってくる（`git pull`）。終わったら上げる（`git push`）。両方で同じファイルを同時に直さない。

## 最初に読むもの

1. `TODO.md`：次にやること（申し送り）。上から順に。終わったら「済」に動かす
2. `README.md`：フォルダの中身、現場の情報と合言葉の考え方、現場ボードの作り、残材の品名の決まり

## 守ること

- **公開リポジトリ。実在の現場名・人の名前・合言葉の答えは書かない。** 入力欄の例も「〇〇現場」のようにぼかす（README「現場の情報と合言葉」）
- **鍵をかけるのは現場の情報が入るツールだけ**（今は `genba/`）。ドリル・早見表・圧着maniaDX・ポータルのトップは鍵なし
- **ブラウザの保存名はツールごとにかぶらないようにする**（README に一覧。新しいツールは `○○-v1` を足して README にも書く）
- **1ツール1フォルダ、1ページ1ファイル**（HTML・CSS・JS を1つの index.html に入れる）。共用の数字だけ `shared/` に置く
- **ツールを足したら** ポータルの `index.html` の `SECTIONS` に1行足す。早見表は `hayami/index.html` の `TABLES`
- **言葉づかい**：画面の文言は班の新人が読む前提で、やさしい日本語・短く。ボタンは大きく（スマホのタッチ、指で押しやすく）。コード中のコメントも日本語
- **何でも一旦出してアプデで直す** 方針。ただし動作確認してから上げる（スマホ幅で開いて、主な操作を一通り）

## 現場ボード（`genba/`）の Apps Script

- `genba/gas/Code.gs` は Google Apps Script のプロジェクト「伊藤班 現場ボード」で動いている。**リポジトリを直しただけでは反映されない**
- Code.gs は「受け取って溜めるだけ」にして、決まりごとはなるべく画面（`genba/index.html`）側に寄せる（README「Code.gs を直す回数を減らす作り」）
- 新しい項目は Code.gs を直さずに「その他」欄（JSON）に入れられないか先に考える
- Code.gs を直したら、デプロイは「デプロイを管理 → 鉛筆 → 新バージョン」。URL は変えない（`genba/index.html` の `API_URL` はそのまま）
- 家のPCには clasp（Google の Apps Script 用コマンド）が入っている。デプロイは下の手順で

### clasp でデプロイする手順（家のPC）

`genba/gas/` の中で打つ。つなぎ先は `.clasp.json`（プロジェクトのID）、公開の設定は `appsscript.json`。ログイン情報（`~/.clasprc.json`）は**リポジトリに絶対に入れない**。

1. `git pull` で最新にする
2. 本番の今の中身が、前に上げた Code.gs と同じか確かめる（`clasp push` は本番のコードを丸ごと上書きするので、ブラウザで直接直した分があると消える）。リポジトリの外の空フォルダで `clasp clone-script <scriptId>` して見比べる。`genba/gas/` の中で `clasp pull` はしない（Code.gs が上書きされる）
3. `clasp show-file-status` で、送るのが `Code.gs` と `appsscript.json` の2つだけか見る
4. たかちゃんに「デプロイしていい？」と聞いてから `clasp push`（ここではまだ公開中の版は変わらない）
5. `clasp update-deployment <デプロイID> -d "v2.2 〜"` で今のウェブアプリを新しい版にする。デプロイIDは `genba/index.html` の `API_URL` の `/s/` と `/exec` のあいだの文字
   - **`clasp create-deployment` を `-i` なしで使わない**（別のURLのウェブアプリができてしまう）
6. `clasp list-deployments` で、そのIDの版（@の番号）が1つ上がったか見る。`API_URL` を開いて `{"ok":false,"err":"pass"}` が返れば動いている。最後に現場ボードを開いて確かめる

元に戻すとき：`clasp update-deployment <デプロイID> -V <前の版の番号>`

### 出先からデプロイする（ボタン式）

`.github/workflows/deploy-gas.yml`。GitHub の Actions タブ →「現場ボード Code.gs デプロイ」→「Run workflow」を押したときだけ動く（自動では動かない）。中身は上の手順と同じで、本番の Code.gs がリポジトリのどの版とも違ったら止まる。ログイン情報は Secrets の `CLASPRC_JSON`（デプロイ専用のサブの Google アカウントのもの。メインの鍵は預けない）。

## コミット

- メッセージは日本語で、何を直したかが1行でわかるように（例：「現場ボード v2.1：〜」）
- README・このファイル・TODO.md も、決まりが変わったらいっしょに直す
