// 電工二種 基礎ドリル：記録の控えを受け取るスクリプト
// 伊藤班ツールデータベース（スプレッドシート）の「拡張機能」→「Apps Script」に貼り付けて、ウェブアプリとして公開する。
// シートは最初の記録が届いたときに自動でできる。
// 1人1行。名前で行を探し、番号（の暗号）が合うときだけ書き換え・読み出しをする。

const SHEET = "電工二種ドリル"; // 伊藤班ツールデータベースの中の、このドリル用のシート
const HEAD = ["名前", "最終更新", "資格", "ランク", "ランク点", "習熟度(%)", "身についた問題",
  "今日(問)", "今日(正解)", "累計(問)", "累計(正解)", "正答率(%)", "やった日数", "連続日数",
  "番号の暗号", "記録データ1", "記録データ2", "記録データ3", "記録データ4", "記録データ5"];
const KEYCOL = 15;   // 番号の暗号の列（1から数える）
const DATACOL = 16;  // 記録データ1の列
const CHUNK = 45000; // 1つのセルに入れる文字数（セルの上限は5万字）

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight("bold");
    sh.setFrozenRows(1);
    sh.hideColumns(KEYCOL, HEAD.length - KEYCOL + 1);
  }
  return sh;
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function findRow_(sh, name) {
  const n = sh.getLastRow();
  if (n < 2) return 0;
  const names = sh.getRange(2, 1, n - 1, 1).getValues();
  for (let i = 0; i < names.length; i++) if (String(names[i][0]) === name) return i + 2;
  return 0;
}

// 記録を送る（ドリルから問題を解くたびに呼ばれる）
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const b = JSON.parse(e.postData.contents);
    const name = String(b.name || "").trim();
    const key = String(b.key || "");
    if (!name || key.length < 32 || !b.rec) return out_({ ok: false, err: "bad" });
    const sh = sheet_();
    let row = findRow_(sh, name);
    if (row && String(sh.getRange(row, KEYCOL).getValue()) !== key) return out_({ ok: false, err: "key" });
    if (!row) row = sh.getLastRow() + 1;
    const s = b.sum || {};
    const data = JSON.stringify(b.rec);
    const parts = [];
    for (let i = 0; i < 5; i++) parts.push(data.slice(i * CHUNK, (i + 1) * CHUNK));
    if (data.length > CHUNK * 5) return out_({ ok: false, err: "big" });
    sh.getRange(row, 1, 1, HEAD.length).setValues([[
      name, new Date(), s.lic || "", s.rank || "", s.score || 0, s.pct || 0, s.mastered || 0,
      s.todayN || 0, s.todayO || 0, s.totN || 0, s.totO || 0, s.rate || 0, s.days || 0, s.streak || 0,
      key, ...parts
    ]]);
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, err: "server" });
  } finally {
    lock.releaseLock();
  }
}

// 記録を戻す（名前と番号を入れて「控えから戻す」を押したとき）
function doGet(e) {
  const p = (e && e.parameter) || {};
  const name = String(p.name || "").trim();
  const key = String(p.key || "");
  if (!name || !key) return out_({ ok: true, ping: true });
  const sh = sheet_();
  const row = findRow_(sh, name);
  if (!row) return out_({ ok: false, err: "none" });
  const v = sh.getRange(row, 1, 1, HEAD.length).getValues()[0];
  if (String(v[KEYCOL - 1]) !== key) return out_({ ok: false, err: "key" });
  const data = v.slice(DATACOL - 1).join("");
  return out_({ ok: true, rec: JSON.parse(data) });
}

