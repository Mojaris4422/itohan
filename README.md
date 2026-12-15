# オームってアンペアですか？ — 伊藤班電工ツールポータル

https://mojaris4422.github.io/itohan/

- `index.html`：ポータル（ツール一覧。ツールを足すときは中の SECTIONS に1行足す）
- `denko2/`：電工二種 基礎ドリル（旧 denko2-drill リポジトリから移動）
- `atchaku/`：圧着maniaDX（圧着端子・CE・リングスリーブ・T型コネクタのサイズ）
- `shared/crimp-data.js`：圧着端子・スリーブの数字（圧着maniaDX と早見表で共用）
- `agari/`：上がり報告＋現場別やることリスト（送り先は `agari/gas/Code.gs` を別プロジェクトのウェブアプリとして公開し、そのURLを `agari/index.html` の API_URL に入れる）
- `hayami/`：早見表（表を足すときは中の TABLES に1件足す。分類は CATS）

ブラウザの保存名はツールごとにかぶらないようにする（ドリルは `denko2-drill-v1`、圧着maniaDXは `atchaku-dx-v1`、早見表は `hayami-v1`、上がり報告は `agari-v1`）。
