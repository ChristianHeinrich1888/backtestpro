import { useState, useMemo, useCallback, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import _ from "lodash";

const BASE_A=[
{t:"VWCE.DE",n:"Vanguard FTSE All-World",c:"Global",r:0.083,v:0.154,cl:"#3b82f6"},
{t:"WELT0A.DE",n:"L&G Gerd Kommer Multifactor (Acc)",c:"Global",r:0.09,v:0.147,cl:"#06b6d4"},
{t:"WELT0B.DE",n:"L&G Gerd Kommer Multifactor (Dist)",c:"Global",r:0.09,v:0.147,cl:"#0891b2"},
{t:"IUSN.DE",n:"iShares World Small Cap",c:"Small Cap",r:.112,v:.179,cl:"#f59e0b"},
{t:"IUSQ.DE",n:"iShares MSCI ACWI",c:"Global",r:0.083,v:0.154,cl:"#8b5cf6"},
{t:"EQQQ.DE",n:"Invesco EQQQ Nasdaq-100",c:"US Tech",r:.145,v:.2,cl:"#00d4aa"},
{t:"XDEM.DE",n:"Xtrackers Momentum",c:"Faktor",r:.12,v:.159,cl:"#ec4899"},
{t:"XDEQ.DE",n:"Xtrackers Quality",c:"Faktor",r:.113,v:.144,cl:"#14b8a6"},
{t:"XDEV.DE",n:"Xtrackers Value",c:"Faktor",r:.077,v:.154,cl:"#f97316"},
{t:"XDEB.DE",n:"Xtrackers Min Vol",c:"Faktor",r:.082,v:.111,cl:"#84cc16"},
{t:"EUNM.DE",n:"iShares MSCI EM IMI",c:"Emerging",r:.113,v:.207,cl:"#eab308"},
{t:"MEUD.PA",n:"Amundi MSCI Europe",c:"Europa",r:.058,v:.165,cl:"#0ea5e9"},
{t:"BTC-USD",n:"Bitcoin",c:"Crypto",r:.65,v:.72,cl:"#f7931a"},
{t:"WLDS.L",n:"iShares World SRI",c:"ESG",r:.091,v:.142,cl:"#22d3ee"},
{t:"HMWO.L",n:"HSBC MSCI World",c:"Global",r:0.09,v:0.153,cl:"#a78bfa"},
{t:"LYMS.DE",n:"Amundi MSCI World",c:"Global",r:0.09,v:0.153,cl:"#10b981"},
{t:"EUNA.DE",n:"iShares Global Agg Bond",c:"Bonds",r:.018,v:.048,cl:"#6b7280"},
{t:"IQQH.DE",n:"iShares Global Clean Energy",c:"Thema",r:.062,v:.28,cl:"#22c55e"},
{t:"IS3S.DE",n:"iShares MSCI USA SRI",c:"ESG",r:.112,v:.158,cl:"#2563eb"},
{t:"WEBN.DE",n:"Amundi Prime ACW",c:"Global",r:0.083,v:0.154,cl:"#0d9488"},
{t:"2B7K.DE",n:"iShares EUR Corp Bond 1-5yr",c:"Bonds",r:.012,v:.032,cl:"#9ca3af"},
{t:"GLDV.DE",n:"SPDR Div Aristocrats",c:"Dividende",r:.075,v:.14,cl:"#ca8a04"},
{t:"AMEC.PA",n:"Amundi MSCI EM",c:"Emerging",r:.113,v:.207,cl:"#dc2626"},
{t:"IBCL.L",n:"iShares EUR Govt 15-30yr",c:"Bonds",r:.022,v:.125,cl:"#78716c"},
{t:"DBXE.DE",n:"Xtrackers Euro Stoxx 50",c:"Europa",r:.065,v:.178,cl:"#e11d48"},
{t:"DBXD.DE",n:"Xtrackers DAX",c:"Deutschland",r:.072,v:.195,cl:"#b91c1c"},
{t:"JREG.DE",n:"JPM Global Multi-Factor",c:"Faktor",r:.095,v:.152,cl:"#7c3aed"},
{t:"XWEA.DE",n:"Xtrackers AC World ex US",c:"Global ex US",r:.058,v:.155,cl:"#059669"},
{t:"MCWE.DE",n:"Amundi MSCI ACW (IE)",c:"Global",r:0.083,v:0.154,cl:"#7dd3fc"},
{t:"CW8.PA",n:"Amundi MSCI World CW8",c:"Global",r:0.09,v:0.153,cl:"#34d399"},
{t:"SXR1.DE",n:"iShares Edge World MF",c:"Faktor",r:.092,v:.155,cl:"#818cf8"},
{t:"EWG2.DE",n:"Xetra-Gold",c:"Rohstoffe",r:.127,v:.162,cl:"#fbbf24"},
{t:"SPPW.DE",n:"SPDR MSCI ACWI",c:"Global",r:0.083,v:0.154,cl:"#fb923c"},
{t:"ROLL.L",n:"iShares Roll Select Commodity",c:"Rohstoffe",r:.038,v:.145,cl:"#d97706"},
{t:"CAME.PA",n:"Amundi EW Commodity ex-Agri",c:"Rohstoffe",r:.042,v:.155,cl:"#b45309"},
{t:"IGLN.L",n:"iShares Physical Gold",c:"Rohstoffe",r:.127,v:.162,cl:"#fcd34d"},
{t:"ISLN.L",n:"iShares Physical Silver",c:"Rohstoffe",r:.042,v:.255,cl:"#94a3b8"},
{t:"FLEM.DE",n:"Franklin EM Multi-Factor",c:"Emerging",r:.12,v:.207,cl:"#15803d"},
{t:"XEON.DE",n:"Xtrackers EUR Overnight",c:"Geldmarkt",r:.02,v:.003,cl:"#a3a3a3"},
{t:"CSH2.PA",n:"Amundi EUR Overnight",c:"Geldmarkt",r:.02,v:.003,cl:"#737373"},
{t:"JPMQ.DE",n:"JPM EUR Ultra-Short",c:"Geldmarkt",r:.022,v:.005,cl:"#525252"},
{t:"XFFE.DE",n:"Xtrackers USD Overnight EUR Hdg",c:"Geldmarkt",r:.025,v:.004,cl:"#8b8b8b"},
{t:"IBCE.DE",n:"iShares Treasury 1-3yr EUR Hdg",c:"US Bonds",r:.018,v:.015,cl:"#60a5fa"},
{t:"CBU7.DE",n:"iShares Treasury 3-7yr EUR Hdg",c:"US Bonds",r:.022,v:.04,cl:"#3b82f6"},
{t:"DTLH.DE",n:"iShares Treasury 7-10yr EUR Hdg",c:"US Bonds",r:.025,v:.065,cl:"#2563eb"},
{t:"DTLE.DE",n:"iShares Treasury 20+yr EUR Hdg",c:"US Bonds",r:.028,v:.14,cl:"#1d4ed8"},
{t:"IBTM.DE",n:"iShares USD Treasury EUR Hdg",c:"US Bonds",r:.024,v:.055,cl:"#1e40af"},
{t:"U13H.DE",n:"Amundi US Treasury 1-3yr EUR Hdg",c:"US Bonds",r:.017,v:.014,cl:"#93c5fd"},
{t:"IGTH.DE",n:"iShares USD TIPS EUR Hdg",c:"US Bonds",r:.02,v:.05,cl:"#7dd3fc"},
{t:"GCVB.L",n:"SPDR Global Convertible EUR Hdg",c:"Convertibles",r:.045,v:.1,cl:"#a78bfa"},
{t:"TLT5.L",n:"5x Long 20+yr Treasury",c:"Lev Bonds",r:.04,v:.7,cl:"#7c3aed"},
{t:"3TYL.L",n:"3x Long Treasury 10Y",c:"Lev Bonds",r:.03,v:.42,cl:"#6d28d9"},
{t:"3TYS.L",n:"3x Short Treasury 10Y",c:"Lev Bonds",r:-.02,v:.42,cl:"#c084fc"},
{t:"EFRN.DE",n:"iShares EUR Float Rate Bond",c:"Float Rate",r:.02,v:.008,cl:"#a1a1aa"},
{t:"FLOT.DE",n:"iShares USD Float Rate EUR Hdg",c:"Float Rate",r:.025,v:.012,cl:"#71717a"},
{t:"EMBS.DE",n:"L&G EM Govt Bond 0-5yr EUR Hdg",c:"EM Bonds",r:.04,v:.065,cl:"#f472b6"},
{t:"DBXI.DE",n:"Xtrackers Global Infl-Linked EUR Hdg",c:"Infl Bonds",r:.022,v:.055,cl:"#fb7185"},
{t:"XHYE.DE",n:"Xtrackers USD HY Corp EUR Hdg",c:"High Yield",r:.045,v:.095,cl:"#e11d48"},
{t:"WSML.L",n:"iShares World SC SRI",c:"ESG SC",r:.082,v:.19,cl:"#d946ef"},
];
// Eigene Assets werden zur Laufzeit ergänzt (siehe setCustomAssets)
let A=BASE_A;
// Eigene Einträge mit dem Ticker eines eingebauten Assets ersetzen dieses (bearbeitete Standardwerte/Kurse)
const BASE_T=new Set(BASE_A.map(a=>a.t));
const isOverride=a=>!!a?.custom&&BASE_T.has(a.t);
const setCustomAssets=list=>{const prep=a=>a.h?{...a,hFirst:Object.keys(a.h).sort()[0]}:a;
  const ov=Object.fromEntries(list.filter(a=>BASE_T.has(a.t)).map(a=>[a.t,prep(a)]));
  A=[...BASE_A.map(b=>ov[b.t]||b),...list.filter(a=>!BASE_T.has(a.t)).map(prep)];};
// CSV mit Kursen einlesen (Yahoo, Investing.com, onvista, eigene Listen): Datum + Kurs je Zeile.
// Ergebnis: Monatsrenditen {"YYYY-MM": r} aus dem jeweils letzten Kurs des Monats.
// Zahlenformat wird für die ganze Spalte bestimmt ("de": 1.234,56 · "en": 1,234.56),
// damit z. B. "23,456" nicht je Zeile anders gelesen wird.
function numLocale(vals,sep){let de=0,en=0;
  for(let x of vals){x=String(x).trim().replace(/["'\s€$%]/g,"");const lc=x.lastIndexOf(","),ld=x.lastIndexOf(".");
    if(lc>-1&&ld>-1){lc>ld?de++:en++;continue;}
    if(lc>-1&&!/,\d{3}$/.test(x))de++;
    if(ld>-1&&!/\.\d{3}$/.test(x))en++;}
  return de>en?"de":en>de?"en":(sep===";"?"de":"en");}
function parseNum(x,loc){x=String(x).trim().replace(/["'\s€$%]/g,"");if(!x)return NaN;
  x=loc==="de"?x.replace(/\./g,"").replace(",","."):x.replace(/,/g,"");
  return /^-?\d+(\.\d+)?$/.test(x)?parseFloat(x):NaN;}
// Datumsformat ebenfalls für die ganze Spalte (Tag/Monat vs. Monat/Tag bei "03/04/2020")
function dateOrder(vals,sep){let dm=0,md=0;for(const v of vals){const m=String(v).trim().replace(/"/g,"").match(/^(\d{1,2})\/(\d{1,2})\/\d{4}/);if(!m)continue;if(+m[1]>12)dm++;if(+m[2]>12)md++;}
  return dm>md?"dm":md>dm?"md":(sep===";"?"dm":"md");}
function parseDate(x,ord="dm"){x=String(x).trim().replace(/"/g,"");let m;
  if((m=x.match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/)))return[+m[1],+m[2],+(m[3]||28)];
  if((m=x.match(/^(\d{1,2})\.(\d{1,2})\.(\d{2,4})/)))return[+m[3]<100?2000+ +m[3]:+m[3],+m[2],+m[1]];
  if((m=x.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/)))return ord==="dm"?[+m[3],+m[2],+m[1]]:[+m[3],+m[1],+m[2]];
  if((m=x.match(/^(\d{1,2})\/(\d{4})$/)))return[+m[2],+m[1],28];
  // Monatsnamen (MSCI-, Stoxx- und andere Exporte): "Dec 29, 1978", "29 Dec 1978", "29. Dez. 2020", "Dez 2020"
  const mi=w=>{w=w.toLowerCase().replace(/\./g,"").replace("ä","a");const n=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],d=["jan","feb","mar","apr","mai","jun","jul","aug","sep","okt","nov","dez"];
    let i=n.findIndex(k=>w.startsWith(k));if(i<0)i=d.findIndex(k=>w.startsWith(k));return i<0?0:i+1;};
  if((m=x.match(/^([A-Za-zäÄ]{3,9})\.?\s+(\d{1,2}),?\s+(\d{4})/))&&mi(m[1]))return[+m[3],mi(m[1]),+m[2]];
  if((m=x.match(/^(\d{1,2})\.?[\s-]+([A-Za-zäÄ]{3,9})\.?[\s-]+(\d{4})/))&&mi(m[2]))return[+m[3],mi(m[2]),+m[1]];
  if((m=x.match(/^([A-Za-zäÄ]{3,9})\.?[\s-]+(\d{4})$/))&&mi(m[1]))return[+m[2],mi(m[1]),28];
  return null;}
// Spalten aufteilen, Anführungszeichen beachten ("1,23" bei Komma als Trenner)
function splitCsv(l,sep){const out=[];let cur="",q=false;for(const ch of l){if(ch==='"'){q=!q;continue;}if(ch===sep&&!q){out.push(cur);cur="";}else cur+=ch;}out.push(cur);return out;}
function parsePriceCsv(text){
  const lines=text.replace(/^﻿/,"").split(/\r?\n/).filter(l=>l.trim());
  if(lines.length<3)throw new Error("Die Datei enthält zu wenige Zeilen.");
  const sep=[";","\t",","].map(c=>[c,lines.slice(0,5).reduce((n,l)=>n+splitCsv(l,c).length-1,0)]).sort((a,b)=>b[1]-a[1])[0][0];
  const rowsRaw=lines.map(l=>splitCsv(l,sep));
  // Titelzeilen (z. B. bei MSCI-Exporten) überspringen: Daten beginnen in der ersten Zeile mit Datum
  const firstData=rowsRaw.findIndex(r=>parseDate(r[0]));
  if(firstData<0)throw new Error("Kein Datum in der ersten Spalte gefunden.");
  const hasHead=firstData>0;
  const head=(hasHead?rowsRaw[firstData-1]:rowsRaw[0]).map(h=>h.trim().toLowerCase());
  let col=1;
  if(hasHead){const pref=["adj close","adj. close","schlusskurs","schluss","close","zuletzt","kurs","price","preis","nav","value","wert"];
    for(const p of pref){const i=head.findIndex(h=>h===p||h.startsWith(p));if(i>0){col=i;break;}}}
  const body=rowsRaw.slice(firstData);
  const loc=numLocale(body.map(c=>c[col]||""),sep),dord=dateOrder(body.map(c=>c[0]),sep);
  const byMonth={};let rows=0;
  for(const c of body){const d=parseDate(c[0],dord);const v=parseNum(c[col]||"",loc);
    if(!d||!(v>0))continue;rows++;const k=d[0]+"-"+String(d[1]).padStart(2,"0");
    const ord=d[0]*400+d[1]*32+d[2];if(!byMonth[k]||ord>=byMonth[k].o)byMonth[k]={o:ord,v};}
  const keys=Object.keys(byMonth).sort();
  if(keys.length<13)throw new Error("Zu wenige Monate erkannt ("+keys.length+"). Erwartet wird je Zeile: Datum und Kurs.");
  const h={};for(let i=1;i<keys.length;i++){const r=byMonth[keys[i]].v/byMonth[keys[i-1]].v-1;
    if(r>2||r<-.8)throw new Error(`Unplausibler Sprung im ${keys[i]}: ${byMonth[keys[i-1]].v} → ${byMonth[keys[i]].v}. Bitte Datei oder Zahlenformat prüfen.`);
    h[keys[i]]=Math.round(r*1e6)/1e6;}
  const rs=Object.values(h),mean=rs.reduce((a,b)=>a+b,0)/rs.length,sd=Math.sqrt(rs.reduce((a,b)=>a+(b-mean)**2,0)/(rs.length-1));
  const tot=byMonth[keys[keys.length-1]].v/byMonth[keys[0]].v,yrs=(keys.length-1)/12;
  return{h,rows,first:keys[1],last:keys[keys.length-1],months:rs.length,cagr:Math.pow(tot,1/yrs)-1,vol:sd*Math.sqrt(12),col:hasHead?head[col]:"Spalte "+(col+1),loc};}
// Ab wann ein Asset im Backtest Renditen liefert (null = über den ganzen Zeitraum simuliert)
const startOf=a=>a?.h?(a.hFirst||Object.keys(a.h).sort()[0]):a?.since?String(a.since):a?.c==="Crypto"?"2011":null;
const cats=()=>[...new Set(A.map(a=>a.c))].sort();
const tags=()=>[...new Set(A.map(a=>a.g||a.c))].sort((x,y)=>x.localeCompare(y,"de"));
const CUSTOM_KEY="bt-custom-assets",CUSTOM_API="gate.php?api=assets";
const ASSET_COLORS=["#f97316","#84cc16","#14b8a6","#a855f7","#ec4899","#eab308","#0ea5e9","#ef4444"];
const getA=t=>A.find(a=>a.t===t);
const REBAL={none:{l:"Kein",m:0},monthly:{l:"Mon.",m:1},quarterly:{l:"Quartal",m:3},semi:{l:"½ Jahr",m:6},annual:{l:"Jährl.",m:12}};
const RULES={none:{l:"Keine"},oddEven:{l:"Gerade/Ungerade"},cycle4:{l:"4-Jahres-Zyklus"},halfYear:{l:"Halbjahr"},quarter:{l:"Quartale"},months:{l:"Monate Cash"}};

function sRNG(s){s=s||1;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646;};}
function bm(rng){let u=0,v=0;while(!u)u=rng();while(!v)v=rng();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}

function genR(ast,months,sY){
  const mu=ast.r/12,sig=ast.v/Math.sqrt(12),rng=sRNG((ast.t.split("").reduce((a,c,i)=>a+c.charCodeAt(0)*(i+1),0)+sY*7)%2147483647||123);
  const isG=ast.t.includes("EWG2")||ast.t.includes("IGLN"),isSi=ast.t.includes("ISLN"),isCr=ast.c==="Crypto",isCo=ast.c==="Rohstoffe",isBo=ast.c==="Bonds"||ast.c==="US Bonds",isMM=ast.c==="Geldmarkt"||ast.c==="Float Rate";
  const isLB=ast.c==="Lev Bonds",isSh=ast.t.includes("3TYS"),isUB=ast.c==="US Bonds";
  const isL=ast.t.includes("DTLE")||ast.t.includes("20+"),isM=ast.t.includes("DTLH"),isS=ast.t.includes("IBCE")||ast.t.includes("U13H");
  return Array.from({length:months},(_,i)=>{
    let r=mu+sig*bm(rng);const Y=sY+Math.floor(i/12),mo=i%12;
    if(ast.h){const k=Y+"-"+String(mo+1).padStart(2,"0");if(k in ast.h)return ast.h[k];if(k<ast.hFirst)return 0;}
    if(ast.since&&Y<ast.since)return 0;
    if(isCr&&Y<2011)return 0;
    if(isMM)return Y<2003?.0035:Y<2009?.003:Y<2022?.0001:Y>=2023?.003:.001;
    if(isLB){if(isSh)r=-r;if(Y===2008&&mo>=6)r+=isSh?-.04:.04;if(Y===2020&&mo>=1&&mo<=3)r+=isSh?-.05:.05;if(Y===2022)r+=isSh?.04:-.04;return r;}
    if(isUB){const d=isL?3:isM?1.5:isS?.3:1;if(Y===2008&&mo>=6)r+=.015*d;if(Y===2020&&mo>=1&&mo<=3)r+=.02*d;if(Y===2022)r-=.018*d;return r;}
    if(Y===2008&&mo>=6)r+=isG?.015:isCo?-.06:isBo?.012:isCr?-.02:-.055;
    if((Y===2000&&mo>=2)||Y===2001||(Y===2002&&mo<=9))r+=isG?.008:isCo?-.005:isBo?.006:-.018;
    if(Y===1999)r+=isG?-.003:isCo?.004:isBo?-.002:.012;
    if(Y===2020&&mo>=1&&mo<=3)r+=isG?-.01:isCo?-.09:isBo?.01:isCr?-.12:-.07;
    if(Y===2020&&mo>=4)r+=isG?.03:isCr?.08:isCo?.05:.04;
    if(Y===2021&&isCr)r+=.04;
    if(Y===2022&&mo<=9)r+=isCo?(mo<=3?.03:-.02):isBo?-.015:isCr?-.04:-.02;
    return r;
  });
}

function getAlloc(rule,m,sY,def,res){
  if(!rule||rule.type==="none")return def;
  const yr=sY+Math.floor(m/12),mo=m%12;
  if(rule.type==="oddEven"&&yr%2===0&&rule.alt)return res(rule.alt)||def;
  if(rule.type==="cycle4"){const k="y"+(yr%4);if(rule[k])return res(rule[k])||def;}
  if(rule.type==="halfYear"&&mo>=6&&rule.alt)return res(rule.alt)||def;
  if(rule.type==="quarter"){const k="q"+(Math.floor(mo/3)+1);if(rule[k])return res(rule[k])||def;}
  if(rule.type==="months"&&rule.cm?.includes(mo))return null;
  return def;
}

// Steuersatz in % je Wertpapier: eigener Wert (Feld tax) oder Standard: Aktien-ETFs 18,46 % (26,375 % mit 30 % Teilfreistellung),
// Anleihen/Geldmarkt/Rohstoffe 26,375 %, physisches Gold und Krypto 0 % (nach einem Jahr Haltedauer steuerfrei)
const NON_EQ=new Set(["Bonds","US Bonds","EM Bonds","Infl Bonds","Lev Bonds","High Yield","Float Rate","Geldmarkt","Convertibles","Rohstoffe"]);
const taxOf=a=>{if(!a)return 26.375;if(a.tax!=null&&a.tax!=="")return +a.tax;const n=a.n||"";if(a.c==="Crypto"||(/gold/i.test(n)&&!/miner|producer|minen/i.test(n)))return 0;
  return NON_EQ.has(a.c)?26.375:18.46;};
// Kategorien ohne Aktien-Teilfreistellung (Anleihen, Geldmarkt, Rohstoffe): voller Satz
const tagOf=a=>a?.g||a?.c||"";

function sim(allocs,sY,eY,init,mo,cache,reb="none",rule=null,tx=null){
  const months=(eY-sY+1)*12,rebM=REBAL[reb]?.m||0;
  // Gewichte über 100 % werden anteilig gekürzt; fehlt etwas zu 100 %, bleibt der Rest als Cash liegen
  const norm=arr=>{const s=arr.reduce((x,a)=>x+a.weight,0);const f=s>100?100/s:1;return arr.map(a=>({t:a.ticker,w:a.weight*f/100,l:a.leverage||1}));};
  const cashW=al=>al?Math.max(0,1-al.reduce((x,a)=>x+a.w,0)):1;
  const def=norm(allocs);
  const res=arr=>arr?.length?norm(arr):null;
  const borrow=.04/12;const hist=[];let peak=init;
  // Positionen je Wertpapier: Wert v und Einstandswert b (für die Steuer beim Verkauf)
  const pos={};const lev={};
  const buy=(t,x)=>{if(x<=0)return;const q=pos[t]||(pos[t]={v:0,b:0});q.v+=x;q.b+=x;};
  const rate={};const rateOf=t=>t in rate?rate[t]:(rate[t]=tx?.on?taxOf(getA(t))/100:0);
  const fb=tx?.on?Math.max(0,+tx.fb||0):0;
  let lossPot=0,fbLeft=fb,taxPaid=0;const taxYear={};
  // Steuer auf einen Verkauf: Gewinne zuerst mit Verlusttopf und Freibetrag verrechnen
  const taxOn=(t,sell,st)=>{const q=pos[t];if(!q||q.v<=0||sell<=0)return 0;const r=rateOf(t);if(r<=0)return 0;
    const g=sell*(1-q.b/q.v);if(g<0){st.loss+=-g;return 0;}
    let x=g;const u=Math.min(x,st.loss);x-=u;st.loss-=u;const f=Math.min(x,st.fb);x-=f;st.fb-=f;return x*r;};
  const rebalance=(al,total)=>{
    let T=0,tgt={};
    for(let k=0;k<4;k++){const net=Math.max(0,total-T);tgt={};(al||[]).forEach(a=>{tgt[a.t]=(tgt[a.t]||0)+a.w*net;});
      const st={loss:lossPot,fb:fbLeft};let T2=0;for(const t in pos){const d=pos[t].v-(tgt[t]||0);if(d>0)T2+=taxOn(t,d,st);}
      if(Math.abs(T2-T)<.01){T=T2;break;}T=T2;}
    const net=Math.max(0,total-T);const st={loss:lossPot,fb:fbLeft};let paid=0;
    for(const t in pos){const q=pos[t],g=tgt[t]||0;if(q.v>g){paid+=taxOn(t,q.v-g,st);q.b=q.v>0?q.b*g/q.v:0;q.v=g;}}
    for(const t in tgt){const have=pos[t]?.v||0;if(tgt[t]>have)buy(t,tgt[t]-have);}
    lossPot=st.loss;fbLeft=st.fb;taxPaid+=paid;return net*cashW(al);
  };
  def.forEach(a=>{lev[a.t]=a.l;buy(a.t,a.w*init);});
  let curAlloc=def;
  // Renditen zeitgewichtet: Sparraten zählen nicht als Gewinn (Index startet bei 1)
  let prevVal=init,idx=1,idxPeak=1;
  // Renditebeitrag je Asset und Jahr in Prozentpunkten (Summe = Jahresrendite): Monatsbeitrag × bisheriges Jahreswachstum
  const contrib={},gainSum={};let yG=1;
  let cashBucket=init*cashW(def);
  for(let m=0;m<months;m++){
    if(m%12===0)fbLeft=fb;
    const al=getAlloc(rule,m,sY,def,res);
    (al||[]).forEach(a=>{lev[a.t]=a.l;});
    const total=Object.values(pos).reduce((s,q)=>s+q.v,0)+cashBucket;
    const before=taxPaid;if(m%12===0)yG=1;
    const doRebal=rebM>0&&m>0&&m%rebM===0;
    if(al!==curAlloc||doRebal){
      curAlloc=al;
      cashBucket=rebalance(al,total+mo);
      if(taxPaid>before){const y=sY+Math.floor(m/12);taxYear[y]=(taxYear[y]||0)+taxPaid-before;}
    }else{
      // Sparrate nach Zielgewichten verteilen
      if(!curAlloc){cashBucket+=mo;}
      else{curAlloc.forEach(a=>buy(a.t,mo*a.w));cashBucket+=mo*cashW(curAlloc);}
    }
    const gain={_cash:cashBucket*.002/12,_tax:-(taxPaid-before)};
    cashBucket*=(1+.002/12);
    for(const t in pos){const q=pos[t];if(q.v<=0)continue;const r=(cache[t]||[])[m]||0,l=lev[t]||1;const v0=q.v;q.v*=(1+l*r-(l-1)*borrow);if(q.v<0)q.v=0;gain[t]=q.v-v0;}
    let val=Object.values(pos).reduce((s,q)=>s+q.v,0)+cashBucket;
    if(val<0)val=0;peak=Math.max(peak,val);
    const base=prevVal+mo,r=base>0?val/base-1:0;
    if(base>0){const y=sY+Math.floor(m/12),cy=contrib[y]||(contrib[y]={});for(const k in gain)if(gain[k])cy[k]=(cy[k]||0)+gain[k]/base*yG;}
    for(const k in gain)if(gain[k])gainSum[k]=(gainSum[k]||0)+gain[k];
    yG*=1+r;idx*=1+r;idxPeak=Math.max(idxPeak,idx);prevVal=val;
    hist.push({date:new Date(sY,m,1),value:val,ret:r,idx,drawdown:idxPeak>0?(idx-idxPeak)/idxPeak:0});
  }
  const val=hist.length?hist[hist.length-1].value:init;
  const ti=init+mo*months,yrs=eY-sY+1,lastIdx=hist.length?hist[hist.length-1].idx:1,cagr=lastIdx>0?Math.pow(lastIdx,1/yrs)-1:-1;
  const rets=hist.map(h=>h.ret);
  const avg=_.mean(rets)||0,vol=Math.sqrt(_.meanBy(rets,r=>(r-avg)**2)||0)*Math.sqrt(12);
  const neg=rets.filter(r=>r<0),dv=neg.length?Math.sqrt(_.meanBy(neg,r=>r**2))*Math.sqrt(12):0;
  const maxDD=_.min(hist.map(h=>h.drawdown))||0;
  const yearly=[];for(let y=0;y<yrs;y++){let c=1;for(let i=y*12;i<Math.min((y+1)*12,months);i++)c*=1+hist[i].ret;yearly.push({year:sY+y,return:c-1});}
  return{hist,yearly,taxYear,contrib,gainSum,metrics:{taxPaid,cagr,vol,sharpe:vol>0?(cagr-.02)/vol:0,sortino:dv>0?(cagr-.02)/dv:0,calmar:maxDD<0?cagr/Math.abs(maxDD):0,maxDD,endVal:val,invested:ti,profit:val-ti}};
}

function optimize(assets,sY,eY,init,monthly,mode,reb,useLev=true,constraints=null,iters=6000){
  const months=(eY-sY+1)*12,n=assets.length,yrs=eY-sY+1;
  const rets=assets.map(a=>genR(a,months,sY));
  const borrow=.04/12,levOpts=useLev?[1,2,3]:[1],rebM=REBAL[reb]?.m||0;
  const cons=constraints||assets.map(()=>({min:0,max:100}));
  const seed=assets.reduce((s,a,i)=>s+a.t.split("").reduce((x,c)=>x+c.charCodeAt(0),0)*(i+1),0)+sY*7+eY*13+init+monthly;
  const rng=sRNG(seed%2147483647||123);
  let bestW=null,bestL=null,bestS=-Infinity,bestM=null;
  for(let it=0;it<iters;it++){
    // Generate constrained weights (integer %)
    const raw=assets.map(()=>-Math.log(1-rng()*.9999)),rs=raw.reduce((s,v)=>s+v,0);
    let tw=raw.map((v,i)=>Math.max(cons[i].min,Math.min(cons[i].max,Math.round(v/rs*100))));
    const ws=tw.reduce((s,v)=>s+v,0);
    if(ws===0)continue;
    if(ws!==100){const sc=100/ws;tw=tw.map((v,i)=>Math.max(cons[i].min,Math.min(cons[i].max,Math.round(v*sc))));const d=100-tw.reduce((s,v)=>s+v,0);tw[0]+=d;}
    if(tw.some((w,i)=>w<cons[i].min||w>cons[i].max)||tw.some(w=>w<0))continue;
    const lv=assets.map(()=>levOpts[Math.floor(rng()*levOpts.length)]);
    // Run identical simulation as sim()
    const wf=tw.map(w=>w/100);
    let val=init,peak=val,maxDD=0,twr=1,tPeak=1;
    const mrets=[];
    for(let m=0;m<months;m++){
      val+=monthly;const prev=val;
      let mr=0;for(let a=0;a<n;a++){const r=rets[a][m]||0;mr+=wf[a]*(lv[a]*r-(lv[a]-1)*borrow);}
      val*=(1+mr);
      if(val<0)val=0;
      peak=Math.max(peak,val);
      mrets.push(prev>0?val/prev-1:0);twr*=prev>0?val/prev:1;tPeak=Math.max(tPeak,twr);
      const dd=tPeak>0?(twr-tPeak)/tPeak:0;
      if(dd<maxDD)maxDD=dd;
    }
    const cagr=twr>0?Math.pow(twr,1/yrs)-1:-1;
    const avg=_.mean(mrets)||0,vol=Math.sqrt(_.meanBy(mrets,r=>(r-avg)**2)||0)*Math.sqrt(12);
    const score=mode==="maxReturn"?cagr:mode==="minDrawdown"?maxDD:vol>0?(cagr-.02)/vol:0;
    if(score>bestS){bestS=score;bestW=[...tw];bestL=[...lv];bestM={cagr,vol,maxDD,sharpe:vol>0?(cagr-.02)/vol:0,endVal:val};}
  }
  if(!bestW)bestW=assets.map(()=>Math.round(100/n));
  if(!bestL)bestL=assets.map(()=>1);
  const wSum=bestW.reduce((s,v)=>s+v,0);if(wSum!==100){const d=100-wSum;const mx=bestW.indexOf(Math.max(...bestW));bestW[mx]+=d;}
  return{weights:bestW,leverages:bestL,metrics:bestM||{cagr:0,vol:0,maxDD:0,sharpe:0,endVal:init}};
}

const $=v=>new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(v);
const P=v=>(v*100).toFixed(1)+"%";

const Chart=({datasets,mode})=>{
  const merged={};
  datasets.forEach(ds=>ds.hist.forEach(h=>{
    const k=h.date.toISOString().slice(0,7);
    if(!merged[k])merged[k]={date:k};
    merged[k][ds.name]=mode==="dd"?h.drawdown*100:h.value;
  }));
  const data=Object.values(merged).sort((a,b)=>a.date.localeCompare(b.date));
  const f=v=>new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(v);
  return(
  <ResponsiveContainer width="100%" height={320}>
  <LineChart data={data} margin={{top:5,right:5,bottom:5,left:5}}>
  <XAxis dataKey="date" tick={{fontSize:9,fill:"var(--c5a6488)"}} tickFormatter={v=>v.slice(0,4)} interval={Math.floor(data.length/8)}/>
  <YAxis tick={{fontSize:9,fill:"var(--c5a6488)"}} tickFormatter={v=>mode==="dd"?v.toFixed(0)+"%":v>=1e3?(v/1e3).toFixed(0)+"k":v.toFixed(0)} width={48}/>
  <Tooltip contentStyle={{background:"var(--c0d1225)",border:"1px solid var(--c1e2844)",borderRadius:8,fontSize:11}} formatter={(v,n)=>[mode==="dd"?v.toFixed(1)+"%":f(v),n]}/>
  {datasets.map(ds=><Line key={ds.name} type="monotone" dataKey={ds.name} stroke={ds.color} dot={false} strokeWidth={2}/>)}
  </LineChart>
  </ResponsiveContainer>);
};


function TaxInput({asset,onSet}){
  const cur=String(taxOf(asset)).replace(".",",");const [v,setV]=useState(cur);useEffect(()=>setV(cur),[cur]);
  return <label title={asset.n} style={{display:"flex",alignItems:"center",gap:4,fontSize:10,color:"var(--c9aa1bd)",maxWidth:220}}>
  <span style={{width:5,height:5,borderRadius:"50%",background:asset.cl,flexShrink:0}}/><span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{asset.n}</span>
  <input inputMode="decimal" aria-label={"Steuersatz "+asset.n} value={v} onChange={e=>setV(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")e.currentTarget.blur();}} onBlur={()=>{const n=parseFloat(v.replace(",","."));if(isNaN(n)||n<0||n>60){setV(cur);return;}if(String(n).replace(".",",")!==cur)onSet(n);}} style={{width:50,background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:5,padding:"2px 5px",color:"var(--ce0e4f0)",fontSize:10,fontFamily:"monospace",outline:"none",textAlign:"right"}}/>%</label>;
}

function TagRow({name,count,onRename}){
  const [v,setV]=useState(name);useEffect(()=>setV(name),[name]);
  return <div style={{display:"flex",alignItems:"center",gap:6}}>
  <input value={v} onChange={e=>setV(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")e.currentTarget.blur();if(e.key==="Escape"){setV(name);}}} onBlur={()=>{if(v.trim()&&v!==name)onRename(v);else setV(name);}} style={{flex:1,minWidth:0,background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:5,padding:"3px 7px",color:"var(--ce0e4f0)",fontSize:11,outline:"none"}}/>
  <span style={{fontSize:9,color:"var(--c4a5270)",width:44,textAlign:"right"}}>{count} {count===1?"Asset":"Assets"}</span></div>;
}

export default function App(){
  const [pfs,setPfs]=useState([
    {id:"p1",name:"Multi-Faktor",color:"#3b82f6",allocs:[
      {ticker:"XDEM.DE",weight:17,leverage:1},{ticker:"XDEQ.DE",weight:17,leverage:1},
      {ticker:"IUSN.DE",weight:17,leverage:1},{ticker:"XDEB.DE",weight:17,leverage:1},
      {ticker:"XDEV.DE",weight:16,leverage:1},{ticker:"EUNM.DE",weight:16,leverage:1}],rule:null},
    {id:"p2",name:"ACWI Benchmark",color:"#ef4444",allocs:[
      {ticker:"IUSQ.DE",weight:100,leverage:1}],rule:null}]);
  const PR0={sY:1998,eY:2025,init:10000,mo:200,reb:"annual",tax:true,fb:1000};
  const [pr,setPr]=useState(PR0);
  const [act,setAct]=useState("p1");
  const [cm,setCm]=useState("value");
  const [sq,setSq]=useState("");
  const [cf,setCf]=useState("Alle");
  const [tab,setTab]=useState("overview");
  const [optMode,setOptMode]=useState("maxSharpe");
  const [optLev,setOptLev]=useState(true);
  const [opting,setOpting]=useState(false);
  const [optRes,setOptRes]=useState(null);
  const [showSave,setShowSave]=useState(false);
  const [saveName,setSaveName]=useState("");
  const [saveMsg,setSaveMsg]=useState("");
  const [savedList,setSavedList]=useState([]);
  const pf=pfs.find(p=>p.id===act);

  // Eigene Assets: auf dem Server gespeichert (gleich auf allen Geräten), lokal als Zwischenspeicher
  const [custom,setCustom]=useState(()=>{try{const l=JSON.parse(localStorage.getItem(CUSTOM_KEY)||"[]");setCustomAssets(l);return l;}catch(e){return[];}});
  const [showAdd,setShowAdd]=useState(false);
  const [tagEdit,setTagEdit]=useState(false);
  const [renaming,setRenaming]=useState(null);
  const [yv,setYv]=useState("contrib");
  const [theme,setTheme]=useState(()=>{try{return localStorage.getItem("bt-theme")||"dark";}catch(e){return"dark";}});
  useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem("bt-theme",theme);}catch(e){}},[theme]);
  const emptyForm={t:"",n:"",c:"",r:"",v:"",since:"",cl:ASSET_COLORS[0],edit:null,base:false,h:null,hInfo:"",g:"",tax:""};
  const [form,setForm]=useState(emptyForm);
  const [formErr,setFormErr]=useState("");
  const [syncMsg,setSyncMsg]=useState("");
  const applyCustom=list=>{setCustomAssets(list);setCustom(list);try{localStorage.setItem(CUSTOM_KEY,JSON.stringify(list));}catch(e){}};
  useEffect(()=>{(async()=>{try{const r=await fetch(CUSTOM_API,{cache:"no-store"});if(!r.ok)return;const l=await r.json();if(Array.isArray(l))applyCustom(l);}catch(e){}})();},[]);
  const storeCustom=async list=>{applyCustom(list);try{const r=await fetch(CUSTOM_API,{method:"POST",headers:{"Content-Type":"application/json","X-Backtest":"1"},body:JSON.stringify(list)});setSyncMsg(r.ok?"":"Nur in diesem Browser gespeichert (Server nicht erreichbar).");}catch(e){setSyncMsg("Nur in diesem Browser gespeichert (Server nicht erreichbar).");}};
  const saveAsset=()=>{
    const t=form.t.trim().toUpperCase(),n=form.n.trim(),c=form.c.trim()||"Eigene",r=parseFloat(String(form.r).replace(",",".")),v=parseFloat(String(form.v).replace(",",".")),since=form.since?parseInt(form.since,10):null;
    if(!t||!/^[A-Z0-9.\-_^:]{1,20}$/.test(t))return setFormErr("Ticker fehlt oder enthält ungültige Zeichen.");
    if(!n)return setFormErr("Bitte einen Namen eingeben.");
    if(isNaN(r)||r<-50||r>200)return setFormErr("Rendite p.a. bitte in % zwischen -50 und 200.");
    if(isNaN(v)||v<0||v>300)return setFormErr("Volatilität bitte in % zwischen 0 und 300.");
    if(since!==null&&(isNaN(since)||since<1900||since>2100))return setFormErr("Verfügbar ab: Jahr zwischen 1900 und 2100.");
    const tax=String(form.tax??"").trim()===""?null:parseFloat(String(form.tax).replace(",","."));
    if(tax!==null&&(isNaN(tax)||tax<0||tax>60))return setFormErr("Steuersatz bitte in % zwischen 0 und 60.");
    const g=String(form.g||"").trim().slice(0,30);
    if(form.edit!==t&&A.some(a=>a.t===t))return setFormErr("Diesen Ticker gibt es schon.");
    const asset={t,n:n.slice(0,80),c:c.slice(0,30),r:r/100,v:v/100,cl:form.cl,custom:true,...(since?{since}:{}),...(g?{g}:{}),...(tax!==null?{tax}:{}),...(form.h?{h:form.h}:{})};
    const list=form.edit&&custom.some(a=>a.t===form.edit)?custom.map(a=>a.t===form.edit?asset:a):[...custom,asset];
    if(form.edit&&form.edit!==t)setPfs(ps=>ps.map(p=>({...p,allocs:p.allocs.map(a=>a.ticker===form.edit?{...a,ticker:t}:a)})));
    storeCustom(list);setForm({...emptyForm,cl:ASSET_COLORS[list.length%ASSET_COLORS.length]});setFormErr("");setShowAdd(false);
  };
  const editAsset=a=>{const ks=a.h?Object.keys(a.h).sort():[];setForm({t:a.t,n:a.n,c:a.c,r:+(a.r*100).toFixed(2),v:+(a.v*100).toFixed(2),since:a.since||"",cl:a.cl,edit:a.t,base:BASE_T.has(a.t),g:a.g||"",tax:a.tax!=null?String(a.tax).replace(".",","):"",h:a.h||null,hInfo:ks.length?`Echte Kurse: ${ks.length} Monate (${ks[0]} bis ${ks[ks.length-1]})`:""});setFormErr("");setShowAdd(true);};
  const onCsv=async e=>{const f=e.target.files?.[0];e.target.value="";if(!f)return;
    try{const p=parsePriceCsv(await f.text());
      setForm(fm=>({...fm,h:p.h,r:+(p.cagr*100).toFixed(2),v:+(p.vol*100).toFixed(2),since:fm.since||+p.first.slice(0,4),
        hInfo:`Echte Kurse: ${p.months} Monate (${p.first} bis ${p.last}), Spalte „${p.col}“, ${(p.cagr*100).toFixed(1)} % p.a., Vol. ${(p.vol*100).toFixed(1)} %`}));setFormErr("");}
    catch(x){setFormErr("CSV nicht lesbar: "+x.message);}};
  // Felder (z. B. Tag, Steuersatz) an mehreren Assets ändern; eingebaute bekommen dafür einen Eintrag mit gleichem Ticker
  const patchAssets=(ts,patch)=>{const list=[...custom];ts.forEach(t=>{const i=list.findIndex(a=>a.t===t);
    if(i>=0)list[i]={...list[i],...patch};else{const b=BASE_A.find(a=>a.t===t);if(b)list.push({...b,...patch,custom:true});}});storeCustom(list);};
  const resetAsset=t=>storeCustom(custom.filter(a=>a.t!==t));
  const removeAsset=t=>{storeCustom(custom.filter(a=>a.t!==t));setPfs(ps=>ps.map(p=>({...p,allocs:p.allocs.filter(a=>a.ticker!==t)})));};

  // Load saved list on mount
  useState(()=>{(async()=>{try{const r=await window.storage?.list("bt:");if(r?.keys)setSavedList(r.keys.map(k=>({key:k,name:k.replace("bt:","")})));}catch(e){}})();});

  const savePf=async()=>{if(!saveName.trim())return;try{await window.storage?.set("bt:"+saveName,JSON.stringify({pfs,pr,act}));setSaveMsg("✓ Gespeichert!");setSaveName("");const r=await window.storage?.list("bt:");if(r?.keys)setSavedList(r.keys.map(k=>({key:k,name:k.replace("bt:","")})));setTimeout(()=>setSaveMsg(""),2000);}catch(e){setSaveMsg("Fehler!");}};
  const loadPf=async(key)=>{try{const r=await window.storage?.get(key);if(r?.value){const d=JSON.parse(r.value);setPfs(d.pfs);setPr({...PR0,...d.pr});setAct(d.act||d.pfs[0]?.id);setSaveMsg("✓ Geladen!");setTimeout(()=>setSaveMsg(""),2000);}}catch(e){}};
  const delPf=async(key)=>{try{await window.storage?.delete(key);setSavedList(s=>s.filter(x=>x.key!==key));}catch(e){}};

  const runOpt=()=>{
    if(!pf||pf.allocs.length<2)return;setOpting(true);setOptRes(null);
    requestAnimationFrame(()=>setTimeout(()=>{try{
      const assets=pf.allocs.map(a=>getA(a.ticker)).filter(Boolean);
      if(assets.length<2){setOpting(false);return;}
      const cons=pf.allocs.map(a=>({min:a.optMin??0,max:a.optMax??100}));
      const r=optimize(assets,pr.sY,pr.eY,pr.init,pr.mo,optMode,pr.reb,optLev,cons,6000);
      setOptRes({...r,assets});
    }catch(e){}setOpting(false);},100));
  };
  const applyOpt=()=>{if(!optRes)return;up(p=>({...p,allocs:p.allocs.map((a,i)=>({...a,weight:optRes.weights[i]||0,leverage:optRes.leverages?.[i]||1}))}));setOptRes(null);};

  const cache=useMemo(()=>{const c={};const m=(pr.eY-pr.sY+1)*12;
    pfs.forEach(p=>p.allocs.forEach(a=>{if(!c[a.ticker]){const x=getA(a.ticker);if(x)c[a.ticker]=genR(x,m,pr.sY);}}));return c;},[pfs,pr.sY,pr.eY,custom]);

  const results=useMemo(()=>pfs.map(p=>{
    const r=sim(p.allocs,pr.sY,pr.eY,pr.init,pr.mo,cache,pr.reb,p.rule,{on:pr.tax,fb:pr.fb});
    return{id:p.id,name:p.name,color:p.color,...r};}),[pfs,pr,cache]);

  const ar=results.find(r=>r.id===act);
  const up=(fn)=>setPfs(ps=>ps.map(p=>p.id===act?fn(p):p));
  const addA=t=>{if(pf?.allocs.find(a=>a.ticker===t))return;up(p=>({...p,allocs:[...p.allocs,{ticker:t,weight:10,leverage:1}]}));};
  const rmA=t=>up(p=>({...p,allocs:p.allocs.filter(a=>a.ticker!==t)}));
  const setW=(t,w)=>up(p=>({...p,allocs:p.allocs.map(a=>a.ticker===t?{...a,weight:Math.max(0,Math.min(100,w))}:a)}));
  const setL=(t,l)=>up(p=>({...p,allocs:p.allocs.map(a=>a.ticker===t?{...a,leverage:l}:a)}));
  const setOptMin=(t,v)=>up(p=>({...p,allocs:p.allocs.map(a=>a.ticker===t?{...a,optMin:Math.max(0,Math.min(100,v))}:a)}));
  const setOptMax=(t,v)=>up(p=>({...p,allocs:p.allocs.map(a=>a.ticker===t?{...a,optMax:Math.max(0,Math.min(100,v))}:a)}));
  const setR=rule=>up(p=>({...p,rule}));

  const filtered=A.filter(a=>{const q=sq.toLowerCase();return(!q||a.n.toLowerCase().includes(q)||a.t.toLowerCase().includes(q))&&(cf==="Alle"||(a.g||a.c)===cf);});
  const S={card:{background:"var(--c0d1225)",borderRadius:10,border:"1px solid var(--c141c38)",padding:"12px 14px"},
    lbl:{fontSize:10,color:"var(--c5a6488)",fontWeight:600,textTransform:"uppercase",letterSpacing:.5},
    btn:{padding:"6px 14px",border:"none",borderRadius:7,cursor:"pointer",fontSize:11,fontWeight:700}};

  if(!ar)return null;
  const m=ar.metrics;

  return(
  <div style={{minHeight:"100vh",background:"var(--c080c1a)",color:"var(--ce0e4f0)",fontFamily:"system-ui,sans-serif"}}>
  <style>{`:root{--c080c1a:#080c1a;--c0a0f22:#0a0f22;--c0d1225:#0d1225;--c111830:#111830;--c141c38:#141c38;--c1a2240:#1a2240;--c1e2844:#1e2844;--c2a3050:#2a3050;--c2a3460:#2a3460;--c3a4468:#3a4468;--c4a5270:#4a5270;--c5a6488:#5a6488;--c6b7494:#6b7494;--c7a84a8:#7a84a8;--c9aa1bd:#9aa1bd;--ce0e4f0:#e0e4f0;--c4ade80:#4ade80;--cf87171:#f87171;--hdr:rgba(8,12,26,.9);color-scheme:dark}html[data-theme=light]{--c080c1a:#f3f5fa;--c0a0f22:#eceff6;--c0d1225:#ffffff;--c111830:#e2e6ef;--c141c38:#d9dee9;--c1a2240:#d3d9e5;--c1e2844:#c9d0de;--c2a3050:#9aa2b6;--c2a3460:#a9b2c6;--c3a4468:#7d869d;--c4a5270:#646d86;--c5a6488:#556079;--c6b7494:#4b546d;--c7a84a8:#465069;--c9aa1bd:#333b50;--ce0e4f0:#111827;--c4ade80:#15803d;--cf87171:#dc2626;--hdr:rgba(243,245,250,.92);color-scheme:light}body{background:var(--c080c1a)}*{box-sizing:border-box;margin:0;padding:0}::-webkit-scrollbar{width:4px;height:4px}::-webkit-scrollbar-thumb{background:var(--c1e2844);border-radius:3px}input[type=range]{-webkit-appearance:none;height:5px;background:var(--c141c38);border-radius:3px}input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:#3b82f6;border:2px solid var(--c080c1a);cursor:pointer}@keyframes fi{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}@keyframes spin{to{transform:rotate(360deg)}}input[type=number]{-moz-appearance:textfield;appearance:textfield}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}`}</style>

  <header style={{padding:"12px 20px",borderBottom:"1px solid var(--c111830)",display:"flex",alignItems:"center",justifyContent:"space-between",background:"var(--hdr)",position:"sticky",top:0,zIndex:50}}>
  <div style={{display:"flex",alignItems:"center",gap:8}}>
  <div style={{width:28,height:28,borderRadius:7,background:"linear-gradient(135deg,#3b82f6,#06b6d4)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:900,color:"#fff"}}>B</div>
  <span style={{fontWeight:900,fontSize:17}}>Back<span style={{color:"#3b82f6"}}>Test</span><span style={{color:"#06b6d4"}}>Pro</span></span></div>
  <span style={{fontSize:10,color:"var(--c3a4468)"}}>Simulierte Daten · Keine Anlageberatung</span>
  <div style={{display:"flex",gap:6,alignItems:"center"}}>
  {saveMsg&&<span style={{color:"#22c55e",fontWeight:700,fontSize:11}}>{saveMsg}</span>}
  <button onClick={()=>setTheme(t=>t==="light"?"dark":"light")} title={theme==="light"?"Dunkle Ansicht":"Helle Ansicht"} aria-label="Ansicht wechseln" style={{padding:"4px 10px",background:"var(--c0d1225)",border:"1px solid var(--c1e2844)",borderRadius:6,cursor:"pointer",color:"var(--c6b7494)",fontSize:11,fontWeight:600}}>{theme==="light"?"🌙 Dunkel":"☀️ Hell"}</button>
  <button onClick={()=>setShowSave(s=>!s)} style={{padding:"4px 10px",background:showSave?"#3b82f620":"var(--c0d1225)",border:"1px solid var(--c1e2844)",borderRadius:6,cursor:"pointer",color:showSave?"#3b82f6":"var(--c6b7494)",fontSize:11,fontWeight:600}}>💾 Speichern/Laden</button>
  </div>
  </header>

  {showSave&&<div style={{padding:"12px 20px",background:"var(--c0a0f22)",borderBottom:"1px solid var(--c111830)",display:"flex",gap:16,flexWrap:"wrap"}}>
  <div style={{flex:"1 1 240px"}}>
  <div style={{fontSize:11,color:"var(--c9aa1bd)",fontWeight:700,marginBottom:6}}>Speichern</div>
  <div style={{display:"flex",gap:6}}>
  <input value={saveName} onChange={e=>setSaveName(e.target.value)} placeholder="Name..." onKeyDown={e=>e.key==="Enter"&&savePf()} style={{flex:1,background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:7,padding:"6px 10px",color:"var(--ce0e4f0)",fontSize:12,outline:"none"}}/>
  <button onClick={savePf} style={{padding:"6px 14px",background:"#3b82f6",color:"#fff",border:"none",borderRadius:7,cursor:"pointer",fontWeight:700,fontSize:11}}>Speichern</button>
  </div></div>
  <div style={{flex:"2 1 320px"}}>
  <div style={{fontSize:11,color:"var(--c9aa1bd)",fontWeight:700,marginBottom:6}}>Gespeichert ({savedList.length})</div>
  {savedList.length>0?<div style={{maxHeight:120,overflowY:"auto",display:"flex",flexDirection:"column",gap:3}}>
  {savedList.map(s=><div key={s.key} style={{display:"flex",alignItems:"center",gap:6,padding:"5px 8px",background:"var(--c0d1225)",borderRadius:6,border:"1px solid var(--c141c38)"}}>
  <span style={{flex:1,fontSize:12,fontWeight:700,color:"var(--ce0e4f0)"}}>{s.name}</span>
  <button onClick={()=>loadPf(s.key)} style={{padding:"3px 10px",background:"#22c55e20",color:"#22c55e",border:"1px solid #22c55e33",borderRadius:5,cursor:"pointer",fontSize:10,fontWeight:700}}>Laden</button>
  <button onClick={()=>delPf(s.key)} style={{background:"transparent",border:"none",color:"var(--c4a5270)",cursor:"pointer",fontSize:13}}>×</button>
  </div>)}</div>:<div style={{fontSize:12,color:"var(--c3a4468)"}}>Noch keine gespeichert.</div>}
  </div></div>}

  <div style={{display:"flex",minHeight:"calc(100vh - 52px)"}}>
  {/* SIDEBAR */}
  <div style={{width:310,flexShrink:0,borderRight:"1px solid var(--c111830)",background:"var(--c0a0f22)",overflowY:"auto",padding:14}}>
  <input value={sq} onChange={e=>setSq(e.target.value)} placeholder="Asset suchen..." style={{width:"100%",background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:8,padding:"7px 10px",color:"var(--ce0e4f0)",fontSize:12,outline:"none",marginBottom:8}}/>
  <button onClick={()=>{if(showAdd){setShowAdd(false);}else{setForm({...emptyForm,cl:ASSET_COLORS[custom.length%ASSET_COLORS.length]});setFormErr("");setShowAdd(true);}}} style={{...S.btn,width:"100%",marginBottom:8,background:showAdd?"var(--c141c38)":"#3b82f615",color:"#3b82f6",border:"1px dashed #3b82f655"}}>{showAdd?"Schließen":"+ Eigenes Asset"}</button>
  {showAdd&&<div style={{...S.card,marginBottom:10,display:"grid",gap:6,minWidth:0}}>
  <div style={{...S.lbl}}>{form.base?"Eingebautes Asset anpassen":form.edit?"Asset bearbeiten":"Neues Asset"}</div>
  {form.base&&<div style={{fontSize:9,color:"var(--c4a5270)",lineHeight:1.4}}>Deine Änderungen ersetzen die Standardwerte. Mit ↺ in der Liste stellst du das Original wieder her.</div>}
  {[["t","Ticker","z. B. EXSA.DE"],["n","Name","z. B. iShares STOXX Europe 600"]].map(([k,l,ph])=><label key={k} style={{display:"grid",gap:2,fontSize:10,color:"var(--c7a84a8)",minWidth:0}}>{l}<input value={form[k]} placeholder={ph} disabled={k==="t"&&form.base} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} style={{width:"100%",minWidth:0,background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:6,padding:"5px 8px",color:"var(--ce0e4f0)",fontSize:12,outline:"none"}}/></label>)}
  <label style={{display:"grid",gap:2,fontSize:10,color:"var(--c7a84a8)",minWidth:0}}>Kategorie<input list="bt-cats" value={form.c} placeholder="z. B. Europa (bestimmt das Krisenverhalten)" onChange={e=>setForm(f=>({...f,c:e.target.value}))} style={{width:"100%",minWidth:0,background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:6,padding:"5px 8px",color:"var(--ce0e4f0)",fontSize:12,outline:"none"}}/></label>
  <datalist id="bt-cats">{cats().map(c=><option key={c} value={c}/>)}</datalist>
  <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:6}}>
  <label style={{display:"grid",gap:2,fontSize:10,color:"var(--c7a84a8)",minWidth:0}}>Tag (Filter)<input list="bt-tags" value={form.g} placeholder={form.c||"wie Kategorie"} onChange={e=>setForm(f=>({...f,g:e.target.value}))} style={{width:"100%",minWidth:0,background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:6,padding:"5px 8px",color:"var(--ce0e4f0)",fontSize:12,outline:"none"}}/></label>
  <label style={{display:"grid",gap:2,fontSize:10,color:"var(--c7a84a8)",minWidth:0}}>Steuer %<input inputMode="decimal" value={form.tax} placeholder={String(taxOf({n:form.n,c:form.c})).replace(".",",")} onChange={e=>setForm(f=>({...f,tax:e.target.value}))} style={{width:"100%",minWidth:0,background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:6,padding:"5px 8px",color:"var(--ce0e4f0)",fontSize:12,outline:"none",fontFamily:"monospace"}}/></label>
  </div>
  <datalist id="bt-tags">{tags().map(c=><option key={c} value={c}/>)}</datalist>
  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6}}>
  {[["r","Rendite % p.a.","8"],["v","Volatilität %","15"],["since","Verfügbar ab","2010"]].map(([k,l,ph])=><label key={k} style={{display:"grid",gap:2,fontSize:10,color:"var(--c7a84a8)",minWidth:0}}>{l}<input inputMode="decimal" value={form[k]} placeholder={ph} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} style={{width:"100%",minWidth:0,background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:6,padding:"5px 8px",color:"var(--ce0e4f0)",fontSize:12,outline:"none",fontFamily:"monospace"}}/></label>)}
  </div>
  <div style={{display:"grid",gap:4}}>
  <label style={{...S.btn,display:"block",textAlign:"center",background:"var(--c141c38)",color:"var(--c9aa1bd)",border:"1px solid var(--c1a2240)",fontWeight:600}}>Kurse hochladen (CSV)<input type="file" accept=".csv,.txt,text/csv" onChange={onCsv} style={{display:"none"}}/></label>
  {form.hInfo?<div style={{fontSize:10,color:"#22c55e",lineHeight:1.4}}>{form.hInfo} <button onClick={()=>setForm(f=>({...f,h:null,hInfo:""}))} style={{background:"transparent",border:"none",color:"var(--c4a5270)",cursor:"pointer",fontSize:10,textDecoration:"underline"}}>entfernen</button></div>
  :<div style={{fontSize:9,color:"var(--c4a5270)",lineHeight:1.4}}>Optional: je Zeile Datum und Kurs, täglich oder monatlich (z. B. Export von Yahoo Finance, Investing.com, onvista oder Indexdaten von MSCI). Rendite, Volatilität und „Verfügbar ab“ werden daraus berechnet.</div>}
  </div>
  <div style={{display:"flex",gap:5,alignItems:"center"}}>{ASSET_COLORS.map(c=><button key={c} aria-label={"Farbe "+c} onClick={()=>setForm(f=>({...f,cl:c}))} style={{width:16,height:16,borderRadius:"50%",background:c,border:form.cl===c?"2px solid var(--ce0e4f0)":"2px solid transparent",cursor:"pointer"}}/>)}</div>
  {formErr&&<div style={{fontSize:11,color:"#ef4444"}}>{formErr}</div>}
  <div style={{fontSize:9,color:"var(--c4a5270)",lineHeight:1.4}}>{form.h?"Im Backtest gelten die echten Monatsrenditen. Vor dem ersten Kurs liefert das Asset 0 %, nach dem letzten wird mit Rendite und Volatilität weitersimuliert.":"Ohne Kurse wird der Verlauf wie bei den übrigen Assets aus Rendite und Volatilität simuliert. Vor dem Jahr unter „Verfügbar ab“ liefert das Asset 0 %."}</div>
  <button onClick={saveAsset} style={{...S.btn,background:"#3b82f6",color:"#fff"}}>{form.edit?"Änderungen speichern":"Asset hinzufügen"}</button>
  {custom.length>0&&<div style={{borderTop:"1px solid var(--c141c38)",paddingTop:6,display:"grid",gap:3}}>
  <div style={{...S.lbl}}>Eigene und angepasste Assets ({custom.length})</div>
  {custom.map(a=><div key={a.t} style={{display:"flex",alignItems:"center",gap:6,fontSize:11}}>
  <span style={{width:6,height:6,borderRadius:"50%",background:a.cl,flexShrink:0}}/>
  <span style={{flex:1,color:"var(--c9aa1bd)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{a.n} <span style={{color:"var(--c4a5270)"}}>{(a.r*100).toFixed(1)}% / {(a.v*100).toFixed(1)}%{a.h?" · echte Kurse":""}</span></span>
  <button onClick={()=>editAsset(a)} aria-label="Bearbeiten" title="Bearbeiten" style={{background:"transparent",border:"none",color:"#3b82f6",cursor:"pointer",fontSize:12}}>✎</button>
  {isOverride(a)?<button onClick={()=>resetAsset(a.t)} aria-label="Original wiederherstellen" title="Original wiederherstellen" style={{background:"transparent",border:"none",color:"#f59e0b",cursor:"pointer",fontSize:12}}>↺</button>
  :<button onClick={()=>removeAsset(a.t)} aria-label="Löschen" style={{background:"transparent",border:"none",color:"var(--c4a5270)",cursor:"pointer",fontSize:13}}>×</button>}
  </div>)}</div>}
  {syncMsg&&<div style={{fontSize:10,color:"#f59e0b"}}>{syncMsg}</div>}
  </div>}
  {tagEdit?<div style={{...S.card,padding:8,marginBottom:10,display:"grid",gap:4}}>
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={S.lbl}>Tags umbenennen</span><button onClick={()=>setTagEdit(false)} style={{...S.btn,padding:"2px 8px",fontSize:9,background:"#3b82f6",color:"#fff"}}>Fertig</button></div>
  <div style={{fontSize:9,color:"var(--c4a5270)",lineHeight:1.4}}>Neuen Namen eingeben und Enter drücken. Gleicher Name wie ein anderer Tag führt beide zusammen. Den Tag eines einzelnen Assets änderst du über ✎. Die Kategorie (Krisenverhalten in der Simulation) bleibt unverändert.</div>
  {tags().map(c=><TagRow key={c} name={c} count={A.filter(a=>(a.g||a.c)===c).length} onRename={nn=>{const n2=nn.trim().slice(0,30);if(!n2||n2===c)return;patchAssets(A.filter(a=>(a.g||a.c)===c).map(a=>a.t),{g:n2});if(cf===c)setCf(n2);}}/>)}
  </div>
  :<div style={{display:"flex",gap:3,flexWrap:"wrap",marginBottom:10}}>
  {["Alle",...tags()].map(c=><button key={c} onClick={()=>setCf(c)} style={{...S.btn,padding:"2px 7px",fontSize:9,background:cf===c?"#3b82f620":"transparent",color:cf===c?"#3b82f6":"var(--c4a5270)",border:cf===c?"1px solid #3b82f644":"1px solid transparent"}}>{c}</button>)}
  <button onClick={()=>setTagEdit(true)} title="Tags bearbeiten" style={{...S.btn,padding:"2px 7px",fontSize:9,background:"transparent",color:"#3b82f6",border:"1px dashed #3b82f644"}}>✎ Tags</button></div>}
  <div style={{maxHeight:170,overflowY:"auto",marginBottom:12}}>
  {filtered.slice(0,25).map(a=>{const added=pf?.allocs.find(x=>x.ticker===a.t);return(
  <div key={a.t} onClick={()=>!added&&addA(a.t)} style={{display:"flex",alignItems:"center",gap:7,padding:"4px 8px",borderRadius:6,cursor:added?"default":"pointer",opacity:added?.4:1}}>
  <span style={{width:5,height:5,borderRadius:"50%",background:a.cl,flexShrink:0}}/>
  <span style={{flex:1,fontSize:11,color:"var(--c9aa1bd)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{a.n}</span>
  <span style={{fontSize:8,color:"var(--c3a4468)"}}>{a.g||a.c}{startOf(a)?` · ab ${startOf(a)}`:""}</span>
  <button onClick={e=>{e.stopPropagation();editAsset(a);}} title="Bearbeiten" aria-label="Bearbeiten" style={{background:"transparent",border:"none",color:a.custom?"#3b82f6":"var(--c2a3460)",cursor:"pointer",fontSize:11,padding:"0 2px"}}>✎</button>
  {isOverride(a)?<button onClick={e=>{e.stopPropagation();if(window.confirm(`Originalwerte für „${a.n}“ wiederherstellen?`))resetAsset(a.t);}} title="Original wiederherstellen" aria-label="Original wiederherstellen" style={{background:"transparent",border:"none",color:"#f59e0b",cursor:"pointer",fontSize:12,padding:"0 2px"}}>↺</button>
  :a.custom&&<button onClick={e=>{e.stopPropagation();if(window.confirm(`„${a.n}“ löschen? Es wird auch aus allen Portfolios entfernt.`))removeAsset(a.t);}} title="Löschen" aria-label="Löschen" style={{background:"transparent",border:"none",color:"var(--c4a5270)",cursor:"pointer",fontSize:13,padding:"0 2px"}}>×</button>}
  </div>);})}</div>

  {(()=>{const sw=pf?.allocs.reduce((s,a)=>s+a.weight,0)||0;return(<>
  <div style={{...S.lbl,marginBottom:5,color:sw===100?S.lbl.color:"#f59e0b"}}>ALLOKATION ({sw}%)</div>
  {sw!==100&&pf?.allocs.length>0&&<div style={{fontSize:10,color:"#f59e0b",marginBottom:6}}>{sw<100?`${100-sw} % bleiben als Cash liegen.`:`Über 100 %: Gewichte werden anteilig auf 100 % gekürzt.`}</div>}
  </>);})()}
  <div style={{height:7,borderRadius:4,overflow:"hidden",display:"flex",marginBottom:8,background:"var(--c141c38)"}}>
  {pf?.allocs.map(a=>{const x=getA(a.ticker);return x?<div key={a.ticker} style={{width:a.weight+"%",background:x.cl,transition:"width .3s"}}/>:null;})}</div>

  {pf?.allocs.map(a=>{const x=getA(a.ticker);if(!x)return null;const lv=a.leverage||1;return(
  <div key={a.ticker} style={{display:"flex",alignItems:"center",gap:5,marginBottom:5}}>
  <span style={{width:5,height:5,borderRadius:"50%",background:x.cl,flexShrink:0}}/>
  <span style={{flex:1,fontSize:10,color:"var(--c9aa1bd)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{x.n}{lv>1&&<span style={{marginLeft:3,fontSize:9,fontWeight:800,color:lv===3?"#ef4444":"#f59e0b"}}>{lv}×</span>}</span>{startOf(x)&&+startOf(x).slice(0,4)>pr.sY&&<span title="Vorher liefert das Asset 0 %" style={{fontSize:9,fontWeight:700,color:"#f59e0b",whiteSpace:"nowrap"}}>ab {startOf(x).slice(0,4)}</span>}
  <input type="number" value={a.weight} min={0} max={100} onChange={e=>setW(a.ticker,+e.target.value)} style={{width:38,padding:"2px 4px",fontSize:11,textAlign:"right",fontFamily:"monospace",fontWeight:700,background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:5,color:"var(--ce0e4f0)",outline:"none"}}/>
  <span style={{fontSize:8,color:"var(--c5a6488)"}}>%</span>
  <div style={{display:"flex",gap:1}}>{[1,2,3].map(l=><button key={l} onClick={()=>setL(a.ticker,l)} style={{...S.btn,padding:"1px 4px",fontSize:8,background:lv===l?["","#3b82f622","#f59e0b22","#ef444422"][l]:"var(--c0d1225)",color:lv===l?["","#3b82f6","#f59e0b","#ef4444"][l]:"var(--c3a4468)",border:"1px solid "+(lv===l?["","#3b82f644","#f59e0b44","#ef444444"][l]:"var(--c141c38)")}}>{l}×</button>)}</div>
  <button onClick={()=>rmA(a.ticker)} style={{background:"transparent",border:"none",color:"var(--c4a5270)",cursor:"pointer",fontSize:13,padding:"0 3px"}}>×</button>
  </div>);})}

  {/* CYCLE RULES */}
  <div style={{...S.lbl,marginTop:12,marginBottom:5}}>ZYKLUSREGEL</div>
  <select value={pf?.rule?.type||"none"} onChange={e=>{
    const k=e.target.value;if(k==="none"){setR(null);return;}
    const b=pf?.allocs.map(a=>({...a}))||[];const r={type:k};
    if(k==="oddEven"||k==="halfYear")r.alt=b.map(a=>({...a}));
    if(k==="cycle4"){r.y0=b.map(a=>({...a}));r.y1=b.map(a=>({...a}));r.y2=b.map(a=>({...a}));r.y3=b.map(a=>({...a}));}
    if(k==="quarter"){r.q1=b.map(a=>({...a}));r.q2=b.map(a=>({...a}));r.q3=b.map(a=>({...a}));r.q4=b.map(a=>({...a}));}
    if(k==="months")r.cm=[];setR(r);
  }} style={{width:"100%",background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:7,padding:"6px 10px",color:"var(--ce0e4f0)",fontSize:11,outline:"none",marginBottom:8}}>
  {Object.entries(RULES).map(([k,v])=><option key={k} value={k}>{v.l}</option>)}</select>

  {pf?.rule?.type==="months"&&<div style={{display:"flex",gap:3,flexWrap:"wrap",marginBottom:8}}>
  {["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"].map((m,i)=>{
    const on=pf.rule.cm?.includes(i);return<button key={i} onClick={()=>{const c=pf.rule.cm||[];setR({...pf.rule,cm:on?c.filter(x=>x!==i):[...c,i]});}} style={{...S.btn,padding:"3px 5px",fontSize:9,background:on?"#ef444422":"var(--c0d1225)",color:on?"#ef4444":"var(--c5a6488)",border:"1px solid "+(on?"#ef444444":"var(--c141c38)")}}>{m}</button>;})}</div>}

  {pf?.rule?.type&&["oddEven","halfYear","cycle4","quarter"].includes(pf.rule.type)&&(()=>{
    const ph=pf.rule.type==="oddEven"?[{k:"alt",l:"Gerade Jahre"}]:pf.rule.type==="halfYear"?[{k:"alt",l:"H2 (Jul-Dez)"}]:
      pf.rule.type==="cycle4"?[{k:"y0",l:"Mod 0"},{k:"y1",l:"Mod 1"},{k:"y2",l:"Mod 2"},{k:"y3",l:"Mod 3"}]:
      [{k:"q1",l:"Q1"},{k:"q2",l:"Q2"},{k:"q3",l:"Q3"},{k:"q4",l:"Q4"}];
    return ph.map(({k,l})=><div key={k} style={{marginBottom:6,background:"var(--c080c1a)",borderRadius:6,padding:"5px 7px",border:"1px solid var(--c111830)"}}>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
    <span style={{fontSize:10,color:"var(--c9aa1bd)",fontWeight:700}}>{l}</span>
    <span style={{fontSize:9,color:"var(--c5a6488)",fontFamily:"monospace"}}>{(pf.rule[k]||[]).reduce((s,a)=>s+a.weight,0)}%</span></div>
    {(pf.rule[k]||[]).map((a,idx)=>{const x=getA(a.ticker);if(!x)return null;return(
    <div key={a.ticker+idx} style={{display:"flex",alignItems:"center",gap:4,marginBottom:2}}>
    <span style={{width:4,height:4,borderRadius:"50%",background:x.cl}}/>
    <span style={{flex:1,fontSize:9,color:"var(--c6b7494)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{x.n.slice(0,20)}</span>
    <input type="number" value={a.weight} min={0} max={100} onChange={e=>{const v=+e.target.value;setPfs(ps=>ps.map(p=>{if(p.id!==act)return p;const arr=[...(p.rule[k]||[])];arr[idx]={...arr[idx],weight:Math.max(0,Math.min(100,v))};return{...p,rule:{...p.rule,[k]:arr}};}));}}
    style={{width:36,padding:"1px 3px",fontSize:10,textAlign:"right",fontFamily:"monospace",fontWeight:700,background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:4,color:"var(--ce0e4f0)",outline:"none"}}/>
    <span style={{fontSize:7,color:"var(--c5a6488)"}}>%</span></div>);})}
    </div>);})()}

  {/* OPTIMIZER */}
  <div style={{...S.lbl,marginTop:14,marginBottom:5}}>OPTIMIZER</div>
  <div style={{display:"flex",gap:3,marginBottom:8}}>
  {[{k:"maxReturn",l:"Max Rendite",i:"↑"},{k:"minDrawdown",l:"Min DD",i:"↓"},{k:"maxSharpe",l:"Max Sharpe",i:"⚡"}].map(({k,l,i})=>
  <button key={k} onClick={()=>setOptMode(k)} style={{...S.btn,flex:1,padding:"5px 3px",fontSize:9,background:optMode===k?"#3b82f620":"var(--c0d1225)",color:optMode===k?"#3b82f6":"var(--c5a6488)",border:"1px solid "+(optMode===k?"#3b82f644":"var(--c141c38)")}}>{i} {l}</button>)}</div>
  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:8}}>
  <button onClick={()=>setOptLev(v=>!v)} style={{width:32,height:18,borderRadius:9,border:"none",cursor:"pointer",background:optLev?"#3b82f6":"var(--c1e2844)",position:"relative",transition:"background .2s",flexShrink:0}}>
  <div style={{width:14,height:14,borderRadius:"50%",background:"#fff",position:"absolute",top:2,left:optLev?16:2,transition:"left .2s"}}/></button>
  <span style={{fontSize:10,color:optLev?"var(--ce0e4f0)":"var(--c5a6488)",fontWeight:600}}>Hebel {optLev?"(1-3×)":"(nur 1×)"}</span>
  </div>
  {/* Per-asset constraints */}
  <div style={{marginBottom:8}}>
  <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
  <span style={{fontSize:9,color:"var(--c5a6488)",fontWeight:600}}>GEWICHTSGRENZEN</span>
  <span style={{fontSize:8,color:"var(--c3a4468)"}}>Min / Max %</span>
  </div>
  {pf?.allocs.map(a=>{const x=getA(a.ticker);if(!x)return null;const mn=a.optMin??0,mx=a.optMax??100;return(
  <div key={a.ticker+"c"} style={{display:"flex",alignItems:"center",gap:4,marginBottom:3}}>
  <span style={{width:4,height:4,borderRadius:"50%",background:x.cl,flexShrink:0}}/>
  <span style={{flex:1,fontSize:9,color:"var(--c6b7494)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{x.n.slice(0,18)}</span>
  <input type="number" value={mn} min={0} max={100} onChange={e=>setOptMin(a.ticker,+e.target.value)}
  style={{width:30,padding:"1px 3px",fontSize:9,textAlign:"right",fontFamily:"monospace",fontWeight:700,background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:3,color:mn>0?"#f59e0b":"var(--c3a4468)",outline:"none"}}/>
  <span style={{fontSize:8,color:"var(--c3a4468)"}}>–</span>
  <input type="number" value={mx} min={0} max={100} onChange={e=>setOptMax(a.ticker,+e.target.value)}
  style={{width:30,padding:"1px 3px",fontSize:9,textAlign:"right",fontFamily:"monospace",fontWeight:700,background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:3,color:mx<100?"#f59e0b":"var(--c3a4468)",outline:"none"}}/>
  </div>);})}
  </div>
  <button onClick={runOpt} disabled={opting||!pf||pf.allocs.length<2} style={{...S.btn,width:"100%",padding:"8px",background:"#3b82f6",color:"#fff",opacity:opting||!pf||pf.allocs.length<2?.4:1,display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
  {opting&&<span style={{display:"inline-block",width:12,height:12,border:"2px solid #fff4",borderTop:"2px solid #fff",borderRadius:"50%",animation:"spin .6s linear infinite"}}/>}
  {opting?"Berechne...":"Optimieren (6.000 Iterationen)"}</button>
  {optRes&&<div style={{marginTop:8,background:"var(--c080c1a)",borderRadius:8,padding:"8px 10px",border:"1px solid var(--c111830)"}}>
  <div style={{fontSize:10,color:"var(--c5a6488)",fontWeight:700,marginBottom:6}}>Optimale Gewichtung</div>
  {optRes.assets.map((a,i)=>{const lv=optRes.leverages?.[i]||1;return(
  <div key={a.t} style={{display:"flex",alignItems:"center",gap:5,marginBottom:3}}>
  <span style={{width:5,height:5,borderRadius:"50%",background:a.cl}}/>
  <span style={{flex:1,fontSize:10,color:"var(--c9aa1bd)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{a.n}</span>
  {lv>1&&<span style={{fontSize:9,fontWeight:800,color:lv===3?"#ef4444":"#f59e0b"}}>{lv}×</span>}
  <span style={{fontSize:12,fontWeight:700,fontFamily:"monospace",color:"var(--ce0e4f0)"}}>{optRes.weights[i]}%</span>
  </div>);})}
  {optRes.metrics&&<div style={{display:"flex",gap:8,marginTop:6,fontSize:10,color:"var(--c5a6488)"}}>
  <span>CAGR: <span style={{color:"#06b6d4",fontWeight:700}}>{P(optRes.metrics.cagr)}</span></span>
  <span>DD: <span style={{color:"#ef4444",fontWeight:700}}>{P(optRes.metrics.maxDD)}</span></span>
  </div>}
  <button onClick={applyOpt} style={{...S.btn,width:"100%",marginTop:6,padding:"6px",background:"#22c55e20",color:"#22c55e",border:"1px solid #22c55e33"}}>Übernehmen</button>
  </div>}
  </div>

  {/* MAIN */}
  <div style={{flex:1,overflowY:"auto",padding:16}}>
  {/* PARAMS */}
  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:10,marginBottom:14,...S.card}}>
  {[{l:"Startjahr",k:"sY",min:1998,max:2020,s:1,f:v=>v},{l:"Endjahr",k:"eY",min:2010,max:2026,s:1,f:v=>v},{l:"Startkapital",k:"init",min:0,max:200000,s:1000,f:$},{l:"Sparrate/Mon.",k:"mo",min:0,max:5000,s:25,f:$}].map(({l,k,min,max,s,f})=>
  <div key={k}><div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}><span style={S.lbl}>{l}</span><span style={{fontSize:12,fontWeight:700,fontFamily:"monospace"}}>{f(pr[k])}</span></div>
  <input type="range" min={min} max={max} step={s} value={pr[k]} onChange={e=>setPr(p=>({...p,[k]:+e.target.value}))} style={{width:"100%"}}/></div>)}
  <div><div style={{...S.lbl,marginBottom:5}}>Rebalancing</div>
  <div style={{display:"flex",gap:2}}>{Object.entries(REBAL).map(([k,{l}])=><button key={k} onClick={()=>setPr(p=>({...p,reb:k}))} style={{...S.btn,flex:1,padding:"4px 2px",fontSize:9,background:pr.reb===k?"#3b82f6":"var(--c0d1225)",color:pr.reb===k?"#fff":"var(--c5a6488)",border:"1px solid "+(pr.reb===k?"#3b82f666":"var(--c141c38)")}}>{l}</button>)}</div></div>
  <div style={{gridColumn:"1/-1",borderTop:"1px solid var(--c141c38)",paddingTop:8,display:"flex",flexWrap:"wrap",gap:"6px 14px",alignItems:"center"}}>
  <label style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer"}}><input type="checkbox" checked={!!pr.tax} onChange={e=>setPr(p=>({...p,tax:e.target.checked}))}/><span style={S.lbl}>Steuern beim Rebalancing</span></label>
  {pr.tax&&<><label style={{display:"flex",alignItems:"center",gap:5,fontSize:10,color:"var(--c7a84a8)"}}>Freibetrag/Jahr<input inputMode="numeric" value={pr.fb} onChange={e=>setPr(p=>({...p,fb:Math.max(0,parseInt(e.target.value.replace(/\D/g,""),10)||0)}))} style={{width:62,background:"var(--c080c1a)",border:"1px solid var(--c1a2240)",borderRadius:5,padding:"2px 6px",color:"var(--ce0e4f0)",fontSize:11,fontFamily:"monospace",outline:"none"}}/>€</label>
  {pf?.allocs.map(a=>{const x=getA(a.ticker);if(!x)return null;return <TaxInput key={a.ticker} asset={x} onSet={v=>patchAssets([x.t],{tax:v})}/>;})}
  <span style={{fontSize:9,color:"var(--c4a5270)",flexBasis:"100%"}}>Verkaufsgewinne beim Umschichten werden mit dem Satz je Wertpapier besteuert (Standard: Aktien-ETFs 18,46 % wegen 30 % Teilfreistellung, Anleihen, Geldmarkt und Rohstoffe 26,375 %, Gold und Bitcoin 0 %). Verluste kommen in einen Verlusttopf. Der Optimierer rechnet ohne Steuern.</span></>}
  </div>
  </div>

  {/* PF TABS */}
  <div style={{display:"flex",gap:4,marginBottom:12,flexWrap:"wrap"}}>
  {pfs.map(p=><div key={p.id} style={{display:"flex"}}>
  {renaming===p.id?<input autoFocus defaultValue={p.name} aria-label="Name des Portfolios" onFocus={e=>e.target.select()} onKeyDown={e=>{if(e.key==="Enter")e.currentTarget.blur();if(e.key==="Escape")setRenaming(null);}} onBlur={e=>{const n=e.target.value.trim().slice(0,40);if(n)setPfs(ps=>ps.map(x=>x.id===p.id?{...x,name:n}:x));setRenaming(null);}}
  style={{padding:"5px 10px",fontSize:12,fontWeight:700,width:Math.max(120,p.name.length*8+30),background:"var(--c080c1a)",color:p.color,border:`1px solid ${p.color}88`,borderRadius:pfs.length>1?"7px 0 0 7px":7,outline:"none"}}/>
  :<button onClick={()=>act===p.id?setRenaming(p.id):setAct(p.id)} onDoubleClick={()=>setRenaming(p.id)} title={act===p.id?"Klicken zum Umbenennen":"Doppelklick zum Umbenennen"} style={{...S.btn,padding:"5px 12px",fontSize:12,background:act===p.id?`${p.color}20`:"var(--c0d1225)",color:act===p.id?p.color:"var(--c5a6488)",border:`1px solid ${act===p.id?p.color+"44":"var(--c141c38)"}`,borderRadius:pfs.length>1?"7px 0 0 7px":7}}>
  <span style={{width:5,height:5,borderRadius:"50%",background:p.color,display:"inline-block",marginRight:4}}/>{p.name}{act===p.id&&<span style={{marginLeft:6,fontSize:10,opacity:.6}}>✎</span>}</button>}
  {pfs.length>1&&<button onClick={()=>{setPfs(ps=>ps.filter(x=>x.id!==p.id));if(act===p.id)setAct(pfs[0].id);}} style={{...S.btn,padding:"5px 7px",background:"var(--c0d1225)",color:"var(--c4a5270)",borderRadius:"0 7px 7px 0",border:"1px solid var(--c141c38)",borderLeft:"none"}}>×</button>}
  </div>)}
  <button onClick={()=>{const id="p"+Date.now();setPfs(ps=>[...ps,{id,name:`Portfolio ${ps.length+1}`,color:["#3b82f6","#ef4444","#22c55e","#f59e0b","#8b5cf6","#ec4899"][pfs.length%6],allocs:[],rule:null}]);setAct(id);}} style={{...S.btn,padding:"5px 10px",background:"var(--c0d1225)",color:"#3b82f6",border:"1px dashed #3b82f644"}}>+ Vergleich</button>
  </div>

  {/* METRICS */}
  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:8,marginBottom:14}}>
  {[{l:"Endwert",v:$(m.endVal),c:"#3b82f6"},{l:"Investiert",v:$(m.invested)},{l:"Gewinn",v:$(m.profit),c:m.profit>=0?"#22c55e":"#ef4444"},{l:"CAGR",v:P(m.cagr),c:"#06b6d4"},{l:"Volatilität",v:P(m.vol),c:"#f59e0b"},{l:"Max DD",v:P(m.maxDD),c:"#ef4444"},{l:"Sharpe",v:m.sharpe.toFixed(2),c:"#a78bfa"},{l:"Sortino",v:m.sortino.toFixed(2),c:"#8b5cf6"},{l:"Calmar",v:m.calmar.toFixed(2),c:"#f59e0b"},...(pr.tax?[{l:"Steuern Rebal.",v:$(m.taxPaid),c:"#f97316"}]:[])].map(({l,v,c})=>
  <div key={l} style={S.card}><div style={S.lbl}>{l}</div><div style={{fontSize:16,fontWeight:800,fontFamily:"monospace",color:c||"var(--ce0e4f0)"}}>{v}</div></div>)}
  </div>

  {/* CONTENT TABS */}
  <div style={{display:"flex",gap:4,marginBottom:12}}>
  {[{k:"overview",l:"Übersicht"},{k:"yearly",l:"Jahresrenditen"},{k:"compare",l:"Vergleich"}].map(({k,l})=>
  <button key={k} onClick={()=>setTab(k)} style={{...S.btn,padding:"6px 14px",fontSize:12,background:tab===k?"#3b82f620":"var(--c0d1225)",color:tab===k?"#3b82f6":"var(--c5a6488)",border:"1px solid "+(tab===k?"#3b82f644":"var(--c141c38)")}}>{l}</button>)}</div>

  <div style={{animation:"fi .2s ease"}}>
  {tab==="overview"&&<div>
  <div style={{display:"flex",gap:4,marginBottom:8}}>
  {[{k:"value",l:"Wertentwicklung"},{k:"dd",l:"Drawdown"}].map(({k,l})=>
  <button key={k} onClick={()=>setCm(k)} style={{...S.btn,fontSize:10,background:cm===k?"#3b82f620":"transparent",color:cm===k?"#3b82f6":"var(--c5a6488)",border:"1px solid "+(cm===k?"#3b82f644":"transparent")}}>{l}</button>)}</div>
  <div style={S.card}><Chart datasets={results.filter(r=>r.metrics.cagr!==undefined).map(r=>({name:r.name,color:r.color,hist:r.hist}))} mode={cm}/></div>
  </div>}

  {tab==="yearly"&&<div>
  <div style={{display:"flex",gap:4,marginBottom:8,alignItems:"center",flexWrap:"wrap"}}>
  <span style={{...S.lbl,marginRight:4}}>Bestandteile zeigen</span>
  {[{k:"ret",l:"Rendite des Assets"},{k:"contrib",l:"Beitrag zur Portfoliorendite"}].map(({k,l})=>
  <button key={k} onClick={()=>setYv(k)} style={{...S.btn,fontSize:10,background:yv===k?"#3b82f620":"transparent",color:yv===k?"#3b82f6":"var(--c5a6488)",border:"1px solid "+(yv===k?"#3b82f644":"transparent")}}>{l}</button>)}</div>
  {[...results.filter(r=>r.id===act),...results.filter(r=>r.id!==act)].map(r=>{const p0=pfs.find(x=>x.id===r.id);if(!p0)return null;
  const heat=(v,strong)=>{const p=v>=0;const i=Math.min(Math.abs(v)*(strong?2.5:4),1);return{color:p?"var(--c4ade80)":"var(--cf87171)",background:p?`rgba(34,197,94,${.02+i*(strong?.12:.09)})`:`rgba(239,68,68,${.02+i*(strong?.12:.09)})`};};
  const gs=r.gainSum||{},gTot=Object.values(gs).reduce((x,v)=>x+v,0);
  const share=k=>gTot>0&&gs[k]!=null?(gs[k]/gTot*100).toFixed(0)+" %":"–";
  const tdName={padding:"4px 8px",fontSize:10,color:"var(--c9aa1bd)",position:"sticky",left:0,background:"var(--c0d1225)",zIndex:2,whiteSpace:"nowrap",maxWidth:210,overflow:"hidden",textOverflow:"ellipsis"};
  const tdEnd={padding:"3px 8px",textAlign:"right",fontFamily:"monospace",fontSize:10,color:"var(--c9aa1bd)",whiteSpace:"nowrap"};
  const extra=[["_cash","Cash-Zinsen","#94a3b8"],["_tax","Steuern","#f97316"]].filter(([k])=>Object.values(r.contrib||{}).some(c=>Math.abs(c[k]||0)>.00005));
  return(
  <div key={r.id} style={{overflowX:"auto",...S.card,padding:0,marginBottom:12}}>
  <table style={{width:"100%",borderCollapse:"collapse"}}>
  <thead><tr>{["Portfolio",...r.yearly.map(y=>y.year),"Anteil am Gewinn"].map((h,i,arr)=>
  <th key={h} style={{padding:"6px 4px",textAlign:i===0?"left":i===arr.length-1?"right":"center",color:"var(--c5a6488)",fontSize:9,fontWeight:700,position:i===0?"sticky":"static",left:0,background:"var(--c0d1225)",zIndex:i===0?2:0,whiteSpace:"nowrap"}}>{h}</th>)}</tr></thead>
  <tbody><tr>
  <td style={{padding:"6px 8px",fontWeight:700,fontSize:11,position:"sticky",left:0,background:"var(--c0d1225)",zIndex:2,whiteSpace:"nowrap"}}>
  <span style={{width:5,height:5,borderRadius:"50%",background:r.color,display:"inline-block",marginRight:4}}/>{r.name}</td>
  {r.yearly.map(y=><td key={y.year} style={{padding:"4px 3px",textAlign:"center",fontFamily:"monospace",fontSize:10,fontWeight:600,...heat(y.return,true)}}>{P(y.return)}</td>)}
  <td style={{...tdEnd,fontWeight:700}}>{$(gTot)}</td>
  </tr>
  {p0.allocs.length>0&&<tr><td colSpan={r.yearly.length+2} style={{padding:"8px 8px 2px",fontSize:9,fontWeight:700,color:"var(--c5a6488)",textTransform:"uppercase",letterSpacing:.5,position:"sticky",left:0}}>{yv==="contrib"?"Beitrag in Prozentpunkten":"Rendite der Bestandteile"}</td></tr>}
  {p0.allocs.map(a=>{const x=getA(a.ticker);if(!x)return null;const rs=cache[a.ticker]||[];const lv=a.leverage||1;const st=startOf(x);const sy=st?+st.slice(0,4):null;return(
  <tr key={a.ticker} style={{borderTop:"1px solid var(--c111830)"}}>
  <td style={tdName} title={x.n}><span style={{width:5,height:5,borderRadius:"50%",background:x.cl,display:"inline-block",marginRight:4}}/>{x.n} <span style={{color:"var(--c4a5270)"}}>{a.weight}%{lv>1?` · ${lv}×`:""}</span></td>
  {r.yearly.map((y,yi)=>{if(sy&&y.year<sy)return <td key={y.year} style={{textAlign:"center",fontSize:10,color:"var(--c2a3460)"}}>–</td>;
    let v;if(yv==="contrib"){v=(r.contrib?.[y.year]||{})[a.ticker]||0;}else{let c=1;for(let m=yi*12;m<Math.min((yi+1)*12,rs.length);m++)c*=1+lv*(rs[m]||0)-(lv-1)*.04/12;v=c-1;}
    return <td key={y.year} style={{padding:"3px",textAlign:"center",fontFamily:"monospace",fontSize:9,...heat(v,false)}}>{yv==="contrib"?(v*100).toFixed(1):P(v)}</td>;})}
  <td style={tdEnd} title={gs[a.ticker]!=null?$(gs[a.ticker]):""}>{share(a.ticker)}</td>
  </tr>);})}
  {extra.map(([k,l,c])=><tr key={k} style={{borderTop:"1px solid var(--c111830)"}}>
  <td style={tdName}><span style={{width:5,height:5,borderRadius:"50%",background:c,display:"inline-block",marginRight:4}}/>{l}</td>
  {r.yearly.map(y=>{const v=(r.contrib?.[y.year]||{})[k]||0;return <td key={y.year} style={{padding:"3px",textAlign:"center",fontFamily:"monospace",fontSize:9,...(yv==="contrib"&&v?heat(v,false):{color:"var(--c2a3460)"})}}>{yv==="contrib"?(v?(v*100).toFixed(1):"–"):"–"}</td>;})}
  <td style={tdEnd} title={gs[k]!=null?$(gs[k]):""}>{share(k)}</td>
  </tr>)}
  </tbody></table></div>);})}
  <div style={{padding:"0 4px",fontSize:9,color:"var(--c4a5270)",lineHeight:1.5}}>
  {yv==="contrib"?"Beitrag: wie viele Prozentpunkte der Jahresrendite des Portfolios auf das Asset entfallen (Gewicht × Rendite, inkl. Umschichtungen im Jahr). Die Beiträge eines Jahres ergeben zusammen die Portfolio-Jahresrendite.":"Rendite: Jahresrendite des einzelnen Assets (bei Hebel inkl. Hebel und Finanzierungskosten), ohne Rebalancing-Effekte."} „–“ = Asset im Jahr noch nicht verfügbar. Anteil am Gewinn: Anteil des Assets am gesamten Kursgewinn in Euro über den ganzen Zeitraum (Wert in der Zeile Portfolio, Euro-Betrag je Asset beim Darüberfahren).</div>
  </div>}

  {tab==="compare"&&(results.filter(r=>r.metrics.cagr!==undefined).length>1?
  <div style={{overflowX:"auto",...S.card,padding:0}}>
  <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
  <thead><tr>{["Portfolio","CAGR","Vol","Sharpe","Sortino","Max DD","Calmar","Endwert",...(pr.tax?["Steuern"]:[])].map(h=>
  <th key={h} style={{padding:"6px 8px",textAlign:"right",color:"var(--c5a6488)",fontSize:9,fontWeight:700}}>{h}</th>)}</tr></thead>
  <tbody>{results.filter(r=>r.metrics.cagr!==undefined).map(r=>
  <tr key={r.id} style={{borderBottom:"1px solid var(--c141c38)"}}>
  <td style={{padding:"6px 8px",textAlign:"right",fontWeight:700}}><span style={{width:5,height:5,borderRadius:"50%",background:r.color,display:"inline-block",marginRight:4}}/>{r.name}</td>
  {[P(r.metrics.cagr),P(r.metrics.vol),r.metrics.sharpe.toFixed(2),r.metrics.sortino.toFixed(2),P(r.metrics.maxDD),r.metrics.calmar.toFixed(2),$(r.metrics.endVal),...(pr.tax?[$(r.metrics.taxPaid)]:[])].map((v,i)=>
  <td key={i} style={{padding:"6px 8px",textAlign:"right",fontFamily:"monospace",color:["#06b6d4","","#a78bfa","#8b5cf6","#ef4444","#f59e0b","","#f97316"][i]||"var(--ce0e4f0)"}}>{v}</td>)}
  </tr>)}</tbody></table></div>
  :<div style={{color:"var(--c3a4468)",fontSize:13,textAlign:"center",padding:20}}>Füge ein Vergleichsportfolio hinzu</div>)}
  </div>
  </div></div>

  <footer style={{textAlign:"center",padding:"18px 16px",color:"var(--c2a3050)",fontSize:9,borderTop:"1px solid var(--c0d1225)",marginTop:16}}>
  BackTestPro · Simulierte Daten · Keine Anlageberatung · Vergangene Performance ≠ zukünftige Ergebnisse · Version {typeof __APP_VERSION__!=="undefined"?__APP_VERSION__:"dev"}</footer>
  </div>);
}
