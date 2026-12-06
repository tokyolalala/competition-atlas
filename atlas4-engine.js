(function(root){'use strict';
const norm=x=>String(x??'').normalize('NFKC').toLowerCase().replace(/\s+/g,'');
const terms=q=>String(q??'').normalize('NFKC').trim().split(/\s+/).filter(Boolean).map(norm);
const has=(str,q)=>terms(q).every(t=>norm(str).includes(t));
function select(c,p={}){
 if(p.year&&c.year!==p.year)return null;
 const valid=c.findings.filter(f=>(!p.topic||f.topic===p.topic)&&(!p.status||f.status===p.status));
 let markets=c.markets.filter(m=>has(m.product,p.product)&&has(m.geo,p.geo));
 if(p.product||p.geo){if(!markets.length)return null;if(p.topic||p.status){markets=markets.filter(m=>valid.some(f=>f.market===m.id));if(!markets.length)return null;}}
 const findings=(p.product||p.geo)?valid.filter(f=>markets.some(m=>m.id===f.market)):valid;
 if((p.topic||p.status)&&!findings.length)return null;
 const pages=(c.pages||[]).filter(x=>has(x.text,p.q));
 if(p.mode==='text'&&!pages.length)return null;
 if(p.q&&p.mode!=='text'&&!has([c.title,c.aliases,...c.markets.map(m=>m.product+' '+m.geo),...c.findings.map(f=>f.topic+' '+f.summary)].join(' '),p.q))return null;
 return {case:c,markets,findings,pages:p.q&&p.mode==='text'?pages:[]};
}
const safeURL=x=>{try{const u=new URL(x);return u.protocol==='https:'&&/(^|\.)jftc\.go\.jp$/i.test(u.hostname)?u.href:''}catch{return ''}};
function validate(d){if(!Array.isArray(d))throw Error('配列形式が必要です');let ids=new Set;for(const c of d){if(!c||typeof c.id!=='string'||!c.id||ids.has(c.id)||typeof c.title!=='string'||typeof c.year!=='string'||!Array.isArray(c.markets)||!Array.isArray(c.findings)||!Array.isArray(c.pages))throw Error('案件形式またはIDが不正');ids.add(c.id);for(const p of c.pages){if(typeof p.text!=='string'||!safeURL(p.url)||!Number.isInteger(p.page)||p.page<1)throw Error('原典ページ形式が不正');}for(const m of c.markets){if(typeof m.id!=='string'||typeof m.product!=='string'||typeof m.geo!=='string'||!safeURL(m.url))throw Error('市場形式が不正');}for(const f of c.findings){if(typeof f.topic!=='string'||typeof f.summary!=='string'||!['positive','negative','limited','conditional','claim','mention','unknown'].includes(f.status)||!safeURL(f.url)||typeof f.locator!=='string'||(f.market!=null&&!c.markets.some(m=>m.id===f.market)))throw Error('評価形式が不正');}}
return d;}
function merge(base,imported){validate(imported);const a=new Map(base.map(c=>[c.id,c]));for(const c of imported){const old=a.get(c.id);if(old){a.set(c.id,{...old,pages:c.pages.length?c.pages:old.pages,textStatus:c.pages.length?c.textStatus:old.textStatus});}else{a.set(c.id,{...c,markets:[],findings:[],textStatus:'unreviewed'});}}return [...a.values()];}
const api={norm,terms,has,select,safeURL,validate,merge}; if(typeof module!=='undefined')module.exports=api;else root.Atlas4=api;
})(typeof window==='undefined'?globalThis:window);
