/* JFTC annual overview tables, PDF page 2 (both years). Labels shortened. */
(function(g){
const rows={6:[
['前田工繊 × 三井化学産資','土木資材','株式取得','H',0,'',''],
['ノボホールディングス × キャタレント','CDMOサービス','統合','HV',0,'F','Novo Catalent 医薬品'],
['クボタ × 日本鋳鉄管の新設製造子会社','ダクタイル鉄管','株式取得','H',1,'IE','届出基準未満'],
['三浦工業 × ダイキンアプライドシステムズ','循環型冷水装置','株式取得','HV',0,'',''],
['HPE × ジュニパーネットワークス','ネットワーク機器','統合','HC',0,'IF','ヒューレット パッカード エンタープライズ Juniper'],
['シノプシス × アンシス','半導体設計解析ソフトウェア','買収','HC',1,'PIF','Synopsys Ansys EDA'],
['日本生命保険 × BCJ-43','保育版シェアリングエコノミー','株式取得','V',0,'',''],
['LDEC × アルプス物流','3PL事業','株式取得','HC',0,'','物流'],
['ANAホールディングス × 日本貨物航空','国際航空貨物運送','株式取得','H',1,'IEF','NCA 航空'],
['カプリ・ホールディングス × タペストリー','ブランドバッグ','統合','H',0,'IF','Capri Tapestry'],
['オークネット × デファクトスタンダード','古物（ブランド品）買取り','株式取得','H',0,'','中古品']
],7:[
['塩野義製薬 × 鳥居薬品等','ダニアレルギー向けアレルゲン製剤','医薬事業の統合','H',1,'I','医薬品 ライセンス 監視受託者'],
['シスメックス × シスメックスBioMajesty','コントロール血清','株式取得','C',0,'','医療機器'],
['大同特殊鋼 × 日本高周波鋼業','ステンレス鋼','株式取得','H',0,'','鉄鋼'],
['椿本チエイン × 大同工業','チェーン','株式取得','H',0,'',''],
['日本特殊陶業 × 東芝マテリアル','ベアリングボール','株式取得','H',0,'I',''],
['トヨタ自動車・ダイムラートラック × 日野自動車・三菱ふそうトラック・バス','トラック及びバス','経営統合','H',1,'IEF','商用車 Toyota Daimler'],
['今治造船 × ジャパンマリンユナイテッド','商船及び舶用エンジン','株式取得','HV',1,'','JMU 船舶'],
['グーグル × ウィズ','セキュリティサービス','株式取得','HC',0,'','Google Wiz クラウド'],
['セレス × ファイブゲート','ポイントサイト','事業等の譲受け','H',0,'',''],
['イオン × ツルハホールディングス','ドラッグストア','経営統合','H',1,'E','小売 薬局'],
['DCMホールディングス × エンチョー','ホームセンター','株式取得','H',1,'','小売']
]};
const type={H:'水平',V:'垂直',C:'混合'}, method={P:'情報・意見募集',I:'内部文書',E:'経済分析',F:'海外当局との情報交換'};
const base='https://www.jftc.go.jp/dk/kiketsu/';
const legacyCases=Object.entries(rows).flatMap(([year,items])=>items.map(([name,market,scheme,types,remedy,methods,keywords],i)=>({id:`r${year}-${i+1}`,year:Number(year),number:i+1,name,market,scheme,types:[...types].map(x=>type[x]),remedy:Boolean(remedy),methods:[...methods].map(x=>method[x]),keywords,source:`${base}jirei/r${year}nendo.html`,overview:`${base}jirei/r${year}nendo_files/r${year}jireigaiyou.pdf#page=2`,published:year==='6'?'2025-06-18':'2026-06-24'})));
const links=[['独占禁止法','第10条・第15条・第15条の3等','https://www.jftc.go.jp/dk/guideline/lawdk.html'],['関係政令・規則','届出基準・国内売上高・添付書類',base+'guideline/horei/kitei.html'],['企業結合ガイドライン','市場画定・競争評価・セーフハーバー',base+'guideline/guideline/shishin.html'],['手続対応方針','届出前相談・審査手続',base+'guideline/guideline/taiouhoushin.html'],['株式取得の届出制度','第10条第2項・第5項',base+'kigyoketsugo/todokede/kabu2.html'],['合併の届出制度','第15条第2項',base+'kigyoketsugo/todokede/gappei2.html'],['共同株式移転の届出制度','第15条の3第2項',base+'kigyoketsugo/todokede/kyodokabushiki.html'],['株式取得の届出要否Q&A','個別の論点・適用関係',base+'kigyoketsugo/qa/kabutodokedeyouhi.html'],['主要な企業結合事例','全年度の公式索引',base+'jirei/index.html'],['経済分析を行った公表事例','公取委の論点別索引',base+'toukeishiryo/keizaibunseki/']];
const aliases = new Map(legacyCases.map(c => [c.id, [c.name, c.market, c.keywords].join(' ')]));
const cases = g.AtlasCatalog.map(c => ({...c, keywords: aliases.get(c.id) || ''}));
const schemes = [...new Set(cases.map(c => c.scheme).filter(Boolean))].sort((a,b) => a.localeCompare(b,'ja'));
const api = {cases, links, types:Object.values(type), methods:Object.values(method), schemes, coverage:g.AtlasCoverage};g.AtlasData=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
