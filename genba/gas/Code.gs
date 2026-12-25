// 現場ボード（現場別やることリスト＋上がり報告）：データを受け取るスクリプト
// 伊藤班ツールデータベース（スプレッドシート）に「合言葉」「現場リスト」「やることリスト」「上がり報告」「履歴」「現場メモ」「残材」「足りないもの」のシートを作って書き込む。
// シートは最初に使ったときに自動でできる。
//
// 置き方（ドリルのスクリプトとは別のプロジェクトにする。同じプロジェクトに入れると doPost がぶつかる）
//  1. https://script.google.com/ →「新しいプロジェクト」→ 名前を「伊藤班 現場ボード」にする
//  2. この中身を全部貼り付けて、下の SS_ID に伊藤班ツールデータベースのIDを入れる
//     （スプレッドシートのURLの /d/ と /edit のあいだの長い文字）
//  3.「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」、実行ユーザー「自分」、アクセス「全員」
//  4. 出てきたURL（…/exec）を genba/index.html の API_URL に入れる
//  5. 一度ページを開くと「合言葉」シートができるので、B2 に班の合言葉、B3 に職長の合言葉を入れる
//
// 合言葉はここ（スプレッドシート側）でだけ確かめる。ページとリポジトリには答えを書かない（README「現場の情報と合言葉」）。
// 班の合言葉が合わないと、現場の情報は何も返さない。職長の合言葉が合うときだけできること：
//   やることを済にする・消す・並べ替え、くり返し作業を入れる・階を直す、現場メモを消す・「職長だけ直せる」にする、
//   足りないものの状態を変える・消す、現場の設定（足す・名前を直す・終わらせる・その他欄＝階数や今日の分）

// ── v2（2026-12-16）：このファイルをなるべく直さなくて済む作り ──
//  ・優先度は文字で持つ（""／優先／最優先。昔の「急ぎ」は優先として扱う）。段の名前を増やしても画面側だけで済む
//  ・やること・現場・メモに「その他」欄（JSON）がある。画面が新しい項目を持ちたくなったら、ここに入れればいい
//  ・やることを直すのは「set」1本（文字・優先度・くり返し・階・並び・その他）
//  ・現場メモ（現場ごとのまとまったメモ）。編集は「みんな」か「職長」を選べる。消すのは職長だけ
//  ・「履歴」シート：足す・状態を変える・済・消す・優先度などのたびに1行ずつ足す（くり返し作業の階ごとの済もここに残る）
//  ・残材（2026-12-16）：「残材」シートに現場ごと・1品目1行。数はマモノ（ハンパはマモノに換算）、細かいものは「約」。班のみんなが足す・直す・消すができ、履歴に残る。
//    品名の整理はくろたん（Claude）がシートを直接直す（班が足した品目は「未整理」で入る）
//  ・返すデータに v:2 を付ける（v2 は 2026-12-16 にデプロイ済み。画面の古い Code.gs 向けの分岐と、v1 の操作「edit」「urgent」は消した）
//  ・上がり報告の日付・上がり時刻は ' を付けて文字のまま入れる（シートが日付・時刻に変えないように）。前に変わってしまった行は読むときに戻す
// ── v2.1（2026-12-17）──
//  ・現場の名前を直すと残材の現場名も直す（前は残材だけ取り残されていた）
//  ・くり返し作業の済は、画面が「今の回数（cnt）」と「次の階（next）」を一緒に送る。回数が合わなければもう済んだ分なので何もしない
//    （電波が切れて同じ操作が2回届いても、階が2つ進まない）。次の階を決めるのは画面（現場の階数を見て最上階の次は R）
//  ・残材の品名を画面から直すと「未整理」に戻す（くろたんが見直せるように）
//  ・消した（×にした）現場のやることは返さない
// ── v2.2（2026-12-18）：足りないもの ──
//  ・「足りないもの」シートに1品目1行でためる（日付・現場・品名・数量・何に使うか・入れた人・状態〈未発注／発注済／届いた〉）
//  ・入り口は2つ：やることを「材料待ち」にしたときの「何が足りない？」（やることIDでひもづく）と、上がり報告の「足りないもの」
//    （報告の文を1品目ずつに分けるのは画面。ここは受け取った needs を足すだけ）
//  ・足すのと品名・数量・何に使うかを直すのはみんな。状態を変える・消すのは職長だけ（くろたんはシートを直接直して発注済にする）
//  ・やることを済にしたら、ひもづいた足りないものは「届いた」にする。届いた方からやることは動かさない
//  ・品名は残材と同じ決まりでくろたんがそろえる（班が入れた品目は「未整理」、画面から品名を直しても「未整理」に戻る）
// ── v2.3（2026-12-25）：足りないものの「倉庫にある」──
//  ・状態に「倉庫にある」（倉庫には届いたが、まだ現場に持っていっていない）を足した。未発注 → 発注済 → 倉庫にある → 届いた
//  ・納品先などは「その他」に入れる（to：倉庫／現場、load：倉庫から積んだ印）。中身の決まりは画面側
//  ・使える状態の一覧 needSt も返す。画面はこれを見て「倉庫にある」が使えるかを決める

const SS_ID = "1D_pVLmi2_iCKIrYk2tyeXGV1O_XhsY8zanm6Usq3JTo"; // 伊藤班ツールデータベースのID（シートは非公開なので、IDだけでは中は見られない）

const VERSION = 2; // 返すデータの形の版（v2.1 も形は同じ）
const SH = {
  pass: { name: "合言葉", head: ["種類", "合言葉（ここだけに書く）"] },
  site: { name: "現場リスト", head: ["現場", "使う（×で非表示）", "足した人", "足した日時", "その他"] },
  todo: { name: "やることリスト", head: ["ID", "現場", "内容", "優先度", "状態", "並び", "くり返し", "階", "回数", "前回",
    "足した人", "足した日時", "状態を変えた人", "状態を変えた日時", "その他"] },
  log:  { name: "履歴", head: ["日時", "人", "現場", "内容", "したこと", "前", "後", "ID"] },
  memo: { name: "現場メモ", head: ["ID", "現場", "題", "本文", "編集", "並び", "状態", "足した人", "足した日時", "直した人", "直した日時", "その他"] },
  zan:  { name: "残材", head: ["ID", "現場", "品名", "数", "約", "単位", "状態", "並び", "直した人", "直した日時", "その他"] },
  rep:  { name: "上がり報告", head: ["送った日時", "日付", "名前", "現場", "上がり時刻", "状況", "終わったこと", "途中のこと",
    "ほかにやったこと", "足りないもの", "あれば何ができる", "残材", "ひとこと", "ID", "残材（展開）"] },
  need: { name: "足りないもの", head: ["ID", "日付", "現場", "品名", "数量", "何に使うか", "入れた人", "状態", "やることID",
    "状態を変えた人", "状態を変えた日時", "品名の整理", "その他"] },
};
// やることリストの列（1から数える）
const C = { id: 1, site: 2, text: 3, pri: 4, state: 5, order: 6, rep: 7, floor: 8, count: 9, last: 10, by: 11, at: 12, sBy: 13, sAt: 14, x: 15 };
// 現場メモの列（1から数える）
const M = { id: 1, site: 2, title: 3, body: 4, who: 5, order: 6, state: 7, by: 8, at: 9, eBy: 10, eAt: 11, x: 12 };
// 残材の列（1から数える）。数はマモノの数（ハンパはマモノに換算して入れる）。約は「約」か空。状態は「未整理」（班が足したまま）・空（整理済み）・「消」
const Z = { id: 1, site: 2, item: 3, qty: 4, approx: 5, unit: 6, state: 7, order: 8, by: 9, at: 10, x: 11 };
// 足りないものの列（1から数える）。状態は 未発注・発注済・倉庫にある・届いた・消。品名の整理は「未整理」（班が入れたまま）か空（くろたんがそろえた）
const N = { id: 1, at: 2, site: 3, item: 4, qty: 5, use: 6, by: 7, state: 8, todo: 9, sBy: 10, sAt: 11, raw: 12, x: 13 };
const NEED_STATES = ["未発注", "発注済", "倉庫にある", "届いた"];
const STATES = ["未","やりかけ", "材料待ち", "段取り待ち", "確認待ち"]; // みんなが付けられる状態（済・消は職長だけ）
const KEEP_DONE_DAYS = 3;  // 済になってから何日まで画面に出すか
const REPORT_DAYS = 3;     // 何日前までの報告を画面に出すか

function ss_() { return SS_ID ? SpreadsheetApp.openById(SS_ID) : SpreadsheetApp.getActiveSpreadsheet(); }

const sheets_ = {};
function sheet_(k) {
  if (sheets_[k]) return sheets_[k];
  const ss = ss_();
  let sh = ss.getSheetByName(SH[k].name);
  if (!sh) {
    sh = ss.insertSheet(SH[k].name);
    sh.getRange(1, 1, 1, SH[k].head.length).setValues([SH[k].head]).setFontWeight("bold");
    sh.setFrozenRows(1);
    if (k === "pass") sh.getRange(2, 1, 2, 2).setValues([["班の合言葉", ""], ["職長の合言葉", ""]]);
  } else if (k !== "pass") {
    // 前からあるシートは見出しだけ今の形にそろえる（足りない列を足す・「急ぎ」→「優先度」）。中身はそのまま
    const n = SH[k].head.length, cur = sh.getRange(1, 1, 1, n).getValues()[0];
    if (cur.some((v, i) => String(v) !== SH[k].head[i])) {
      if (sh.getMaxColumns() < n) sh.insertColumnsAfter(sh.getMaxColumns(), n - sh.getMaxColumns());
      sh.getRange(1, 1, 1, n).setValues([SH[k].head]).setFontWeight("bold");
    }
  }
  sheets_[k] = sh;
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

// 優先度：昔の「急ぎ」は「優先」として読む
const pri_ = v => { const x = String(v || "").trim(); return x === "急ぎ" ? "優先" : x.slice(0, 10); };
// その他（JSON）：壊れていたら空として扱う。足すときは上書きでなく混ぜる
const x_ = v => { try { const o = JSON.parse(String(v || "") || "{}"); return o && typeof o === "object" && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
function mergeX_(cur, add) {
  const o = x_(cur);
  if (add && typeof add === "object") Object.keys(add).slice(0, 30).forEach(k => {
    if (add[k] === null || add[k] === "") delete o[k]; else o[String(k).slice(0, 30)] = add[k];
  });
  const j = JSON.stringify(o);
  return j === "{}" ? "" : j.slice(0, 5000);
}
const t_ = v => (v instanceof Date) ? v.getTime() : (v ? new Date(v).getTime() : 0);
// 「12/16」「16:51」はシートが日付・時刻に変えてしまうので、先頭に ' を付けて文字のまま入れる。
// 前に日付・時刻になってしまった行は、読むときに「12/16」「16:51」に戻す
const txt_ = v => v ? "'" + v : "";
const tz_ = () => ss_().getSpreadsheetTimeZone() || "Asia/Tokyo";
const day_ = v => v instanceof Date ? Utilities.formatDate(v, tz_(), "M/d") : String(v);
const hm_ = v => v instanceof Date ? Utilities.formatDate(v, tz_(), "H:mm") : String(v);
const s_ = (v, max) => String(v == null ? "" : v).trim().slice(0, max || 200);

// 合言葉を確かめる。0：だめ／1：班／2：職長
function auth_(p, lp) {
  const v = sheet_("pass").getRange(2, 2, 2, 1).getValues();
  const team = s_(v[0][0], 100), leader = s_(v[1][0], 100);
  if (!team || s_(p, 100) !== team) return 0;
  return (leader && s_(lp, 100) === leader) ? 2 : 1;
}

// 画面に出すデータをまとめて返す
function data_(level) {
  const now = Date.now();
  const siteRows = rows_(sheet_("site")).filter(r => r[0] && String(r[1]).trim() !== "×");
  const sites = siteRows.map(r => String(r[0]));
  const siteX = {};
  siteRows.forEach(r => { const o = x_(r[4]); if (Object.keys(o).length) siteX[String(r[0])] = o; });
  const todos = rows_(sheet_("todo"))
    .filter(r => r[0] && r[C.state - 1] !== "消" && sites.indexOf(String(r[C.site - 1])) >= 0
      && (r[C.state - 1] !== "済" || now - t_(r[C.sAt - 1]) < KEEP_DONE_DAYS * 864e5))
    .map(r => ({ id: String(r[C.id - 1]), site: String(r[C.site - 1]), text: String(r[C.text - 1]),
      pri: pri_(r[C.pri - 1]), x: x_(r[C.x - 1]), state: String(r[C.state - 1] || "未"), order: Number(r[C.order - 1]) || 0,
      rep: String(r[C.rep - 1] || ""), floor: Number(r[C.floor - 1]) || 0, count: Number(r[C.count - 1]) || 0, last: t_(r[C.last - 1]),
      by: String(r[C.by - 1]), at: t_(r[C.at - 1]), sBy: String(r[C.sBy - 1]), sAt: t_(r[C.sAt - 1]) }));
  const reports = rows_(sheet_("rep"))
    .filter(r => now - t_(r[0]) < REPORT_DAYS * 864e5)
    .map(r => ({ at: t_(r[0]), date: day_(r[1]), name: String(r[2]), site: String(r[3]), up: hm_(r[4]),
      status: String(r[5]), done: String(r[6]), partial: String(r[7]), other: String(r[8]),
      need: String(r[9]), can: String(r[10]), zan: String(r[11]), note: String(r[12]), zanX: String(r[14] || "") }))
    .reverse();
  const memos = rows_(sheet_("memo"))
    .filter(r => r[0] && r[M.state - 1] !== "消" && sites.indexOf(String(r[M.site - 1])) >= 0)
    .map(r => ({ id: String(r[M.id - 1]), site: String(r[M.site - 1]), title: String(r[M.title - 1]), body: String(r[M.body - 1]),
      who: String(r[M.who - 1] || "みんな"), order: Number(r[M.order - 1]) || 0, by: String(r[M.by - 1]), at: t_(r[M.at - 1]),
      eBy: String(r[M.eBy - 1]), eAt: t_(r[M.eAt - 1]), x: x_(r[M.x - 1]) }));
  const zans = rows_(sheet_("zan"))
    .filter(r => r[0] && r[Z.state - 1] !== "消" && sites.indexOf(String(r[Z.site - 1])) >= 0)
    .map(r => ({ id: String(r[Z.id - 1]), site: String(r[Z.site - 1]), item: String(r[Z.item - 1]), qty: Number(r[Z.qty - 1]) || 0,
      approx: String(r[Z.approx - 1]) === "約", unit: String(r[Z.unit - 1] || ""), raw: String(r[Z.state - 1]) === "未整理",
      order: Number(r[Z.order - 1]) || 0, by: String(r[Z.by - 1]), at: t_(r[Z.at - 1]) }));
  // 足りないもの：届いたものは状態を変えてから KEEP_DONE_DAYS 日まで出す
  const needs = rows_(sheet_("need"))
    .filter(r => r[0] && r[N.state - 1] !== "消" && sites.indexOf(String(r[N.site - 1])) >= 0
      && (r[N.state - 1] !== "届いた" || now - t_(r[N.sAt - 1]) < KEEP_DONE_DAYS * 864e5))
    .map(r => ({ id: String(r[N.id - 1]), at: t_(r[N.at - 1]), site: String(r[N.site - 1]), item: String(r[N.item - 1]),
      qty: String(r[N.qty - 1]), use: String(r[N.use - 1]), by: String(r[N.by - 1]),
      state: NEED_STATES.indexOf(String(r[N.state - 1])) >= 0 ? String(r[N.state - 1]) : "未発注",
      todo: String(r[N.todo - 1] || ""), sBy: String(r[N.sBy - 1]), sAt: t_(r[N.sAt - 1]), raw: String(r[N.raw - 1]) === "未整理", x: x_(r[N.x - 1]) }));
  return { ok: true, v: VERSION, needSt: NEED_STATES, leader: level === 2, sites, siteX, todos, reports, memos, zans, needs };
}

// 足りないものを1品目足す（みんな）。2回届いても1件だけ
function needAdd_(o, name) {
  const id = s_(o.id, 40), site = s_(o.site, 40), item = s_(o.item, 60);
  if (!id || !site || !item) return;
  const sh = sheet_("need");
  if (findRow_(sh, id)) return;
  const row = [];
  row[N.id - 1] = id; row[N.at - 1] = new Date(); row[N.site - 1] = site; row[N.item - 1] = item; row[N.qty - 1] = txt_(s_(o.qty, 20));
  row[N.use - 1] = s_(o.use, 120); row[N.by - 1] = name; row[N.state - 1] = "未発注"; row[N.todo - 1] = s_(o.todo, 40);
  row[N.sBy - 1] = ""; row[N.sAt - 1] = ""; row[N.raw - 1] = "未整理"; row[N.x - 1] = mergeX_("", o.x);
  sh.appendRow(row);
  zlog_(name, site, item, "足りないものを足す", "", s_(o.qty, 20), id);
}
// やることを済にしたとき、ひもづいた足りないもの（届いた・消 以外）を「届いた」にする
function needArrived_(todoId, name) {
  const sh = sheet_("need"), n = sh.getLastRow();
  if (n < 2 || !todoId) return;
  const v = sh.getRange(2, 1, n - 1, SH.need.head.length).getValues();
  v.forEach((r, i) => {
    if (String(r[N.todo - 1]) !== todoId || r[N.state - 1] === "届いた" || r[N.state - 1] === "消") return;
    sh.getRange(i + 2, N.state, 1, 1).setValue("届いた");
    sh.getRange(i + 2, N.sBy, 1, 2).setValues([[name, new Date()]]);
    zlog_(name, r[N.site - 1], r[N.item - 1], "足りないものの状態", r[N.state - 1], "届いた（やることが済）", r[N.id - 1]);
  });
}

// 1列目のIDで行を探す（やること・現場メモ・残材で共通）
function findRow_(sh, id) {
  const n = sh.getLastRow();
  if (n < 2 || !id) return 0;
  const ids = sh.getRange(2, 1, n - 1, 1).getValues();
  for (let i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]) === id) return i + 2;
  return 0;
}
const zq_ = r => `${r[Z.approx - 1] === "約" ? "約" : ""}${Number(r[Z.qty - 1]) || 0}${r[Z.unit - 1] || ""}`;
function zlog_(name, site, item, what, from, to, id) {
  const sh = sheet_("log"), last = sh.getLastRow();
  // ＋−を続けて押したときは1行にまとめる（同じ人・同じ品目の「残材の数」が5分以内なら、その行の「後」と日時を直す）
  if (what === "残材の数" && last >= 2) {
    const r = sh.getRange(last, 1, 1, 8).getValues()[0];
    if (r[4] === what && String(r[7]) === String(id) && String(r[1]) === name && Date.now() - t_(r[0]) < 5 * 60e3) {
      sh.getRange(last, 1, 1, 8).setValues([[new Date(), r[1], r[2], r[3], r[4], r[5], String(to), r[7]]]);
      return;
    }
  }
  sh.appendRow([new Date(), name, String(site), String(item), what, String(from), String(to), String(id)]);
}

// 履歴に1行足す。r はやることリストの行（変える前）
function log_(name, r, what, from, to) {
  try {
    sheet_("log").appendRow([new Date(), name, String(r[C.site - 1]), String(r[C.text - 1]), what, String(from == null ? "" : from), String(to == null ? "" : to), String(r[C.id - 1])]);
  } catch (e) {}
}
const fl_ = f => (Number(f) >= 100 ? "R" : String(Number(f) || 1)) + "F";

// 状態を変える。済・消は職長だけ。くり返しの作業は済にすると回数・前回・階を進めて未に戻る
// opt.cnt：画面が見ていた回数。今の回数と違えば、もう済んだ分が2回届いたので何もしない
// opt.next：次の階（画面が現場の階数を見て決める。最上階の次は R＝100）。ないときは＋1
function setState_(id, state, name, level, opt) {
  opt = opt || {};
  const sh = sheet_("todo");
  const row = findRow_(sh, id);
  if (!row) return;
  if ((state === "済" || state === "消") && level < 2) return;
  if (state !== "済" && state !== "消" && STATES.indexOf(state) < 0) return;
  const r = sh.getRange(row, 1, 1, SH.todo.head.length).getValues()[0];
  if (r[C.state - 1] === "済" && level < 2) return; // 済を戻すのも職長だけ
  const before = String(r[C.state - 1] || "未");
  const isRep = state === "済" && r[C.rep - 1];
  if (isRep && opt.cnt !== undefined && opt.cnt !== null && Number(opt.cnt) !== (Number(r[C.count - 1]) || 0)) return;
  const nextF = isRep && r[C.rep - 1] === "階"
    ? Math.max((Number(r[C.floor - 1]) || 1) + 1, Math.min(100, Number(opt.next) || 0)) : 0;
  if (isRep) log_(name, r, "済（くり返し）", r[C.rep - 1] === "階" ? fl_(r[C.floor - 1]) : `${(Number(r[C.count - 1]) || 0) + 1}回目`, nextF ? `次は${fl_(nextF)}` : "");
  else if (before !== state) log_(name, r, state === "消" ? "消す" : state === "済" ? "済" : "状態", before, state);
  if (isRep) {
    r[C.count - 1] = (Number(r[C.count - 1]) || 0) + 1;
    r[C.last - 1] = new Date();
    if (nextF) r[C.floor - 1] = nextF;
    state = "未";
  }
  r[C.state - 1] = state; r[C.sBy - 1] = name; r[C.sAt - 1] = new Date();
  sh.getRange(row, 1, 1, r.length).setValues([r]);
  if (isRep || state === "済") needArrived_(String(r[C.id - 1]), name); // 済にしたら、ひもづいた足りないものは届いた
}

// 1つの操作を書き込む
function apply_(op, level) {
  const name = s_(op.name, 30);
  switch (op.a) {
    case "site": { // 現場を足す（職長だけ）
      if (level < 2) return;
      const site = s_(op.site, 40);
      if (!site) return;
      const sh = sheet_("site");
      const r = rows_(sh).findIndex(x => String(x[0]) === site);
      if (r >= 0) sh.getRange(r + 2, 2).setValue("");
      else sh.appendRow([site, "", name, new Date()]);
      return;
    }
    case "siteHide": { // 現場を終わらせる（職長だけ）。現場リストで × にするだけで、データは残る
      if (level < 2) return;
      const sh = sheet_("site");
      const r = rows_(sh).findIndex(x => String(x[0]) === s_(op.site, 40));
      if (r >= 0) sh.getRange(r + 2, 2).setValue("×");
      return;
    }
    case "siteRename": { // 現場の名前を直す（職長だけ）。やることリスト・上がり報告・現場メモ・残材の現場名も一緒に直す（履歴は前の名前のまま）
      if (level < 2) return;
      const from = s_(op.site, 40), to = s_(op.to, 40);
      if (!from || !to || from === to) return;
      const sh = sheet_("site"), list = rows_(sh);
      if (list.some(x => String(x[0]) === to)) return; // 同じ名前の現場があるときは直さない
      const r = list.findIndex(x => String(x[0]) === from);
      if (r < 0) return;
      sh.getRange(r + 2, 1).setValue(to);
      [["todo", C.site], ["rep", 4], ["memo", M.site], ["zan", Z.site], ["need", N.site]].forEach(([k, col]) => {
        const s2 = sheet_(k), n = s2.getLastRow();
        if (n < 2) return;
        const rg = s2.getRange(2, col, n - 1, 1), v = rg.getValues();
        let changed = false;
        v.forEach(x => { if (String(x[0]) === from) { x[0] = to; changed = true; } });
        if (changed) rg.setValues(v);
      });
      return;
    }
    case "add": {
      const text = s_(op.text, 120), site = s_(op.site, 40), id = s_(op.id, 40);
      if (!text || !site || !id) return;
      const sh = sheet_("todo");
      if (findRow_(sh, id)) return; // 2回届いても1件だけ
      const rep = op.rep === "階" || op.rep === "回" ? op.rep : "";
      if (rep && level < 2) return; // くり返し作業を入れるのは職長だけ
      const row = [];
      row[C.id - 1] = id; row[C.site - 1] = site; row[C.text - 1] = text; row[C.pri - 1] = pri_(op.pri);
      row[C.state - 1] = "未"; row[C.order - 1] = Number(op.order) || Date.now(); row[C.rep - 1] = rep;
      row[C.floor - 1] = rep === "階" ? (Number(op.floor) || 1) : ""; row[C.count - 1] = rep ? 0 : ""; row[C.last - 1] = "";
      row[C.by - 1] = name; row[C.at - 1] = new Date(); row[C.sBy - 1] = ""; row[C.sAt - 1] = ""; row[C.x - 1] = mergeX_("", op.x);
      sh.appendRow(row);
      log_(name, row, "足す", "", [row[C.pri - 1], rep && (rep === "階" ? `くり返し ${fl_(row[C.floor - 1])}から` : "くり返し")].filter(Boolean).join("・"));
      return;
    }
    case "state": return setState_(s_(op.id, 40), s_(op.state, 10), name, level, { cnt: op.cnt, next: op.next });
    case "set": { // やることを直す（v2）。文字・優先度・その他はみんな、くり返し・階は職長だけ。並びは職長か、優先度を変えるとき
      const sh = sheet_("todo");
      const row = findRow_(sh, s_(op.id, 40));
      if (!row) return;
      const r = sh.getRange(row, 1, 1, SH.todo.head.length).getValues()[0];
      const was = r.slice();
      if (op.text !== undefined && s_(op.text, 120)) r[C.text - 1] = s_(op.text, 120);
      if (op.pri !== undefined) r[C.pri - 1] = pri_(op.pri);
      if (String(was[C.text - 1]) !== String(r[C.text - 1])) log_(name, was, "直す", was[C.text - 1], r[C.text - 1]);
      if (pri_(was[C.pri - 1]) !== pri_(r[C.pri - 1])) log_(name, was, "優先度", pri_(was[C.pri - 1]) || "なし", pri_(r[C.pri - 1]) || "なし");
      if (op.order !== undefined && (level === 2 || op.pri !== undefined)) r[C.order - 1] = Number(op.order) || 0;
      if (level === 2 && op.rep !== undefined) {
        const rep = op.rep === "階" || op.rep === "回" ? op.rep : "";
        r[C.rep - 1] = rep;
        if (rep && r[C.count - 1] === "") r[C.count - 1] = 0;
        if (rep !== "階") r[C.floor - 1] = "";
      }
      if (level === 2 && op.floor !== undefined && r[C.rep - 1] === "階") r[C.floor - 1] = Number(op.floor) || 1;
      if (String(was[C.rep - 1]) !== String(r[C.rep - 1]) || String(was[C.floor - 1]) !== String(r[C.floor - 1]))
        log_(name, was, "くり返し", (was[C.rep - 1] || "なし") + (was[C.rep - 1] === "階" ? " " + fl_(was[C.floor - 1]) : ""), (r[C.rep - 1] || "なし") + (r[C.rep - 1] === "階" ? " " + fl_(r[C.floor - 1]) : ""));
      if (op.x !== undefined) r[C.x - 1] = mergeX_(r[C.x - 1], op.x);
      sh.getRange(row, 1, 1, r.length).setValues([r]);
      return;
    }
    case "siteSet": { // 現場ごとの設定（その他欄・職長だけ）。階の情報などをあとから持たせる用
      if (level < 2) return;
      const sh = sheet_("site");
      const r = rows_(sh).findIndex(x => String(x[0]) === s_(op.site, 40));
      if (r >= 0) sh.getRange(r + 2, 5).setValue(mergeX_(sh.getRange(r + 2, 5).getValue(), op.x));
      return;
    }
    case "memoAdd": { // 現場メモを足す。「職長だけ直せる」にするのは職長だけ
      const id = s_(op.id, 40), site = s_(op.site, 40), title = s_(op.title, 60);
      if (!id || !site || !title) return;
      const sh = sheet_("memo");
      if (findRow_(sh, id)) return;
      const row = [];
      row[M.id - 1] = id; row[M.site - 1] = site; row[M.title - 1] = title; row[M.body - 1] = s_(op.body, 8000);
      row[M.who - 1] = op.who === "職長" && level === 2 ? "職長" : "みんな"; row[M.order - 1] = Number(op.order) || Date.now();
      row[M.state - 1] = ""; row[M.by - 1] = name; row[M.at - 1] = new Date(); row[M.eBy - 1] = ""; row[M.eAt - 1] = "";
      row[M.x - 1] = mergeX_("", op.x);
      sh.appendRow(row);
      return;
    }
    case "memoSet": { // 現場メモを直す。「職長」のメモは職長だけ。編集できる人を変えるのも職長だけ
      const sh = sheet_("memo");
      const row = findRow_(sh, s_(op.id, 40));
      if (!row) return;
      const r = sh.getRange(row, 1, 1, SH.memo.head.length).getValues()[0];
      if (r[M.who - 1] === "職長" && level < 2) return;
      if (op.title !== undefined && s_(op.title, 60)) r[M.title - 1] = s_(op.title, 60);
      if (op.body !== undefined) r[M.body - 1] = s_(op.body, 8000);
      if (op.who !== undefined && level === 2) r[M.who - 1] = op.who === "職長" ? "職長" : "みんな";
      if (op.order !== undefined && level === 2) r[M.order - 1] = Number(op.order) || 0;
      if (op.x !== undefined) r[M.x - 1] = mergeX_(r[M.x - 1], op.x);
      r[M.eBy - 1] = name; r[M.eAt - 1] = new Date();
      sh.getRange(row, 1, 1, r.length).setValues([r]);
      return;
    }
    case "memoDel": { // 現場メモを消す（職長だけ）。シートには「消」で残る
      if (level < 2) return;
      const sh = sheet_("memo");
      const row = findRow_(sh, s_(op.id, 40));
      if (row) sh.getRange(row, M.state, 1, 1).setValue("消");
      return;
    }
    case "zanAdd": { // 残材の品目を足す（みんな）。整理はくろたんがシートで直す（状態「未整理」→空）
      const id = s_(op.id, 40), site = s_(op.site, 40), item = s_(op.item, 60);
      if (!id || !site || !item) return;
      const sh = sheet_("zan");
      if (findRow_(sh, id)) return;
      const row = [];
      row[Z.id - 1] = id; row[Z.site - 1] = site; row[Z.item - 1] = item; row[Z.qty - 1] = Math.max(0, Number(op.qty) || 0);
      row[Z.approx - 1] = op.approx ? "約" : ""; row[Z.unit - 1] = s_(op.unit, 10); row[Z.state - 1] = "未整理";
      row[Z.order - 1] = Number(op.order) || Date.now(); row[Z.by - 1] = name; row[Z.at - 1] = new Date(); row[Z.x - 1] = mergeX_("", op.x);
      sh.appendRow(row);
      zlog_(name, site, item, "残材を足す", "", zq_(row), id);
      return;
    }
    case "zanSet": { // 残材の数・約・品名・単位を直す（みんな）。数は直したあとの値で送る（2回届いても同じになる）。品名を直すと「未整理」に戻る
      const sh = sheet_("zan");
      const row = findRow_(sh, s_(op.id, 40));
      if (!row) return;
      const r = sh.getRange(row, 1, 1, SH.zan.head.length).getValues()[0];
      if (r[Z.state - 1] === "消") return;
      const before = zq_(r), beforeItem = String(r[Z.item - 1]);
      if (op.qty !== undefined) r[Z.qty - 1] = Math.max(0, Number(op.qty) || 0);
      if (op.approx !== undefined) r[Z.approx - 1] = op.approx ? "約" : "";
      if (op.unit !== undefined) r[Z.unit - 1] = s_(op.unit, 10);
      if (op.item !== undefined && s_(op.item, 60) && s_(op.item, 60) !== beforeItem) {
        r[Z.item - 1] = s_(op.item, 60);
        r[Z.state - 1] = "未整理"; // 画面から品名を直したら、くろたんがもう一度見る
      }
      if (op.x !== undefined) r[Z.x - 1] = mergeX_(r[Z.x - 1], op.x);
      r[Z.by - 1] = name; r[Z.at - 1] = new Date();
      sh.getRange(row, 1, 1, r.length).setValues([r]);
      if (beforeItem !== String(r[Z.item - 1])) zlog_(name, r[Z.site - 1], r[Z.item - 1], "残材の品名", beforeItem, r[Z.item - 1], r[Z.id - 1]);
      if (before !== zq_(r)) zlog_(name, r[Z.site - 1], r[Z.item - 1], "残材の数", before, zq_(r), r[Z.id - 1]);
      return;
    }
    case "zanDel": { // 残材の品目を消す（みんな）。シートには「消」で残る
      const sh = sheet_("zan");
      const row = findRow_(sh, s_(op.id, 40));
      if (!row) return;
      const r = sh.getRange(row, 1, 1, SH.zan.head.length).getValues()[0];
      if (r[Z.state - 1] === "消") return;
      sh.getRange(row, Z.state).setValue("消");
      sh.getRange(row, Z.by, 1, 2).setValues([[name, new Date()]]);
      zlog_(name, r[Z.site - 1], r[Z.item - 1], "残材を消す", zq_(r), "", r[Z.id - 1]);
      return;
    }
    case "needAdd": return needAdd_(op, name); // 足りないものを足す（みんな）。材料待ちから入れるときは todo にやることID
    case "needSet": { // 足りないものを直す。品名・数量・何に使うかはみんな（品名を直すと未整理に戻る）。状態（消も）は職長だけ
      const sh = sheet_("need");
      const row = findRow_(sh, s_(op.id, 40));
      if (!row) return;
      const r = sh.getRange(row, 1, 1, SH.need.head.length).getValues()[0];
      if (r[N.state - 1] === "消") return;
      const was = r.slice();
      if (op.item !== undefined && s_(op.item, 60) && s_(op.item, 60) !== String(r[N.item - 1])) {
        r[N.item - 1] = s_(op.item, 60); r[N.raw - 1] = "未整理";
      }
      r[N.qty - 1] = txt_(op.qty !== undefined ? s_(op.qty, 20) : s_(r[N.qty - 1], 20)); // 書き戻すときも文字のまま（2/3 などが日付にならないように）
      if (op.use !== undefined) r[N.use - 1] = s_(op.use, 120);
      const ns = s_(op.state, 10);
      if (level === 2 && (NEED_STATES.indexOf(ns) >= 0 || ns === "消") && ns !== String(r[N.state - 1])) {
        r[N.state - 1] = ns; r[N.sBy - 1] = name; r[N.sAt - 1] = new Date();
        zlog_(name, r[N.site - 1], r[N.item - 1], ns === "消" ? "足りないものを消す" : "足りないものの状態", was[N.state - 1], ns === "消" ? "" : ns, r[N.id - 1]);
      }
      if (op.x !== undefined) r[N.x - 1] = mergeX_(r[N.x - 1], op.x);
      sh.getRange(row, 1, 1, r.length).setValues([r]);
      if (String(was[N.item - 1]) !== String(r[N.item - 1])) zlog_(name, r[N.site - 1], r[N.item - 1], "足りないものの品名", was[N.item - 1], r[N.item - 1], r[N.id - 1]);
      return;
    }
    case "order": { // 並べ替え（職長だけ）。ids の順に 並び を振り直す
      if (level < 2) return;
      const sh = sheet_("todo");
      (op.ids || []).slice(0, 500).forEach((id, i) => {
        const row = findRow_(sh, s_(id, 40));
        if (row) sh.getRange(row, C.order).setValue(i + 1);
      });
      return;
    }
    case "report": {
      const sh = sheet_("rep");
      const rid = s_(op.rid, 40);
      if (rid && rows_(sh).some(r => String(r[13]) === rid)) return; // 2回届いても1件だけ
      sh.appendRow([new Date(), txt_(s_(op.date, 20)), name, s_(op.site, 40), txt_(s_(op.up, 10)), s_(op.status, 30),
        s_(op.doneText, 1000), s_(op.partialText, 1000), s_(op.other, 300), s_(op.need, 300), s_(op.can, 300),
        s_(op.zan, 1000), s_(op.note, 300), rid, s_(op.zanX, 2000)]);
      (op.doneIds || []).forEach(id => setState_(s_(id, 40), "確認待ち", name, level));
      (op.partialIds || []).forEach(id => setState_(s_(id, 40), "やりかけ", name, level));
      // 「足りないもの」の欄を画面が1品目ずつに分けたもの（v2.2）
      (op.needs || []).slice(0, 20).forEach(o => needAdd_(Object.assign({}, o, { site: op.site }), name));
      return;
    }
  }
}

// 操作をまとめて受け取る（{p, lp, ops:[…]}）。最後に最新のデータを返す
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const b = JSON.parse(e.postData.contents);
    const level = auth_(b.p, b.lp);
    if (!level) return out_({ ok: false, err: "pass" });
    (b.ops || []).slice(0, 100).forEach(op => apply_(op, level));
    return out_(data_(level));
  } catch (err) {
    return out_({ ok: false, err: "server" });
  } finally {
    lock.releaseLock();
  }
}

// 読み込み（?p=合言葉&lp=職長の合言葉）
function doGet(e) {
  try {
    const q = (e && e.parameter) || {};
    const level = auth_(q.p, q.lp);
    if (!level) return out_({ ok: false, err: "pass" });
    return out_(data_(level));
  } catch (err) {
    return out_({ ok: false, err: "server" });
  }
}
