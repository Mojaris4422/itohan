// 上がり報告＋現場別やることリスト：データを受け取るスクリプト
// 伊藤班ツールデータベース（スプレッドシート）に「現場リスト」「やることリスト」「上がり報告」のシートを作って書き込む。
// シートは最初に使ったときに自動でできる。
//
// 置き方（ドリルのスクリプトとは別のプロジェクトにする。同じプロジェクトに入れると doPost がぶつかる）
//  1. https://script.google.com/ →「新しいプロジェクト」→ 名前を「上がり報告」にする
//  2. この中身を全部貼り付けて、下の SS_ID に伊藤班ツールデータベースのIDを入れる
//     （スプレッドシートのURLの /d/ と /edit のあいだの長い文字）
//  3.「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」、実行ユーザー「自分」、アクセス「全員」
//  4. 出てきたURL（…/exec）を agari/index.html の API_URL に入れる

const SS_ID = ""; // ← 伊藤班ツールデータベースのID

const SH = {
  site: { name: "現場リスト", head: ["現場", "使う（×で非表示）", "足した人", "足した日時"] },
  todo: { name: "やることリスト", head: ["ID", "現場", "内容", "急ぎ", "状態", "足した人", "足した日時", "済にした人", "済にした日時"] },
  rep:  { name: "上がり報告", head: ["送った日時", "日付", "名前", "現場", "上がり時刻", "状況", "終わったこと", "途中のこと", "ほかにやったこと", "足りないもの", "あれば何ができる", "ひとこと", "ID"] },
};
const KEEP_DONE_DAYS = 3;  // 済になってから何日まで画面に出すか
const REPORT_DAYS = 3;     // 何日前までの報告を画面に出すか

function ss_() { return SS_ID ? SpreadsheetApp.openById(SS_ID) : SpreadsheetApp.getActiveSpreadsheet(); }

function sheet_(k) {
  const ss = ss_();
  let sh = ss.getSheetByName(SH[k].name);
  if (!sh) {
    sh = ss.insertSheet(SH[k].name);
    sh.getRange(1, 1, 1, SH[k].head.length).setValues([SH[k].head]).setFontWeight("bold");
    sh.setFrozenRows(1);
  }
  return sh;
}

function rows_(sh) {
  const n = sh.getLastRow();
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, sh.getLastColumn()).getValues();
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

const t_ = v => (v instanceof Date) ? v.getTime() : (v ? new Date(v).getTime() : 0);
const s_ = (v, max) => String(v == null ? "" : v).trim().slice(0, max || 200);

// 画面に出すデータをまとめて返す
function data_() {
  const now = Date.now();
  const sites = rows_(sheet_("site")).filter(r => r[0] && String(r[1]).trim() !== "×").map(r => String(r[0]));
  const todos = rows_(sheet_("todo"))
    .filter(r => r[0] && (r[4] === "未" || (r[4] === "済" && now - t_(r[8]) < KEEP_DONE_DAYS * 864e5)))
    .map(r => ({ id: String(r[0]), site: String(r[1]), text: String(r[2]), urgent: r[3] === "急ぎ",
      done: r[4] === "済", by: String(r[5]), at: t_(r[6]), doneBy: String(r[7]), doneAt: t_(r[8]) }));
  const reports = rows_(sheet_("rep"))
    .filter(r => now - t_(r[0]) < REPORT_DAYS * 864e5)
    .map(r => ({ at: t_(r[0]), date: String(r[1]), name: String(r[2]), site: String(r[3]), up: String(r[4]),
      status: String(r[5]), done: String(r[6]), partial: String(r[7]), other: String(r[8]),
      need: String(r[9]), can: String(r[10]), note: String(r[11]) }))
    .reverse();
  return { ok: true, sites, todos, reports };
}

function findTodo_(sh, id) {
  const n = sh.getLastRow();
  if (n < 2) return 0;
  const ids = sh.getRange(2, 1, n - 1, 1).getValues();
  for (let i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]) === id) return i + 2;
  return 0;
}

function setState_(id, state, name) {
  const sh = sheet_("todo");
  const row = findTodo_(sh, id);
  if (!row) return;
  sh.getRange(row, 5, 1, 5).setValues([[state, sh.getRange(row, 6).getValue(), sh.getRange(row, 7).getValue(),
    state === "未" ? "" : name, state === "未" ? "" : new Date()]]);
}

// 1つの操作を書き込む
function apply_(op) {
  const name = s_(op.name, 30);
  switch (op.a) {
    case "site": {
      const site = s_(op.site, 40);
      if (!site) return;
      const sh = sheet_("site");
      const r = rows_(sh).findIndex(x => String(x[0]) === site);
      if (r >= 0) sh.getRange(r + 2, 2).setValue("");
      else sh.appendRow([site, "", name, new Date()]);
      return;
    }
    case "add": {
      const text = s_(op.text, 120), site = s_(op.site, 40), id = s_(op.id, 40);
      if (!text || !site || !id) return;
      const sh = sheet_("todo");
      if (findTodo_(sh, id)) return; // 2回届いても1件だけ
      sh.appendRow([id, site, text, op.urgent ? "急ぎ" : "", "未", name, new Date(), "", ""]);
      return;
    }
    case "done": return setState_(s_(op.id, 40), "済", name);
    case "undo": return setState_(s_(op.id, 40), "未", name);
    case "del":  return setState_(s_(op.id, 40), "消", name);
    case "edit": {
      const sh = sheet_("todo");
      const row = findTodo_(sh, s_(op.id, 40));
      const text = s_(op.text, 120);
      if (row && text) sh.getRange(row, 3).setValue(text);
      return;
    }
    case "urgent": {
      const sh = sheet_("todo");
      const row = findTodo_(sh, s_(op.id, 40));
      if (row) sh.getRange(row, 4).setValue(op.urgent ? "急ぎ" : "");
      return;
    }
    case "report": {
      const sh = sheet_("rep");
      const rid = s_(op.rid, 40);
      if (rid && rows_(sh).some(r => String(r[12]) === rid)) return; // 2回届いても1件だけ
      sh.appendRow([new Date(), s_(op.date, 20), name, s_(op.site, 40), s_(op.up, 10), s_(op.status, 30),
        s_(op.doneText, 1000), s_(op.partialText, 1000), s_(op.other, 300), s_(op.need, 300), s_(op.can, 300), s_(op.note, 300), rid]);
      (op.doneIds || []).forEach(id => setState_(s_(id, 40), "済", name));
      return;
    }
  }
}

// 操作をまとめて受け取る（{ops:[…]}）。最後に最新のデータを返す
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const b = JSON.parse(e.postData.contents);
    (b.ops || []).slice(0, 100).forEach(apply_);
    return out_(data_());
  } catch (err) {
    return out_({ ok: false, err: "server" });
  } finally {
    lock.releaseLock();
  }
}

// 読み込み（?a=load）
function doGet() {
  try { return out_(data_()); } catch (err) { return out_({ ok: false, err: "server" }); }
}
