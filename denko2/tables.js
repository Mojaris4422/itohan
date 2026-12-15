/* 電工二種 基礎ドリル：暗記表と図記号（ver 1.1〜）
   表は TABLES に入っている。行の番号は 0 から。QREF は「問題ID → 表/部/行」。
   セルの先頭が "@" なら図記号（SYM の名前:傍記）。○と×は色がつく。 */
{
const SVG=(w,inner)=>`<svg class="sym" viewBox="0 0 ${w} 40" width="${w*1.1}" height="44" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6">${inner}</svg>`;
const W=(s,b)=>Math.max(40,b+(s?s.length*7:0));
const TX=(x,y,t,s=11,a="start")=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="${a}" fill="currentColor" stroke="none" font-weight="700">${t}</text>`;
const SYM={
  sw:s=>SVG(W(s,30),`<circle cx="16" cy="20" r="6" fill="currentColor"/>`+(s?TX(25,30,s):"")),
  outW:s=>SVG(W(s,32),`<circle cx="16" cy="24" r="8"/><path d="M8 24A8 8 0 0 0 24 24Z" fill="currentColor"/><line x1="13" y1="24" x2="13" y2="18.5"/><line x1="19" y1="24" x2="19" y2="18.5"/>`+(s?TX(27,38,s,10):"")),
  outC:s=>SVG(W(s,32),`<circle cx="16" cy="20" r="8"/><line x1="13" y1="15" x2="13" y2="25"/><line x1="19" y1="15" x2="19" y2="25"/>`+(s?TX(27,36,s,10):"")),
  lamp:s=>SVG(W(s,33),`<circle cx="16" cy="20" r="9"/>`+(s?TX(28,34,s,10):"")),
  pend:()=>SVG(40,`<circle cx="16" cy="20" r="9"/><line x1="7" y1="20" x2="25" y2="20"/>`),
  hsR:()=>SVG(40,`<circle cx="18" cy="20" r="11"/>`+TX(18,24,"( )",11,"middle")),
  hsS:()=>SVG(40,`<rect x="7" y="9" width="22" height="22"/>`+TX(18,24,"( )",11,"middle")),
  mot:s=>SVG(40,`<circle cx="18" cy="20" r="11"/>`+TX(18,24.5,s,12,"middle")),
  box:s=>SVG(48,`<rect x="6" y="9" width="30" height="22"/>`+TX(21,24.5,s,12,"middle")),
  pnl:()=>SVG(56,`<rect x="6" y="10" width="40" height="20"/><path d="M6 30L46 10V30Z" fill="currentColor"/>`),
  earth:()=>SVG(40,`<line x1="18" y1="5" x2="18" y2="20"/><line x1="8" y1="20" x2="28" y2="20"/><line x1="11.5" y1="25.5" x2="24.5" y2="25.5"/><line x1="15" y1="31" x2="21" y2="31"/>`),
  line:s=>SVG(64,`<line x1="4" y1="20" x2="60" y2="20" stroke-width="2.2"${s?` stroke-dasharray="${s}"`:""}/>`),
  pse:s=>SVG(56,(s==="d"?`<path d="M28 3L52 20L28 37L4 20Z"/>`:`<circle cx="28" cy="20" r="16"/>`)+TX(28,24,"PSE",10,"middle")),
  face:s=>SVG(48,`<rect x="6" y="2" width="36" height="36" rx="5"/><rect x="15" y="9" width="3" height="16" fill="currentColor" stroke="none"/><rect x="30" y="10" width="3" height="12" fill="currentColor" stroke="none"/>`+(s==="E"?`<path d="M20.5 33V30a3.5 3.5 0 0 1 7 0v3" stroke-width="2"/>`:""))
};

const TABLES=[
{id:"wire",no:1,g:"A",title:"電線の太さと許容電流",lead:"単線は直径（mm）、より線は断面積（mm²＝sq）で呼ぶ。許容電流は試験で使う値（IV、周囲温度30℃以下、1本だけで施設したとき）。",parts:[
 {head:["単線（直径）","相当するより線","許容電流（単線）","許容電流（より線）"],rows:[["1.6mm","2mm²（2sq）","27A","27A"],["2.0mm","3.5mm²（3.5sq）","35A","37A"],["2.6mm","5.5mm²（5.5sq）","48A","49A"]]},
 {cap:"管に入れたときの電流減少係数",head:["同じ管に入れる本数","減少係数"],rows:[["3本以下","0.70"],["4本","0.63"],["5〜6本","0.56"],["7〜15本","0.49"]]},
 {cap:"太さの求め方",head:["もの","求め方"],rows:[["断面積","半径×半径×3.14"],["1.6mmの例","半径0.8mm → 0.8×0.8×3.14≒2.0mm²"]]}],
 note:"管に入れたときの許容電流＝表の許容電流×減少係数。試験では小数点以下を7捨8入する。"},
{id:"cable",no:2,g:"A",title:"電線・ケーブルの記号",lead:"記号は「絶縁体の材料・シースの材料・形」の順に読む。最高許容温度が高いほど、たくさん流せる。",parts:[
 {head:["記号","正式な名前","現場での呼び方","最高許容温度"],rows:[["IV","600Vビニル絶縁電線","IV（アイブイ）","60℃"],["HIV","600V二種ビニル絶縁電線","HIV","75℃"],["VVF","600Vビニル絶縁ビニルシースケーブル平形","Fケーブル、VAケーブル","60℃"],["VVR","600Vビニル絶縁ビニルシースケーブル丸形","SV","60℃"],["CV","600V架橋ポリエチレン絶縁ビニルシースケーブル","CV","90℃"],["EM-EEF","600V耐燃性ポリエチレン絶縁耐燃性ポリエチレンシースケーブル平形","エコケーブル","75℃"],["EM-IE","600V耐燃性ポリエチレン絶縁電線","エコ電線","75℃"],["VCTF","ビニルキャブタイヤ丸形コード","キャブタイヤ","60℃"],["OW","屋外用ビニル絶縁電線","OW","60℃"],["DV","引込用ビニル絶縁電線","DV","60℃"]]},
 {cap:"記号の文字の意味",head:["文字","意味"],rows:[["V","ビニル"],["E","ポリエチレン"],["C","架橋ポリエチレン"],["F","平形（フラット）"],["R","丸形（ラウンド）"],["EM","エコマテリアル（燃えても有害なガスが出にくい）"]]}],
 note:"IVはシースがないので、管に入れて使う。EM-EEFの頭のEはエコマテリアル、次のEはポリエチレンで、同じEでも意味が違う。"},
{id:"branch",no:3,g:"A",title:"分岐回路：ブレーカー×電線×コンセント",lead:"分岐回路の過電流遮断器（ブレーカー）の大きさで、使う電線の太さと、つないでよいコンセントが決まる。",parts:[
 {head:["分岐回路（過電流遮断器）","電線の太さ（以上）","つなげるコンセント"],rows:[["15A","1.6mm","15A以下"],["20A（配線用遮断器）","1.6mm","15A・20A"],["20A（ヒューズ）","2.0mm","20A"],["30A","2.6mm（5.5mm²）","20A・30A"],["40A","8mm²","30A・40A"],["50A","14mm²","40A・50A"]]}],
 note:"同じ20Aでも、ヒューズのときだけ電線が2.0mmになる。30A以上の回路に15Aのコンセントはつなげない。"},
{id:"breaker",no:4,g:"A",title:"ブレーカーの読み方と選び方",lead:"P（ポール）は極で、電線をつなぐ端子の数。E（エレメント）は素子で、過電流を見つけて切る部品の数。中性線には素子が要らない。",parts:[
 {cap:"表示の読み方",head:["表示","意味"],rows:[["P（ポール）","極。電線をつなぐ端子の数"],["E（エレメント）","素子。過電流を見つけて切る部品の数"],["MCCB","配線用遮断器（過電流を切る）"],["ELB（ELCB）","漏電遮断器（漏電も切る）"],["AT（アンペアトリップ）","落ちる電流の大きさ（定格電流）。トリップは落ちること。これを超える電流が続くと落ちる。少し超えたくらいなら時間をおいて、短絡のように大きければすぐ"],["AF（アンペアフレーム）","器が受けられる電流の大きさ。フレームは器のこと。選べるATの上限で、ATはいつもAF以下。AFが変わると外形の大きさの規格も変わる"]]},
 {cap:"回路ごとの極と素子",head:["回路","極と素子","理由","よく考えるオプション"],rows:[["単相100V（分岐）","2P1E","1本が中性線なので素子は電圧線側だけ。Nの極に中性線","―"],["単相200V（分岐）","2P2E","2本とも電圧線","―"],["単相3線式（主幹）","3P2E","真ん中の中性線には素子が要らない","中性線欠相保護付"],["三相3線式（動力）","3P3E","3本それぞれに電流が流れる","モーター保護兼用"]]},
 {cap:"端子ねじの目安",head:["器の大きさ","端子ねじ"],rows:[["分岐用の小形ブレーカー","M4"],["50AFまで","M5"],["60AF","M5〜M6"],["100AF","M8"],["225AFクラス","M10"],["400AFクラス","M12"]]},
 {cap:"発注に書くこと",head:["項目","例"],rows:[["種類","MCCB、ELB"],["極と素子","2P1E、2P2E、3P2E、3P3E"],["AT","40AT"],["オプション","中性線欠相保護付、モーター保護兼用"]]},
 {cap:"動作するまでの時間（電技解釈第33条）",head:["定格電流","1倍のとき","1.25倍のとき","2倍のとき"],rows:[["30A以下","動作しない","60分以内","2分以内"],["30Aを超え50A以下","動作しない","60分以内","4分以内"],["50Aを超え100A以下","動作しない","120分以内","6分以内"]]}],
 note:"2P2Eは100Vの回路にも使えるが、2P1Eを200Vの回路に使ってはいけない。端子ねじはメーカーや型番で違うので、発注の前にカタログで確かめる。"},
{id:"bunki",no:5,g:"A",title:"幹線から分岐するときの遮断器の位置",lead:"分岐した細い電線を守る過電流遮断器は、分岐点の近くにつける。分岐した電線が太ければ、そのぶん離してよい。",parts:[
 {head:["分岐した電線の許容電流（幹線の過電流遮断器の定格に対して）","分岐点から過電流遮断器まで"],rows:[["35%未満（原則）","3m以下"],["35%以上","8m以下"],["55%以上","長さの制限なし"]]}],
 note:"例：幹線の過電流遮断器が100Aなら、分岐した電線の許容電流が35A以上で8mまで、55A以上なら制限なし。「3m・35%で8m・55%で制限なし」でセットで覚える。"},
{id:"sleeve",no:6,g:"A",title:"リングスリーブ",lead:"1.6mmを1点、2.0mmを2点と数えて合計する。合計点数で、スリーブの大きさと圧着の刻印が決まる。",parts:[
 {cap:"電線の点数",head:["電線","点数"],rows:[["1.6mm（2mm²）","1点"],["2.0mm（3.5mm²）","2点"]]},
 {cap:"合計点数で決める",head:["合計点数","スリーブ","刻印"],rows:[["2点","小","○（極小）"],["3〜4点","小","小"],["5点以上","中","中"]]},
 {cap:"数え方の例",head:["つなぐ電線","合計点数","スリーブ・刻印"],rows:[["1.6mm×2本","1＋1＝2点","小・○"],["1.6mm×3本","1＋1＋1＝3点","小・小"],["2.0mm×2本","2＋2＝4点","小・小"],["2.0mm×1本＋1.6mm×2本","2＋1＋1＝4点","小・小"],["1.6mm×5本","1×5＝5点","中・中"],["2.0mm×3本","2×3＝6点","中・中"]]}],
 note:"2点になるのは1.6mm×2本だけ。このときだけ刻印が○になり、スリーブは小を使う。二種の試験はこの点数の表だけで解ける。"},
{id:"crimp",no:7,g:"A",title:"圧着端子とスリーブ",lead:"裸圧着端子（R形）・Bスリーブ・Pスリーブは、呼びごとの適合範囲が同じ。Pスリーブだけは、中に入れる電線の断面積の合計で選ぶ。",parts:[
 {cap:"呼びと適合範囲（ニチフ）",head:["呼び","適合範囲（より線の断面積）","よく使う電線"],rows:[["1.25","0.25〜1.65mm²","細いより線"],["2","1.04〜2.63mm²","2sq"],["5.5","2.63〜6.64mm²","3.5sq・5.5sq"],["8","6.64〜10.52mm²","8sq"],["14","10.52〜16.78mm²","14sq"],["22","16.78〜26.66mm²","22sq"],["38","26.66〜42.42mm²","38sq"],["60","42.42〜60.57mm²","60sq"]]},
 {cap:"3つの違い",head:["種類","つなぎ方","太さの違う電線","選び方"],rows:[["裸圧着端子（R形）","電線の先に付けて、ねじで留める","―","電線の呼びと、ねじの太さ"],["Bスリーブ","突き合わせ（両側から差して一直線）","つなげない（両側同じ太さ）","電線1本の太さ"],["Pスリーブ","重ね合わせ（同じ向き）も、突き合わせも","つなげる","断面積の合計"],["CE（閉端接続子・オパスリ）","重ね合わせ（同じ向きから差す）。絶縁キャップ付きで、弱電の細い電線に使う","つなげる","断面積の合計"]]},
 {cap:"R形の表示の読み方（例：R5.5-5）",head:["部分","意味"],rows:[["R","丸形"],["5.5","電線の呼び（2.63〜6.64mm²の電線用）"],["-5","ねじの太さ（M5）"]]},
 {cap:"圧着工具の柄の色",head:["柄の色","使うもの"],rows:[["赤","裸圧着端子、B・Pスリーブ"],["黄","リングスリーブ"],["青","CE（閉端接続子）"]]},
 {cap:"CE（絶縁被覆付閉端接続子）の適合範囲（ニチフ）",head:["呼び","適合範囲（合計断面積）"],rows:[["CE1","0.5〜1.75mm²"],["CE2","1.0〜3.0mm²"],["CE5","2.5〜6.0mm²"],["CE8","4.0〜9.0mm²"]]},
 {cap:"弱電線2本をCEでつなぐとき（合計断面積で考えた目安）",head:["組み合わせ","合計","使うCE"],rows:[["0.9mm＋0.9mm","約1.27mm²","CE1"],["0.9mm＋1.2mm","約1.77mm²","CE2"],["1.2mm＋1.2mm","約2.26mm²","CE2"]]},
 {cap:"単線（IV）の断面積",head:["単線","断面積"],rows:[["1.6mm","約2.0mm²"],["2.0mm","約3.14mm²"],["2.6mm","約5.3mm²"],["弱電線0.9mm","約0.64mm²"],["弱電線1.2mm","約1.13mm²"]]}],
 note:"3.5sqの電線は呼び5.5を使う。Pスリーブの例：14sq＋14sq＝28mm²なのでP38。アースの例：14sq＋IV1.6mm×5本＝14＋2.0×5＝24mm²なのでP22。適合範囲の境目の値はメーカーの表で確かめる。"},
{id:"earth",no:8,g:"A",title:"接地工事の種類",lead:"二種の試験で中心になるのはC種とD種。300Vを境に、超えたらC種、以下ならD種。",parts:[
 {head:["種類","主に施すところ","接地抵抗","接地線の太さ"],rows:[["A種","高圧の機器の金属製の外箱など","10Ω以下","2.6mm以上"],["B種","変圧器の低圧側の中性点など","計算で決まる","2.6mm以上"],["C種","300Vを超える低圧の機器の金属製の外箱など","10Ω以下（※）","1.6mm以上"],["D種","300V以下の低圧の機器の金属製の外箱など","100Ω以下（※）","1.6mm以上"]]},
 {cap:"D種接地工事を省略できるとき",head:["条件"],rows:[["対地電圧150V以下の機器を、乾燥した場所に置く"],["低圧の機器を、乾燥した木の床など絶縁性のものの上で扱う"],["二重絶縁の構造の機器"],["水気のある場所以外で、定格感度電流15mA以下・動作時間0.1秒以下の漏電遮断器をつける"],["金属管工事：乾燥した場所で、管の長さが4m以下"],["金属管工事：対地電圧150V以下で管の長さが8m以下（乾燥した場所、または人が簡単に触れないところ）"]]}],
 note:"※ 地絡したとき0.5秒以内に自動で切れる装置（漏電遮断器）があれば、C種もD種も500Ω以下でよい。"},
{id:"insul",no:9,g:"A",title:"絶縁抵抗の基準",lead:"0.1・0.2・0.4MΩの3段階。決め手は「対地電圧」と「使用電圧」。",parts:[
 {head:["電路","絶縁抵抗","例"],rows:[["使用電圧300V以下で、対地電圧150V以下","0.1MΩ以上","住宅の100V、単相3線式の200V"],["使用電圧300V以下で、対地電圧150V超","0.2MΩ以上","三相200Vの動力"],["使用電圧300V超","0.4MΩ以上","400V級の動力"]]}],
 note:"測りにくいときは、漏えい電流1mA以下ならよい。メガーで測るときは停電させ、負荷を外しておく。"},
{id:"place",no:10,g:"B",title:"施設場所と工事の種類",lead:"使用電圧300V以下の低圧屋内配線で、その場所でできる工事。上の4つはどこでもできる。",parts:[
 {head:["工事","展開・点検できる隠ぺい（乾燥）","展開・点検できる隠ぺい（湿気・水気）","点検できない隠ぺい（乾燥）","点検できない隠ぺい（湿気・水気）"],rows:[["ケーブル工事","○","○","○","○"],["金属管工事","○","○","○","○"],["合成樹脂管工事（CD管を除く）","○","○","○","○"],["2種金属製可とう電線管工事","○","○","○","○"],["がいし引き工事","○","○","×","×"],["金属ダクト工事","○","×","×","×"],["金属線ぴ工事","○","×","×","×"],["ライティングダクト工事","○","×","×","×"],["1種金属製可とう電線管工事","○","×","×","×"],["平形保護層工事","点検できる隠ぺいだけ○","×","×","×"],["フロアダクト工事","×","×","○","×"],["セルラダクト工事","点検できる隠ぺいだけ○","×","○","×"]]}],
 note:"展開した場所＝見えている所、点検できる隠ぺい場所＝天井裏など点検口から見られる所、点検できない隠ぺい場所＝壁の中や床下など壊さないと見られない所。"},
{id:"sekou",no:11,g:"B",title:"管・ケーブル工事の数値",lead:"支持点の間隔、曲げ半径、差し込む深さなど、数字で問われる決まり。",parts:[
 {head:["項目","決まり"],rows:[["ケーブルの支持点の間隔（造営材の下面・側面に沿うとき）","2m以下"],["キャブタイヤケーブルの支持点の間隔","1m以下"],["合成樹脂管の支持点の間隔","1.5m以下"],["ケーブルの曲げ半径（内側）","外径の6倍以上"],["金属管の曲げ半径（内側）","管の内径の6倍以上"],["合成樹脂管の差し込む深さ（接着剤なし）","管の外径の1.2倍以上"],["合成樹脂管の差し込む深さ（接着剤あり）","管の外径の0.8倍以上"],["コンクリートに埋め込む金属管の厚さ","1.2mm以上"],["それ以外の金属管の厚さ","1mm以上"],["管の中での電線の接続","しない（ボックスの中でつなぐ）"],["低圧架空引込線の太さ","2.6mm以上（径間15m以下なら2.0mm以上）"],["低圧架空引込線の取付点の高さ（原則）","地表上4m以上"],["同（技術上やむを得ず、交通に支障がないとき）","地表上2.5m以上"],["道路を横断するとき","路面から5m以上"],["鉄道を横断するとき","軌条面から5.5m以上"],["横断歩道橋の上","歩道橋の路面から3m以上"],["ライティングダクトの支持点の間隔","2m以下"],["ライティングダクトの開口部","下向き（原則）"],["ライティングダクトの終端","閉そくする"],["ライティングダクトのD種接地の省略","対地電圧150V以下で長さ4m以下など"],["ライティングダクトに人が容易に触れるおそれ","漏電遮断器を付ける。造営材は貫通しない"],["木造の建物の屋側電線路","金属管工事はできない"],["住宅の屋内電路の対地電圧","原則150V以下"],["2kW以上の機器（直結・専用回路・漏電遮断器）","対地電圧300V以下にできる"],["小勢力回路","最大使用電圧60V以下、絶縁変圧器（一次側の対地電圧300V以下）、電線は0.8mm以上"],["離れの引込口の開閉器の省略","母屋からの電路が15m以下、母屋側が15A以下（配線用遮断器20A以下）"],["屋外灯の開閉器・過電流遮断器の兼用","屋内の分岐点から8m以下、屋内側が15A以下（配線用遮断器20A以下）"]]}]},
{id:"volt",no:12,g:"B",title:"電圧の区分",lead:"交流と直流で、低圧の上限が違う。",parts:[
 {head:["区分","交流","直流"],rows:[["低圧","600V以下","750V以下"],["高圧","600V超 7000V以下","750V超 7000V以下"],["特別高圧","7000V超","7000V超"]]}],
 note:"電柱の配電線の6600Vは高圧。"},
{id:"license",no:13,g:"B",title:"電気工作物と資格の範囲",lead:"一般用は二種、500kW未満の自家用は一種。それより大きい設備と電力会社の設備は電気工事士法の対象外。",parts:[
 {head:["電気工作物","例","工事できる資格"],rows:[["一般用","低圧で受電する住宅・商店","第二種・第一種"],["自家用（最大電力500kW未満）","高圧で受電する中小のビル・工場、高圧一括受電のマンション","第一種（600V以下の部分は認定電気工事従事者も）"],["自家用のネオン設備・非常用予備発電装置","看板のネオン、非常用発電機","特種電気工事資格者"],["自家用（最大電力500kW以上）","大きな工場・ビル","電気工事士法の対象外（電気主任技術者の監督）"],["電気事業用","電力会社の発電所・変電所・送配電線","電気工事士法の対象外"]]},
 {cap:"資格がいらない軽微な工事",head:["工事"],rows:[["600V以下で使うプラグ・ソケット・ローゼットなどに、コードやキャブタイヤケーブルをつなぐ"],["600V以下で使う機器の端子に、電線をねじ止めする"],["600V以下で使う電力量計・電流制限器・ヒューズを取り付ける・外す"],["インターホン・ベルなどの小型変圧器（二次電圧36V以下）の二次側の配線"],["電線を支える柱・腕木を立てる・変える"],["地中電線用の暗きょや管を設ける・変える"]]},
 {cap:"小規模発電設備（2023年3月の改正後）",head:["発電設備","一般用に入るもの","小規模事業用電気工作物"],rows:[["太陽電池","10kW未満","10kW以上50kW未満"],["風力","―","20kW未満"],["水力（ダムを伴わない）","20kW未満","―"],["内燃力","10kW未満","―"],["燃料電池","10kW未満","―"]]},
 {cap:"電気工事士の決まり",head:["決まり"],rows:[["免状を交付するのは都道府県知事（一種も二種も）"],["作業中は免状を携帯する"],["電気設備技術基準に合うように工事する"],["氏名が変わったら、交付した都道府県知事に書換えを申請する"]]}]},
{id:"solar",no:14,g:"B",title:"太陽光発電",lead:"パネルは直流。パワコンで交流に変えてから分電盤へ。",parts:[
 {cap:"電気が流れる順番",head:["順番","もの","役目"],rows:[["1","太陽電池（アレイ）","光で直流を作る"],["2","接続箱","何本もの直流の線をまとめる"],["3","パワコン","直流を交流に変える"],["4","分電盤","ここから先は交流"],["5","電力量計 → 電力会社の線","売った電気・買った電気を測る"]]},
 {cap:"直列と並列",head:["つなぎ方","大きくなるもの","例"],rows:[["直列（ストリング）","電圧","30V×10枚＝300V"],["並列","電流","8A×2組＝16A（電圧は300Vのまま）"]]}]},
{id:"pse",no:15,g:"B",title:"電気用品安全法",lead:"危険が大きいものほど「特定電気用品」で、ひし形のPSEマークがつく。",parts:[
 {head:["区分","マーク","主な品目"],rows:[["特定電気用品","@pse:d","電線（ケーブルは22mm²以下など）、ヒューズ、配線用遮断器、漏電遮断器、スイッチ、コンセント、差込プラグ、電気温水器、携帯発電機"],["特定電気用品以外","@pse:o","電線管とその附属品、ケーブル配線用スイッチボックス、換気扇、照明器具、電気冷蔵庫、テレビ"]]}],
 note:"電気工事士は、PSEマークのない電気用品を工事に使ってはいけない。"},
{id:"meter",no:16,g:"B",title:"測定器",lead:"名前と、何を確かめるために使うかをセットで覚える。",parts:[
 {head:["測定器（現場の呼び方）","測るもの","ポイント"],rows:[["絶縁抵抗計（メガー）","電線と大地、電線どうしの絶縁","単位MΩ。停電させ、負荷を外して測る"],["接地抵抗計（アーステスター）","接地極と大地の間の抵抗","単位Ω。補助接地極を2本打って測る"],["回路計（テスター）","電圧・抵抗・導通","測るものに合わせてレンジを切り替える"],["クランプメータ","電流","電線をはさむだけで、回路を切らずに測れる"],["検相器","三相の相順","正相か逆相か。モーターをつなぐ前に確かめる"],["検電器","電圧が来ているか","作業の前に必ず当てる"],["照度計","明るさ","単位lx（ルクス）"],["電力量計","使った電力量","単位kWh"],["回転計","モーターの回転速度","単位min⁻¹（1分間の回転数）"]]},
 {cap:"指示計器の動作原理",head:["動作原理","測るもの","主な使い道"],rows:[["可動コイル形","直流","直流の電流計・電圧計"],["可動鉄片形","交流","盤の交流電流計・電圧計"],["整流形","交流","テスターの交流レンジ"],["誘導形","交流","アナログの電力量計"],["電流力計形","交流・直流","電力計"]]},
 {cap:"測る範囲を広げる・変える",head:["もの","使い道","つなぎ方・注意"],rows:[["倍率器","電圧計の範囲を広げる","電圧計に直列"],["分流器","電流計の範囲を広げる","電流計に並列"],["変流器（CT）","大きな交流電流を小さくして測る","二次側を開放しない"],["計器用変圧器（VT）","高い電圧を下げて測る","二次側を短絡しない"]]},
 {cap:"クランプメータのはさみ方",head:["はさみ方","測れるもの"],rows:[["1本だけ","その線の電流（負荷電流）"],["往復の線を全部まとめて","漏れ電流（漏れがなければほぼ0）"]]},
 {cap:"接地抵抗の測り方（E・P・C）",head:["端子","つなぐ先","並び","コードの色"],rows:[["E","測りたい接地極","いちばん端","緑"],["P","電位補助極（補助接地棒）","真ん中","黄"],["C","電流補助極（補助接地棒）","いちばん遠く","赤"]]}],
 note:"竣工検査の順番：目視点検 → 絶縁抵抗測定 → 接地抵抗測定 → 導通試験 → 通電試験。接地抵抗はE・P・Cの順に一直線、10m程度ずつ離して測る。"},
{id:"formula",no:17,g:"C",title:"公式シート",lead:"計算問題の土台になる式。掛け算は記号を並べて書く。",parts:[
 {head:["求めるもの","式","ポイント"],rows:[["電圧（オームの法則）","V＝IR","ここから下の2つに変形できる"],["電流","I＝⟦V/R⟧","抵抗が大きいほど電流は小さい"],["抵抗","R＝⟦V/I⟧",""],["電力","P＝VI＝I²R","100Vで1500Wなら15A"],["電力量","W＝Pt","単位kWh。1kWを1時間で1kWh"],["発熱量","Q＝I²Rt","単位J。1kWh＝3600kJ"],["合成抵抗（直列）","R＝R₁＋R₂","足し算"],["合成抵抗（並列2つ）","R＝⟦R₁R₂/R₁＋R₂⟧","和分の積"],["電線の抵抗","R＝ρ⟦L/A⟧＝⟦4ρL/πD²⟧","ρは抵抗率、Lは長さ、Aは断面積、Dは直径。長いほど大きく、太いほど小さい"],["電圧降下（単相2線式）","2Ir","行きと帰りの2本分"],["電圧降下（単相3線式・平衡）","Ir","中性線に電流が流れない"],["電圧降下（三相3線式）","√3Ir",""],["電力損失（単相2線式）","2I²r",""],["電力損失（三相3線式）","3I²r",""],["三相の電力","P＝√3VIcosθ","cosθは力率"],["モーターの回転速度","N＝⟦120f/p⟧","fは周波数、pは極数。単位min⁻¹"],["モーターの逆回転","3本のうち2本を入れ替える","3本全部ずらしても変わらない"]]}],
 note:"rは電線1本の抵抗、Iは流れる電流。"},
{id:"haiden",no:18,g:"C",title:"配電方式",lead:"電灯は単相、動力は三相。単相3線式と三相3線式はどちらも3本だが、中身がまったく違う。",parts:[
 {head:["方式","線の本数","取れる電圧","主な用途","線の色"],rows:[["単相2線式","2本","100V","古い住宅の電灯","黒・白"],["単相3線式","3本","100Vと200V（対地電圧はどちらも100V）","住宅の電灯・コンセント、200Vのエアコン・IH","黒・白・赤（白が中性線）"],["三相3線式","3本","200V（どの2本の間も）","動力（ポンプ・業務用エアコン・エレベーター）","赤・白・青（R・S・T、S相が接地）"]]}],
 note:"単相3線式で中性線が切れると、100V用の機器に100Vを超える電圧がかかることがある。"},
{id:"color",no:19,g:"C",title:"線の色",lead:"白は接地側、黒は非接地側。スイッチで切るのは黒。",parts:[
 {head:["色","役割"],rows:[["黒","非接地側（電圧線）。片切スイッチとコンセントへ。片切スイッチで切るのはこちら"],["白","接地側（中性線）。負荷とコンセントへ。片切スイッチには入れない"],["赤","単相3線式のもう1本の電圧線"],["緑（緑と黄のしま）","接地線（アース線）"],["盤の中の三相","R相＝赤、S相＝白、T相＝青"],["コンセントの接地側","差し込み口の長い方（裏にW表示）に白をつなぐ"]]}],
 note:"3心ケーブル（CV・VVRなど）の芯線は黒・白・赤。盤の中の色（赤・白・青）と混同しない。"},
{id:"outlet",no:20,g:"C",title:"コンセントの傍記と刃の形",lead:"図記号の横に添える文字（傍記）で種類が分かる。何も書かなければ15A・125V。",parts:[
 {head:["傍記","意味"],rows:[["2、3","口数（2口、3口）"],["E","接地極付"],["ET","接地端子付"],["EET","接地極付接地端子付"],["EL","漏電遮断器付"],["LK","抜け止め形"],["T","引掛形"],["WP","防雨形"],["20A","20A用"],["250V","250V用"],["H","医用"]]},
 {cap:"刃の形（差し込み口）",head:["形","定格","見分け方"],rows:[["@face:","15A 125V","縦の2本。長い方が接地側（W）"],["@face:E","15A 125V 接地極付","下に接地極の穴"],["縦2本、片側がT形","15A・20A兼用 125V","接地側がT形。15Aも20Aのプラグも差せる"],["横2本","15A 250V","200V用は横向き"],["横2本、片側がL形","15A・20A兼用 250V","200Vのエアコン用など"]]}],
 note:"125V（100V用）は縦、250V（200V用）は横。15Aだけならまっすぐ、20Aも差せるものは片側がT形・L形。20A用や250V用の図は、現場で撮った写真で追加する。"},
{id:"names",no:21,g:"C",title:"正式名と現場の呼び方",lead:"試験は正式名で、現場は呼び名で出てくる。両方を結びつける。",parts:[
 {head:["正式名","現場の呼び方"],rows:[["波付硬質合成樹脂管（FEP）","エフレックス"],["2種金属製可とう電線管","プリカ"],["ビニル被覆付き2種金属製可とう電線管","防水プリカ"],["合成樹脂製可とう電線管","PF管"],["合成樹脂製可とう電線管（自己消火性なし）","CD管（オレンジ）"],["硬質ポリ塩化ビニル電線管","VE管"],["ねじなし電線管","E管"],["薄鋼電線管","C管"],["厚鋼電線管","G管"],["ビニル絶縁ビニルシースケーブル平形（VVF）","Fケーブル、VAケーブル"],["ビニル絶縁ビニルシースケーブル丸形（VVR）","SV"],["全ねじボルト","全ネジ（関西では寸切り）"],["絶縁抵抗計","メガー"],["接地抵抗計","アーステスター"],["配線用遮断器","ブレーカー"],["接地","アース"],["位置表示灯内蔵スイッチ","ほたるスイッチ"],["確認表示灯内蔵スイッチ","パイロットスイッチ"]]}]},
{id:"zukigo",no:22,g:"Z",title:"配線図の図記号",lead:"基本の形に、傍記（添える文字）で種類を足す。黒丸はスイッチ、白丸は照明、2本線つきの丸はコンセント。",parts:[
 {cap:"点滅器（スイッチ）",head:["記号","名前","見分け方"],rows:[["@sw:","単極スイッチ（片切）","黒丸だけ"],["@sw:3","3路スイッチ","3"],["@sw:4","4路スイッチ","4"],["@sw:2P","2極スイッチ（両切）","2P"],["@sw:H","位置表示灯内蔵スイッチ（ほたる）","H"],["@sw:L","確認表示灯内蔵スイッチ（パイロット）","L"],["@sw:A","自動点滅器","A"],["@sw:T","タイマ付スイッチ","T"],["@sw:P","プルスイッチ","P"],["@sw:WP","防雨形スイッチ","WP"]]},
 {cap:"コンセント",head:["記号","名前","見分け方"],rows:[["@outW:","コンセント（壁付）","壁側の半分を黒く塗り、2本線はその反対側に"],["@outC:","コンセント（天井付）","塗らない。丸の中に縦の2本線"],["@outW:2","2口コンセント","数字は口数"],["@outW:E","接地極付コンセント","E"],["@outW:ET","接地端子付コンセント","ET"],["@outW:WP","防雨形コンセント","WP"],["@outW:20A 250V E","20A 250V 接地極付","200Vのエアコン用など"]]},
 {cap:"照明器具",head:["記号","名前","見分け方"],rows:[["@lamp:","照明器具（一般）","白丸"],["@pend:","ペンダント","丸に横線"],["@lamp:CL","シーリング（天井直付）","CL"],["@lamp:DL","ダウンライト","DL"],["@hsR:","引掛シーリング（丸形）","丸の中に（ ）"],["@hsS:","引掛シーリング（角形）","四角の中に（ ）"]]},
 {cap:"盤・機器",head:["記号","名前","見分け方"],rows:[["@pnl:","分電盤","長方形を斜めに半分塗る"],["@box:B","配線用遮断器","B"],["@box:E","漏電遮断器","E"],["@box:S","開閉器","S"],["@mot:M","電動機（モーター）","M"],["@mot:H","電熱器","H"],["@earth:","接地極","3本の横線"]]},
 {cap:"配線の線の種類",head:["記号","名前","見分け方"],rows:[["@line:","天井隠ぺい配線","実線"],["@line:8 5","床隠ぺい配線","破線"],["@line:2 4","露出配線","点線"],["@line:12 4 2 4","地中配線","一点鎖線"]]}],
 note:"ほたる（H）は切っているときに光って場所を知らせる。パイロット（L）は入っているときに光る。"}
];
const GROUPS={A:"A 必須の暗記表",B:"B 施工と法規",C:"C まとめ",Z:"図記号"};
const byT=Object.fromEntries(TABLES.map(t=>[t.id,t]));

// 問題ID → "表/部/行"（行がないものは表だけ開く）
const QREF={b19:"volt/0/0",b20:"volt/0/1",b21:"volt/0/2",b22:"volt/0/0",
h01:"haiden/0/0",h02:"haiden/0/0",h03:"haiden/0/1",h04:"haiden/0/1",h05:"color/0/1",h06:"haiden/0/1",h07:"haiden/0/1",h08:"haiden/0/1",h09:"haiden/0/1",h10:"haiden/0/1",h11:"haiden/0/1",h12:"haiden/0/1",h13:"haiden",h14:"haiden",h15:"haiden/0/1",h16:"haiden/0/2",h17:"haiden/0/2",h18:"haiden/0/2",h19:"color/0/4",h25:"color/0/4",h26:"color/0/4",h27:"color/0/4",h28:"haiden/0/2",h29:"haiden/0/2",h30:"haiden/0/2",h31:"haiden/0/2",h32:"haiden/0/2",h33:"color",h34:"meter/0/4",h35:"meter/0/4",h36:"color",h20:"formula/0/16",h21:"volt/0/1",
w01:"license",w02:"license",w03:"license/0/0",w04:"license/0/4",w05:"license/0/1",w06:"license/0/1",w07:"license/0/0",w08:"license/0/1",w09:"license/0/3",w10:"license/0/3",w11:"license/0/4",w12:"license/0/1",w13:"license/0/1",w14:"license/0/2",w15:"license/1/0",w16:"license/3/0",w17:"license/3/1",w18:"pse/0/0",w19:"pse/0/0",
s1:"wire/0/0",s2:"wire/0/1",s3:"wire/0/2",s4:"wire",s5:"wire",s6:"wire",s9:"wire/2/0",s10:"wire/2/1",s7:"formula/0/8",s8:"formula/0/8",s11:"wire",s12:"wire/0/0",s13:"wire/0/1",s14:"wire/0/2",s15:"wire/0/0",s16:"wire/0/1",s17:"wire/0/2",s18:"wire/1/0",s19:"wire/1/1",s20:"wire/1/2",s21:"wire/1",
o1:"formula/0/0",o2:"formula/0/0",o3:"formula/0/0",o4:"formula/0/0",o5:"formula/0/1",o6:"formula/0/2",o7:"formula/0/1",o11:"formula/0/1",o8:"formula/0/3",o9:"formula/0/3",o10:"formula/0/4",o12:"formula/0/4",
r1:"color/0/1",r2:"color/0/0",r3:"color/0/0",r6:"zukigo/0/3",r4:"color/0/5",r5:"color/0/3",r7:"color/0/0",
p08:"branch/0/0",p09:"branch/0/1",p10:"branch/0/2",p11:"branch/0/3",p12:"branch/0/4",p13:"branch/0/5",p14:"branch/0/0",p15:"branch/0/1",p16:"branch/0/3",p17:"branch/0/4",p18:"branch/0/5",p19:"branch/0/1",p20:"branch/0/3",p21:"bunki/0/0",p22:"bunki/0/1",p23:"bunki/0/2",
k01:"sekou/0/0",k02:"sekou/0/2",k03:"sekou/0/1",k04:"sekou/0/3",k05:"sekou/0/4",k06:"sekou/0/5",k07:"sekou/0/6",k08:"sekou/0/9",k09:"sekou/0/7",k10:"sekou/0/10",k11:"sekou/0/10",k12:"place/0/0",k13:"place/0/6",
c1:"cable/0/2",c6:"cable/0/2",c2:"cable/1/3",c7:"cable/0/3",c3:"cable/0/0",c8:"cable/0/0",c4:"cable/0/4",c5:"cable/1/5",c9:"cable/1/0",c10:"cable/1/3",c11:"cable/1/1",c13:"cable/1/2",c12:"cable",
m1:"names/0/0",m2:"names/0/1",m3:"names/0/2",m4:"names/0/3",m5:"names/0/4",m9:"names/0/3",m6:"names/0/5",m7:"names/0/6",m10:"names/0/7",m11:"names/0/8",m8:"names/0/11",
sl1:"sleeve/0/0",sl2:"sleeve/0/1",sl3:"sleeve/1/0",sl4:"sleeve/1/1",sl9:"sleeve/1/1",sl5:"sleeve/1/1",sl10:"sleeve/1/1",sl6:"sleeve/1/1",sl7:"sleeve/1/2",sl11:"sleeve/1/2",sl8:"sleeve",
t1:"meter/0/0",t21:"meter/0/0",t23:"meter/0/0",t2:"meter/0/1",t22:"meter/0/1",t24:"meter/0/3",t3:"meter/0/3",t7:"meter/0/5",t8:"insul",t10:"insul/0/0",t4:"insul/0/0",t5:"insul/0/1",t11:"insul/0/2",t12:"insul",t6:"earth/0/3",t13:"earth/0/3",t9:"earth/0/3",t14:"earth/0/2",t15:"earth/0/2",t16:"earth/0/3",t17:"earth/1/0",t18:"earth/1/3",t19:"earth/1/4",t20:"meter",
so01:"solar/0/0",so02:"solar/0/2",so03:"solar/0/2",so04:"solar/0/2",so08:"solar/1/0",so09:"solar/1/1",so11:"solar/1/1",
hn01:"sekou/0/25",hn02:"sekou/0/25",hn03:"sekou/0/25",ot01:"sekou/0/26",ot02:"sekou/0/26",
kk01:"meter/1/0",kk02:"meter/1/1",kk03:"meter/1/2",kk04:"meter/1/3",kk05:"meter/1/4",kk06:"meter/1/0",kk07:"meter/1/3",bb01:"meter/2/0",bb02:"meter/2/0",bb03:"meter/2/1",bb04:"meter/2/1",bb05:"meter/2/2",bb06:"meter/2/2",bb07:"meter/2/3",cm01:"meter/3/0",cm02:"meter/3/1",cm03:"meter/3/1",cm04:"meter/3/1",cm05:"meter/3/1",md01:"earth/1/5",md02:"earth/1/4",ld01:"sekou/0/16",ld02:"sekou/0/17",ld03:"sekou/0/18",ld04:"sekou/0/20",ld05:"sekou/0/19",ld06:"sekou/0/20",yk01:"sekou/0/21",yk02:"sekou/0/21",tc01:"sekou/0/22",tc02:"sekou/0/23",tc03:"sekou/0/23",ss01:"sekou/0/24",ss02:"sekou/0/24",ss03:"sekou/0/24",ss04:"sekou/0/24",ss05:"sekou/0/24",hd01:"license/2/0",hd02:"license/2/0",hd03:"license/2/3",hd04:"license/2/4",hd05:"license/2/2",hd06:"license/2/1",hd07:"license/2",
ek01:"meter/4",ek02:"meter/4/0",ek03:"meter/4/1",ek04:"meter/4/2",ek05:"meter/4",ek06:"meter/4",ek07:"meter/4",ek08:"meter/0/1",
hk01:"sekou/0/11",hk02:"sekou/0/12",hk03:"sekou/0/13",hk04:"sekou/0/14",hk05:"sekou/0/15",oc01:"outlet/1/0",oc02:"outlet/1/3",oc03:"outlet/1/0",oc04:"outlet/1/2",oc05:"outlet/1/2",oc06:"outlet/1/2",oc07:"outlet/1/0",oc08:"outlet/1/2",oc09:"outlet/1/4",oc10:"outlet/1/0",
ce13:"crimp/6/3",ce14:"crimp/6/4",ce15:"crimp/5/0",ce16:"crimp/5/1",ce17:"crimp/5/2",ce18:"crimp/4/1",ce19:"crimp/4/2",ce20:"crimp/5",
ce01:"crimp/1/3",ce02:"crimp/1/3",ce03:"crimp/1/3",ce04:"crimp/3/2",ce05:"crimp/1/3",ce06:"crimp/1/3",ce07:"crimp/1/3",ce12:"crimp/1/3",ce08:"crimp/4",ce09:"crimp/4/0",ce10:"crimp/4/1",ce11:"crimp/4/2",
cr37:"crimp/6/0",cr38:"crimp/6/1",cr39:"crimp/0/3",cr40:"crimp/0/2",cr41:"crimp/0/4",cr42:"crimp/0/5",cr43:"crimp/0/3",cr44:"crimp/0/4",cr45:"crimp/0/5",cr46:"crimp/0/5",cr47:"crimp/0/5",cr48:"crimp/0/6",cr49:"crimp/0/5",cr50:"crimp/0/6",cr51:"crimp/0/4",cr52:"crimp/0/5",
cr01:"crimp/3/0",cr02:"crimp/3/1",cr03:"crimp/2/0",cr04:"crimp/1/1",cr05:"crimp/1/1",cr06:"crimp/1/1",cr07:"crimp/1/2",cr08:"crimp/1/2",cr09:"crimp/1/2",cr10:"crimp/1/1",cr11:"crimp/1",cr12:"crimp/2/1",cr13:"crimp/2/2",cr14:"crimp/2",cr15:"crimp/2",cr16:"crimp/0/2",cr17:"crimp/0/1",cr18:"crimp/0/3",cr19:"crimp/0/4",cr20:"crimp/2",cr21:"crimp/2",cr22:"crimp/2",cr23:"crimp/2",cr24:"crimp/2",cr25:"crimp/2",cr26:"crimp/2",cr27:"crimp/0/4",cr28:"crimp/0/4",cr29:"crimp/0/6",cr30:"crimp/0/3",cr31:"crimp/0/2",cr32:"crimp/0/6",cr33:"crimp/0/4",cr34:"crimp/0/7",cr35:"crimp/0/3",cr36:"crimp/0/2",
bk45:"breaker/0/4",bk46:"breaker/0/5",bk47:"breaker/0/5",bk48:"breaker/0/4",bk49:"breaker/0/4",bk50:"breaker/0/4",bk51:"breaker/0/4",bk52:"branch/0/1",bk53:"breaker/0/5",bk54:"breaker/0/4",bk55:"breaker/0/4",bk56:"breaker/0/5",bk57:"breaker/0/5",bk58:"breaker/0/5",bk59:"breaker/4/0",bk60:"breaker/4/0",bk61:"breaker/4/0",bk62:"breaker/4/0",bk63:"breaker/4/1",bk64:"breaker/4/1",bk65:"breaker/4",bk01:"breaker/0/0",bk02:"breaker/0/0",bk03:"breaker/0/0",bk04:"breaker/0/1",bk05:"breaker/0/1",bk06:"breaker/0/1",bk07:"breaker/0/0",bk08:"breaker/0/0",bk09:"breaker/1/2",bk10:"breaker/1/0",bk11:"breaker/1/0",bk12:"breaker/1/1",bk13:"breaker/1/1",bk14:"breaker/1/1",bk15:"breaker/1/0",bk16:"breaker/1/0",bk17:"breaker/1/2",bk18:"breaker/1/2",bk19:"breaker/1/3",bk20:"breaker/1/3",bk21:"breaker/1/2",bk22:"breaker/1/2",bk23:"breaker/1/3",bk24:"breaker/1/3",bk25:"breaker/0/2",bk26:"breaker/0/3",bk27:"breaker/0/3",bk28:"breaker/0/3",bk29:"breaker/0/4",bk30:"breaker/0/5",bk31:"breaker/0/4",bk32:"breaker/0/5",bk33:"breaker/0/5",bk34:"breaker/0/5",bk35:"breaker/3",bk36:"breaker/1/3",bk37:"breaker/1/1",bk38:"breaker/2/0",bk39:"breaker/2/1",bk40:"breaker/2/2",bk41:"breaker/2/3",bk42:"breaker/2/4",bk43:"breaker/2/5",bk44:"breaker/2",
z01:"zukigo/0/0",z02:"zukigo/0/1",z03:"zukigo/0/2",z04:"zukigo/0/3",z05:"zukigo/0/4",z06:"zukigo/0/5",z07:"zukigo/0/6",z08:"zukigo/0/7",z09:"zukigo/0/8",z10:"zukigo/0/9",z16:"zukigo/0/6",z17:"zukigo/0/8",z18:"zukigo/0/9",z19:"zukigo/0/1",z20:"zukigo/0/2",z21:"zukigo/0/4",z22:"zukigo/0/5",z23:"zukigo/1/0",z24:"zukigo/1/2",z25:"zukigo/1/3",z26:"zukigo/1/4",z27:"outlet/0/3",z28:"outlet/0/4",z29:"outlet/0/5",z30:"outlet/0/6",z31:"zukigo/1/5",z32:"outlet/0/8",z33:"outlet/0/9",z34:"outlet/0/10",z35:"zukigo/1/6",z36:"zukigo/1/1",z37:"zukigo/1/5",z38:"zukigo/1/4",z39:"zukigo/1/3",z40:"outlet/0/0",z42:"zukigo/1/6",z43:"zukigo/1/0",z44:"outlet/0/8",z46:"zukigo/2/0",z47:"zukigo/2/1",z48:"zukigo/2/2",z49:"zukigo/2/3",z50:"zukigo/2/4",z51:"zukigo/2/5",z55:"zukigo/3/0",z56:"zukigo/3/1",z57:"zukigo/3/2",z58:"zukigo/3/3",z59:"zukigo/3/4",z60:"zukigo/3/5",z61:"zukigo/3/6",z67:"zukigo/4/0",z68:"zukigo/4/1",z69:"zukigo/4/2",z70:"zukigo/4/3",};

const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=s=>esc(s).replace(/⟦([^/⟧]+)\/([^⟧]+)⟧/g,'<span class="fr"><span>$1</span><span>$2</span></span>');
const cell=c=>{
  if(c.startsWith("@")){const[k,...a]=c.slice(1).split(":");const f=SYM[k];return f?f(esc(a.join(":"))):""}
  if(c==="○")return'<span class="t-o">○</span>';if(c==="×")return'<span class="t-x">×</span>';
  return fmt(c);
};

// 画面（表の一覧と表のページ）。ドリルの上に重ねて出す
const css=`
.tbtn{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:40;width:58px;height:58px;min-height:58px;border-radius:50%;padding:0;text-align:center;background:var(--cu);border-color:var(--cu);color:#fff;font-weight:700;font-size:15px;box-shadow:0 4px 14px rgba(0,0,0,.25)}
body{padding-bottom:72px}
#quiz .nx{width:calc(100% - 70px)}
.tov{position:fixed;inset:0;z-index:50;background:var(--bg);overflow-y:auto;display:none;overscroll-behavior:contain}
.tov.on{display:block}
.tov .in{max-width:760px;margin:0 auto;padding:0 max(4vw,16px) 48px}
.tov .th{position:sticky;top:0;z-index:2;background:var(--bg);display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1.5px solid var(--line);margin-bottom:14px}
.tov .th b{flex:1;font-size:17px;line-height:1.3}
.tov .th button{flex:none;text-align:center;padding:8px 12px}
.tov h3{font-size:15px;margin:22px 0 8px;color:var(--cu)}
.tlist{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.tlist button{display:flex;gap:8px;align-items:baseline;font-size:15px;line-height:1.35}
.tlist i{font-style:normal;color:var(--cu);font-weight:700;flex:none;min-width:1.6em}
.tlead{margin:0 0 12px}
.tcap{font-weight:700;margin:18px 0 6px}
.tsc{overflow-x:auto;border:1.5px solid var(--line);border-radius:12px}
.tsc table{border-collapse:collapse;width:100%;font-size:14px;line-height:1.5}
.tsc th,.tsc td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:start;vertical-align:middle}
.tsc th{background:var(--card);font-size:13px;color:var(--sub);font-weight:700}
.tsc tr:last-child td{border-bottom:0}
.tsc td:first-child{font-weight:700}
.tsc tr.hit td{background:var(--cu2);box-shadow:inset 0 2px 0 var(--cu),inset 0 -2px 0 var(--cu)}
.sym{display:inline-block;vertical-align:middle;color:#17191c;background:#fff;border-radius:6px;padding:2px}
.tsc .sym{display:block}
.q .sym{display:block;margin-top:10px;height:66px;width:auto}
.ch .sym{height:48px;width:auto}
.miss .sym{height:36px;width:auto;margin-top:4px}
.t-o{color:var(--ok);font-weight:700;font-size:17px}.t-x{color:var(--sub)}
.tnote{font-size:14px;color:var(--sub);margin:12px 0 0;padding:10px 12px;background:var(--card);border-radius:10px}
.tnav{display:flex;gap:8px;margin-top:22px}.tnav button{flex:1;text-align:center;font-size:14px}
.tin{margin-top:12px}.tin-h{font-size:13px;font-weight:700;color:var(--cu);margin-bottom:6px}.tin .tsc table{font-size:13px}.tin .tsc th,.tin .tsc td{padding:6px 8px}.tin-m{font-size:12px;color:var(--sub);margin-top:4px}
.tjump{margin-top:10px;width:100%;font-size:15px;display:flex;gap:6px;align-items:center;justify-content:center;text-align:center;border-color:var(--cu);color:var(--cu);font-weight:700}
@media(max-width:420px){.tlist{grid-template-columns:minmax(0,1fr)}}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const ov=document.createElement("div");ov.className="tov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","暗記表");
document.body.appendChild(ov);
const fab=document.createElement("button");fab.className="tbtn";fab.textContent="表";fab.setAttribute("aria-label","暗記表を開く");
document.body.appendChild(fab);

let back=null;
function list(){
  const by={};for(const t of TABLES)(by[t.g]=by[t.g]||[]).push(t);
  ov.innerHTML=`<div class="in"><div class="th"><b>暗記表（全${TABLES.length}枚）</b><button data-x="close">閉じる</button></div>`+
    Object.entries(GROUPS).map(([g,n])=>`<h3>${n}</h3><div class="tlist">${(by[g]||[]).map(t=>`<button data-t="${t.id}"><i>${t.no}</i><span>${esc(t.title)}</span></button>`).join("")}</div>`).join("")+`</div>`;
  ov.scrollTop=0;
}
function page(id,p,r){
  const t=byT[id];if(!t)return list();
  const i=TABLES.indexOf(t),prev=TABLES[i-1],next=TABLES[i+1];
  ov.innerHTML=`<div class="in"><div class="th"><button data-x="list">一覧</button><b>${t.no}. ${esc(t.title)}</b><button data-x="close">閉じる</button></div>
  <p class="tlead">${fmt(t.lead)}</p>`+
  t.parts.map((pt,pi)=>`${pt.cap?`<div class="tcap">${esc(pt.cap)}</div>`:""}<div class="tsc"><table><thead><tr>${pt.head.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${pt.rows.map((row,ri)=>`<tr${pi===p&&ri===r?' class="hit" id="thit"':""}>${row.map(c=>`<td>${cell(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("")+
  (t.note?`<p class="tnote">${fmt(t.note)}</p>`:"")+
  `<div class="tnav">${prev?`<button data-t="${prev.id}">← ${esc(prev.title)}</button>`:""}${next?`<button data-t="${next.id}">${esc(next.title)} →</button>`:""}</div></div>`;
  const h=ov.querySelector("#thit");
  requestAnimationFrame(()=>{if(h)h.scrollIntoView({block:"center"});else ov.scrollTop=0});
}
function open(id,p,r){
  back=document.activeElement;
  ov.classList.add("on");document.body.style.overflow="hidden";fab.style.display="none";
  id?page(id,p,r):list();
  const b=ov.querySelector("[data-x=close]");if(b)b.focus({preventScroll:true});
}
function close(){ov.classList.remove("on");document.body.style.overflow="";fab.style.display="";if(back&&back.focus)back.focus({preventScroll:true})}
ov.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.x==="close")close();else if(b.dataset.x==="list")list();else if(b.dataset.t)page(b.dataset.t);
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&ov.classList.contains("on"))close()});
fab.addEventListener("click",()=>open());

// 解説の下に出すボタン
function ref(qid){const v=QREF[qid];if(!v)return null;const[a,b,c]=v.split("/");return{t:a,p:b===undefined?-1:+b,r:c===undefined?-1:+c}}
document.addEventListener("click",e=>{const b=e.target.closest("button[data-tref]");if(!b)return;const x=ref(b.dataset.tref);if(x)open(x.t,x.p,x.r)});
// 解説の中に、関係する表の部分をそのまま出す（図記号の表はボタンだけ）
// 行が7行までなら全部、それより多ければ当たりの行の前後2行だけ
// 全問モード（学ぶ順で隣の行が続けて出る）と、公式シート・図記号はボタンだけ
function inline(qid,mode){
  const x=ref(qid);if(!x||!byT[x.t])return"";
  const t=byT[x.t],b=window.DTables.btn(qid);
  if(mode==="every"||t.g==="Z"||t.id==="formula"||x.p<0)return b;
  const pt=t.parts[x.p];if(!pt)return b;
  let a=0,z=pt.rows.length;
  if(z>7&&x.r>=0){a=Math.max(0,x.r-2);z=Math.min(pt.rows.length,a+5);a=Math.max(0,z-5)}
  const more=pt.rows.length-(z-a);
  return`<div class="tin"><div class="tin-h">${esc(t.title)}${pt.cap?"・"+esc(pt.cap):""}</div><div class="tsc"><table><thead><tr>${pt.head.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${pt.rows.slice(a,z).map((row,i)=>`<tr${a+i===x.r?' class="hit"':""}>${row.map(c=>`<td>${cell(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${more>0?`<div class="tin-m">ほかに${more}行あります</div>`:""}</div>`+b.replace("表で見る：","表を全部見る：");
}
window.DTables={inline,
  open,close,count:TABLES.length,
  sym(k){const[n,...a]=String(k).split(":");const f=SYM[n];return f?f(esc(a.join(":"))):""},
  btn(qid){const x=ref(qid);if(!x||!byT[x.t])return"";return`<button class="tjump" data-tref="${esc(qid)}">表で見る：${esc(byT[x.t].title)}</button>`}
};
}
