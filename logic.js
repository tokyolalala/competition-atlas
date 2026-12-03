(function(g){
const norm=x=>String(x??'').normalize('NFKC').toLowerCase().replace(/[・･]/g,'');
const searchable = new WeakMap();
function filter(cases, f = {}) {
  const words = norm(f.q).trim().split(/\s+/).filter(Boolean);
  return cases.filter(c => {
    if ((f.year && Number(f.year) !== c.year) || (f.type && !c.types.includes(f.type))
      || (f.scheme && c.scheme !== f.scheme) || (f.method && !c.methods.includes(f.method))
      || (f.remedy && c.remedy !== true) || (f.saved && !f.saved.includes(c.id))) return false;
    if (!words.length) return true;
    if (!searchable.has(c)) {
      searchable.set(c, norm([c.name, c.market, c.scheme, c.keywords, ...c.types, ...c.methods,
        c.remedy ? '問題解消措置' : '', c.yearLabel, c.year, c.body].join(' ')));
    }
    return words.every(word => searchable.get(c).includes(word));
  }).sort((a,b) => b.year - a.year || a.number - b.number);
}
function number(s,max=Infinity){if(s===null||s===undefined||String(s).trim()==='')return null;const t=String(s).trim();if(!/^\d+(?:\.\d+)?$/.test(t))return null;const n=Number(t);return Number.isFinite(n)&&n>=0&&n<=max?n:null;}
function filing({deal,a,b,pre,post,same,exception='unknown'}){if(!['stock','merger','transfer'].includes(deal))return {status:'invalid',checks:[]};const A=number(a),B=number(b),p=number(pre,100),q=number(post,100);if(A===null||B===null||deal==='stock'&&(p===null||q===null||q<p))return {status:'invalid',checks:[]};const stock=deal==='stock';const turnover=stock?A>200&&B>50:A>200&&B>50||B>200&&A>50;const cross20=stock&&p<=20&&q>20,cross50=stock&&p<=50&&q>50;const checks=stock?[[A>200,'取得側の国内売上高合計額が200億円超'],[B>50,'発行会社及び子会社の国内売上高合計が50億円超'],[cross20||cross50,'議決権保有割合が20%又は50%を新たに超える']]:[[turnover,'一方が200億円超、他方が50億円超'],[same==='no'?true:same==='yes'?false:null,'異なる企業結合集団に属する']];if(exception!=='no')return {status:'hold',checks,cross20,cross50};if(!turnover||stock&&!(cross20||cross50)||!stock&&same==='yes')return {status:'no',checks,cross20,cross50};if(!stock&&same!=='no')return {status:'hold',checks};return {status:'yes',checks,cross20,cross50};}
function safeHarbor(after,delta){return after<=1500||after<=2500&&delta<=250||after>2500&&delta<=150;}
function hhi(a,b,others){const parts=String(others??'').trim()===''?[]:String(others).trim().split(/[,、，]/);const shares=[a,b,...parts].map(x=>number(x,100));if(shares.some(x=>x===null))return {valid:false,total:null};const total=shares.reduce((x,y)=>x+y,0);if(Math.abs(total-100)>1e-7)return {valid:false,total};const round=x=>Math.round(x*1e8)/1e8;const before=round(shares.reduce((x,y)=>x+y*y,0)),delta=round(2*shares[0]*shares[1]),after=round(before+delta);return {valid:true,total,before,after,delta,safe:safeHarbor(after,delta),shares:[round(shares[0]+shares[1]),...shares.slice(2)]};}
const api={filter,filing,hhi,safeHarbor};g.AtlasLogic=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
