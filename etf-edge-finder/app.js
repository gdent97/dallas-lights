
const PAIRS=[
 {e:'AVL',u:'AVGO',L:2,q:'A',hedge:'Exact stock'}, {e:'AAPU',u:'AAPL',L:2,q:'A',hedge:'Exact stock'}, {e:'AAPX',u:'AAPL',L:2,q:'A',hedge:'Exact stock'},
 {e:'TSLL',u:'TSLA',L:2,q:'A',hedge:'Exact stock'}, {e:'AMZU',u:'AMZN',L:2,q:'A',hedge:'Exact stock'}, {e:'GGLL',u:'GOOGL',L:2,q:'A',hedge:'Exact stock'},
 {e:'NVDL',u:'NVDA',L:2,q:'A',hedge:'Exact stock'}, {e:'CONL',u:'COIN',L:2,q:'A',hedge:'Exact stock'}, {e:'FBL',u:'META',L:2,q:'A',hedge:'Exact stock'},
 {e:'MSFL',u:'MSFT',L:2,q:'A',hedge:'Exact stock'}, {e:'MSTU',u:'MSTR',L:2,q:'A',hedge:'Exact stock'}, {e:'BMNU',u:'BMNR',L:2,q:'A',hedge:'Exact stock'},
 {e:'GMEU',u:'GME',L:2,q:'A',hedge:'Exact stock'}, {e:'XXRP',u:'XRPR',L:2,q:'B',hedge:'Crypto ETP proxy'}, {e:'BITX',u:'IBIT',L:2,q:'B',hedge:'Crypto ETP proxy'},
 {e:'ETHU',u:'ETHA',L:2,q:'B',hedge:'Crypto ETP proxy'}, {e:'RDTL',u:'RDDT',L:2,q:'A',hedge:'Exact stock'}, {e:'IONL',u:'IONQ',L:2,q:'A',hedge:'Exact stock'},
 {e:'PTIR',u:'PLTR',L:2,q:'A',hedge:'Exact stock'}, {e:'TQQQ',u:'QQQ',L:3,q:'B',hedge:'Benchmark ETF proxy'}, {e:'UPRO',u:'SPY',L:3,q:'B',hedge:'Benchmark ETF proxy'},
 {e:'SMCL',u:'SMCI',L:2,q:'A',hedge:'Exact stock'}, {e:'DJTU',u:'DJT',L:2,q:'A',hedge:'Exact stock'},
 {e:'MSTP',u:'MSTR',L:2,q:'A',hedge:'Exact stock'}, {e:'MRAL',u:'MARA',L:2,q:'A',hedge:'Exact stock'},
 {e:'CRWL',u:'CRWD',L:2,q:'A',hedge:'Exact stock'}, {e:'CIFU',u:'CIFR',L:2,q:'A',hedge:'Exact stock'},
 {e:'LCDL',u:'LCID',L:2,q:'C',hedge:'Historical reference',inactive:true,note:'Halted; issuer announced termination after negative NAV. Historical reference only.',source:'https://graniteshares.com/graniteshares-2x-long-lcid-daily-etf-nasdaq-lcdl-fund-delisting-negative-nav/'},
 {e:'RVNL',u:'RIVN',L:2,q:'A',hedge:'Exact stock'},
 {e:'LOFF',u:'SPCX',L:2,q:'A',hedge:'Exact stock',watchOnly:true,note:'SpaceX watchlist only. Launched June 2026; limited history.'},
 {e:'SPAL',u:'SPCX',L:2,q:'A',hedge:'Exact stock',watchOnly:true,note:'SpaceX watchlist only. Launched June 2026; limited history.'},
 {e:'SOXL',u:'SOXX',L:3,q:'B',hedge:'Benchmark ETF proxy'}, {e:'YINN',u:'FXI',L:3,q:'B',hedge:'Benchmark ETF proxy'},
 {e:'MNGZ',u:'FRUT',L:2,q:'A',hedge:'Exact ETF'}, {e:'XLCU',u:'XLC',L:3,q:'B',hedge:'Sector ETF proxy'}, {e:'XLPU',u:'XLP',L:3,q:'B',hedge:'Sector ETF proxy'},
 {e:'ASSX',u:'ASST',L:2,q:'A',hedge:'Exact stock'}, {e:'KATT',u:'PURR',L:2,q:'A',hedge:'Exact stock'}, {e:'MUG',u:'MU',L:2,q:'A',hedge:'Exact stock'},
 {e:'FIXX',u:'FIX',L:2,q:'A',hedge:'Exact stock'}, {e:'FLEL',u:'FLEX',L:2,q:'A',hedge:'Exact stock'}, {e:'STMX',u:'STM',L:2,q:'A',hedge:'Exact stock'},
 {e:'BNMC',u:'BMNR',L:2,q:'A',hedge:'Exact stock'}, {e:'CRWX',u:'CRWV',L:2,q:'A',hedge:'Exact stock'}, {e:'CIR',u:'CRCL',L:2,q:'A',hedge:'Exact stock'},
 {e:'QUA',u:'QBTS',L:2,q:'A',hedge:'Exact stock'}, {e:'SMRX',u:'SMR',L:2,q:'A',hedge:'Exact stock'}, {e:'HOOC',u:'HOOD',L:2,q:'A',hedge:'Exact stock'}, {e:'SOFC',u:'SOFI',L:2,q:'A',hedge:'Exact stock'}
];
const RESEARCH_PAIRS=new Set(['SMCL','DJTU','CONL','IONL','MSTP','MRAL','RDTL','CRWL','CIFU','LCDL','RVNL','LOFF','SPAL','MNGZ','XLCU','XLPU','ASSX','KATT','MUG','FIXX','FLEL','STMX','BNMC','CRWX','CIR','QUA','SMRX','HOOC','SOFC']);
const PRIORITY_PAIRS=new Set(['SMCL','CONL','DJTU','BNMC','CRWX','QUA','HOOC','KATT','MNGZ']);
function pairNote(p){return (RESEARCH_PAIRS.has(p.e)?'<span class="pill">Research list</span>':'')+(PRIORITY_PAIRS.has(p.e)?'<span class="pill">Priority research</span>':'')+(p.note?'<div class="tiny warn">'+esc(p.note)+(p.source?' <a href="'+esc(p.source)+'" target="_blank" rel="noopener">Issuer notice</a>':'')+'</div>':'');}
// Known corporate actions. The effective timestamp is when the security begins trading on the new share scale.
// MSTU: Fidelity notice supplied by the user — 1-for-10 reverse split, ex-date 2026-08-24.
const CORPORATE_ACTIONS=[{id:'MSTU-2026-08-24-RS10',e:'MSTU',leg:'short',type:'reverse_split',date:'2026-08-24',effectiveTs:Date.parse('2026-08-24T00:00:00-04:00'),numerator:1,denominator:10,label:'1-for-10 reverse split'}];
const R={}; const $=id=>document.getElementById(id); const now=()=>Date.now();
const keys={borrow:'etfEdgeBorrow',avail:'etfEdgeAvailability',planned:'etfEdgePlannedShort',borrowTs:'etfEdgeBorrowUpdatedAt',availTs:'etfEdgeAvailabilityUpdatedAt',trades:'etfEdgeOpenTradesV2',adjust:'etfEdgeAdjustmentsV1',snap:'etfEdgeBrokerSnapshotsV1',corp:'etfEdgeCorpActionStateV1'};
const journal=globalThis.__etfBootStore||new ETFData.Store(localStorage,navigator.locks);
let borrow,avail,planned,borrowTs,availTs,trades,adjustments,snapshots,corpState;
let editingTradeId=null,lastRefreshAt=0,lastSuccessAt=0,refreshRunning=false,refreshAbort=null,refreshNote='',refreshCache=new Map(),sk=localStorage.etfEdgeSortKey||'edge',sd=+(localStorage.etfEdgeSortDir||-1);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function hydrate(d){({borrow,avail,planned,borrowTs,availTs,trades,adjustments,snapshots,corpState}=ETFData.clone(d));for(const t of trades)if(!PAIRS.some(p=>p.e===t.e))PAIRS.push({e:t.e,u:t.u,L:+t.L,q:'C',hedge:'Imported pair — verify mapping'});}
hydrate(journal.data);
async function saveState(next,label){try{await journal.save(next,label);hydrate(journal.data);$('saveStatus').textContent='Saved to '+(journal.mode==='indexedDB'?'IndexedDB':'browser storage')+' at '+new Date().toLocaleTimeString();window.dispatchEvent(new CustomEvent('journal-saved'));renderAll();return true;}catch(e){hydrate(journal.data);globalThis.__etfLastSaveError={name:e?.name||'Error',message:String(e?.message||e),label:String(label||'Unknown action'),at:new Date().toISOString()};renderSafety();alert('ETF Edge could not save this change. Existing recorded trades were not overwritten.\n\nVersion: '+(globalThis.__etfBuild||'unknown')+'\nSite: '+location.hostname+'\nStorage: '+journal.mode+'\nError: '+(e?.name||'Error')+' — '+(e?.message||String(e))+'\n\nGo to Backup & recovery and select Run storage diagnosis, then share its report.');return false;}}
function draft(){return ETFData.clone(journal.data);}
function id(){return 'x_'+Date.now()+'_'+Math.random().toString(36).slice(2,8)}
function etDate(){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
async function persist(){return saveState({...draft(),borrow,avail,planned,borrowTs,availTs,trades,adjustments,snapshots,corpState},'Saved journal');}
function actionScale(a){return (+a.numerator||1)/(+a.denominator||1)}
function actionsFor(e){return CORPORATE_ACTIONS.filter(a=>a.e===e)}
function actionRelevantToHistory(a){return trades.some(t=>t.e===a.e&&((Number.isFinite(+t.openedTs)?+t.openedTs:Date.parse((t.openedAt||'1970-01-01')+'T00:00:00Z'))<a.effectiveTs))||adjustments.some(x=>x.e===a.e&&(x.ts||0)<a.effectiveTs)}
function applyCorporateActionState(){/* Calculation-only actions: never erase broker inputs on startup. */}
function initMigration(){/* No hard-coded trades; preserved legacy records are read by Store. */}
initMigration();
applyCorporateActionState();
const pairOptions=PAIRS.map(p=>`<option value="${p.e}">${p.e} / ${p.u} (${p.L}x)</option>`).join('');['tp','adjPair','snapPair'].forEach(x=>$(x).innerHTML=pairOptions);
function eligibleAdjustmentPairs(action=$('adjAction').value){
  const positions=ETFData.replay(journal.data);
  // A pair stays selectable until BOTH legs are closed, regardless of the selected action.
  return PAIRS.filter(p=>{
    const v=positions[p.e];
    return !!v&&(['cost','income'].includes(action)||v.longQty>0||v.shortQty>0);
  });
}
function refreshAdjustmentOptions(){
  const field=$('adjPair'),old=field.value,positions=ETFData.replay(journal.data),options=eligibleAdjustmentPairs();
  field.innerHTML=options.map(p=>{
    const v=positions[p.e];
    const remaining=v.longQty>0&&v.shortQty>0?'Both legs open':v.longQty>0?'Long '+v.longQty.toLocaleString()+' '+p.u+' remains':v.shortQty>0?'Short '+v.shortQty.toLocaleString()+' '+p.e+' remains':'Closed pair — costs only';
    return `<option value="${p.e}">${p.e} / ${p.u} (${p.L}x) — ${remaining}</option>`;
  }).join('');
  if(options.some(p=>p.e===old))field.value=old;
  field.disabled=!options.length;
  const notice=$('adjOpenOnlyNotice'),p=PAIRS.find(p=>p.e===field.value),v=p&&positions[p.e],action=$('adjAction').value;
  if(!notice)return;
  if(!v){notice.textContent='No recorded positions available for this action.';return;}
  if(!v.shortQty&&v.longQty>0)notice.textContent=`${p.e} short is already covered. ${v.longQty.toLocaleString()} ${p.u} shares remain; select Sell long to complete the exit.`;
  else if(!v.longQty&&v.shortQty>0)notice.textContent=`${p.u} long is already sold. ${v.shortQty.toLocaleString()} ${p.e} short shares remain; select Cover short to complete the exit.`;
  else if(!v.longQty&&!v.shortQty)notice.textContent='Both legs are closed; this pair is shown only for cost or income records.';
  else notice.textContent=`Open position: long ${v.longQty.toLocaleString()} ${p.u}, short ${v.shortQty.toLocaleString()} ${p.e}. Select the action for the leg you traded.`;
}
function adjPairChanged(){
  const p=ETFData.replay(journal.data)[$('adjPair').value];
  if(!p){refreshAdjustmentOptions();return;}
  const action=$('adjAction').value;
  // When only one leg remains, selecting the pair should suggest the only remaining exit.
  if(action==='short_cover'&&p.shortQty<=0&&p.longQty>0)$('adjAction').value='long_sell';
  else if(action==='long_sell'&&p.longQty<=0&&p.shortQty>0)$('adjAction').value='short_cover';
  adjActionChanged();
}

const settingKeys={target:'etfEdgeTargetLong',base:'etfEdgeBaseFunding',spread:'etfEdgeFundingSpread',fee:'etfEdgeFeeAllowance',buffer:'etfEdgeCostBuffer',band:'etfEdgeRebalanceThreshold',closeWindow:'etfEdgeCloseWindow',emergencyBand:'etfEdgeEmergencyBand'};
Object.keys(settingKeys).forEach(k=>{$(k).value=journal.data.settings[k]??ETFData.DEFAULTS[k];$(k).onchange=async()=>{let d=draft();d.settings[k]=$(k).value;if(!await saveState(d,'Changed '+k+' setting'))$(k).value=journal.data.settings[k];calcAll();renderAll()}});

function strategyCapitalValue(){let v=Number(journal.data.settings?.strategyCapital);return Number.isFinite(v)&&v>0?v:NaN}
function capitalAt(ts,embedded){if(Number.isFinite(+embedded)&&+embedded>0)return +embedded;let h=[...(journal.data.capitalHistory||[])].filter(x=>Number.isFinite(+x.amount)&&+x.amount>0&&+x.ts<=ts).sort((a,b)=>a.ts-b.ts);return h.length?+h.at(-1).amount:NaN}
async function saveStrategyCapital(){let input=$('strategyCapital'),v=Number(input.value);if(!(Number.isFinite(v)&&v>0)){input.value=Number.isFinite(strategyCapitalValue())?strategyCapitalValue():'';return alert('Enter the actual positive dollar amount of account equity/capital allocated to this strategy.');}let d=draft(),old=Number(d.settings.strategyCapital),ts=now();d.settings.strategyCapital=String(v);d.settings.strategyCapitalTs=String(ts);d.capitalHistory=Array.isArray(d.capitalHistory)?d.capitalHistory:[];if(!Number.isFinite(old)||Math.abs(old-v)>.005)d.capitalHistory.push({id:id(),ts,amount:v});await saveState(d,'Updated strategy capital');}
if($('strategyCapital')){$('strategyCapital').value=Number.isFinite(strategyCapitalValue())?strategyCapitalValue():'';$('strategyCapital').onchange=saveStrategyCapital;}

const avg=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:NaN;
const money=(x,d=0)=>Number.isFinite(x)?'$'+x.toLocaleString(undefined,{minimumFractionDigits:d,maximumFractionDigits:d}):'—';
const pct=(x,d=1)=>Number.isFinite(x)?x.toFixed(d)+'%':'—'; const px=x=>Number.isFinite(x)?'$'+x.toFixed(2):'—';
const etFmt=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',second:'2-digit'}), etTime=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'2-digit'});
function fmtET(ms){return Number.isFinite(ms)&&ms>0?etFmt.format(new Date(ms))+' ET':'—'}
function ageText(ms){if(!ms)return'unknown';let m=Math.max(0,Math.floor((now()-ms)/60000));if(m<1)return'<1 min';if(m<60)return m+' min';let h=Math.floor(m/60);if(h<48)return h+' hr';return Math.floor(h/24)+' days'}
function freshClass(ms,green=5,yellow=15){if(!ms)return{label:'Unknown age',cls:'stale'};let m=(now()-ms)/60000;if(m<green)return{label:'Fresh • '+ageText(ms),cls:'fresh'};if(m<=yellow)return{label:'Aging • '+ageText(ms),cls:'delay'};return{label:'Stale • '+ageText(ms),cls:'stale'}}
function inputFresh(ms){if(!ms)return{label:'Update now',cls:'stale',ok:false};let m=(now()-ms)/60000;if(m<=720)return{label:'Checked '+ageText(ms)+' ago',cls:'fresh',ok:true};if(m<=1440)return{label:'Checked '+ageText(ms)+' ago',cls:'delay',ok:true};return{label:'Stale • '+ageText(ms),cls:'stale',ok:false}}
async function hist(t){if(refreshCache.has(t))return refreshCache.get(t);let work=fetchHistory(t);refreshCache.set(t,work);return work;}
async function fetchHistory(t){let signal=refreshAbort?AbortSignal.any([refreshAbort.signal,AbortSignal.timeout(16000)]):AbortSignal.timeout(16000);let r=await fetch('/api/history?t='+encodeURIComponent(t),{signal});if(!r.ok)throw Error(t);let j=await r.json(),x=j?.chart?.result?.[0];if(!x)throw Error(t);let T=x.timestamp||[],q=x.indicators?.quote?.[0]||{},c=q.close||[],v=q.volume||[],a=x.indicators?.adjclose?.[0]?.adjclose||[],rows=[];for(let i=0;i<T.length;i++)if(Number.isFinite(c[i]))rows.push({ts:T[i],date:new Date(T[i]*1000).toISOString().slice(0,10),close:c[i],adjClose:Number.isFinite(a[i])?a[i]:c[i],volume:Number.isFinite(v[i])?v[i]:null});let splits=Object.values(x.events?.splits||{}).map(z=>({date:z.date,numerator:z.numerator,denominator:z.denominator,splitRatio:z.splitRatio})).sort((a,b)=>a.date-b.date);return{ticker:t,rows,splits,meta:x.meta||{}}}
function seriesValue(row){return Number.isFinite(row?.adjClose)?row.adjClose:row?.close}
function syntheticSplits(data){let out=[...(data.splits||[])],ticker=data.ticker||data.meta?.symbol;for(let a of CORPORATE_ACTIONS.filter(x=>x.e===ticker&&now()>=x.effectiveTs)){let exists=out.some(s=>Math.abs((s.date||0)*1000-a.effectiveTs)<3*86400000&&+s.numerator===+a.numerator&&+s.denominator===+a.denominator);if(!exists)out.push({date:Math.floor(a.effectiveTs/1000),numerator:a.numerator,denominator:a.denominator,splitRatio:`${a.numerator}:${a.denominator}`,synthetic:true})}return out.sort((x,y)=>(x.date||0)-(y.date||0))}
function normalizedRows(data){let z=(data.rows||[]).map(r=>({...r,_v:seriesValue(r)}));for(let s of syntheticSplits(data)){let scale=(+s.denominator||1)/(+s.numerator||1);if(!(scale>0)||Math.abs(scale-1)<1e-9)continue;let idx=z.findIndex(r=>(r.ts||0)>=(s.date||0));if(idx<=0)continue;let prev=z[idx-1]._v,cur=z[idx]._v,ratio=cur/prev;if(!(prev>0&&cur>0&&ratio>0))continue;let looksUnadjusted=Math.abs(Math.log(ratio/scale))<Math.log(1.75)&&Math.abs(Math.log(ratio/scale))+Math.log(1.5)<Math.abs(Math.log(ratio));if(looksUnadjusted)for(let i=0;i<idx;i++)z[i]._v*=scale}return z}
function returns(a,b){let ar=normalizedRows(a),br=normalizedRows(b),m=new Map(br.map(x=>[x.date,x._v])),z=ar.filter(x=>m.has(x.date)).map(x=>[x._v,m.get(x.date)]).filter(x=>x.every(Number.isFinite)),o=[];for(let i=1;i<z.length;i++)if(z[i-1][0]>0&&z[i-1][1]>0)o.push({e:z[i][0]/z[i-1][0]-1,u:z[i][1]/z[i-1][1]-1});return o}
function drag(rr,L,n){let a=rr.slice(-n);return a.length<n?NaN:avg(a.map(x=>L*x.u-x.e))*252*100}
function beta(rr){let a=rr.slice(-60);if(a.length<20)return NaN;let mx=avg(a.map(x=>x.u)),my=avg(a.map(x=>x.e)),v=a.reduce((s,x)=>s+(x.u-mx)**2,0),c=a.reduce((s,x)=>s+(x.u-mx)*(x.e-my),0);return v?c/v:NaN}
function normal(r){return Math.max(0,(r.L-1)*((+$('base').value||0)+(+ $('spread').value||0))+(+$('fee').value||0))}
function gb(e){return e in borrow?borrow[e]:''} function ga(e){return e in avail?avail[e]:''} function gp(e){return e in planned?planned[e]:''}
function edge(r){r.normal=normal(r);r.excess=r.drag-r.normal;let b=parseFloat(gb(r.e));r.breakEvenBorrow=Math.max(0,r.excess-(+$('buffer').value||0));return Number.isFinite(b)?r.breakEvenBorrow-b:NaN}
function calcAll(){Object.values(R).forEach(r=>{if(!r.err)r.edge=edge(r)})}
async function pair(p){try{let[a,b]=await Promise.all([hist(p.e),hist(p.u)]),rr=returns(a,b),d30=drag(rr,p.L,30),d90=drag(rr,p.L,90),d252=drag(rr,p.L,252),parts=[[d30,.2],[d90,.3],[d252,.5]].filter(x=>Number.isFinite(x[0])),w=parts.reduce((s,x)=>s+x[1],0),d=w?parts.reduce((s,x)=>s+x[0]*x[1],0)/w:NaN,ets=(a.meta?.regularMarketTime||a.rows.at(-1)?.ts||0)*1000,uts=(b.meta?.regularMarketTime||b.rows.at(-1)?.ts||0)*1000,ep=a.meta?.regularMarketPrice||a.rows.at(-1)?.close,up=b.meta?.regularMarketPrice||b.rows.at(-1)?.close,an=normalizedRows({...a,rows:a.rows.map(x=>({...x,adjClose:x.close}))}),bn=normalizedRows({...b,rows:b.rows.map(x=>({...x,adjClose:x.close}))}),prevE=an.at(-2)?._v,prevU=bn.at(-2)?._v,todayE=Number.isFinite(prevE)&&prevE>0?ep/prevE-1:NaN,todayU=Number.isFinite(prevU)&&prevU>0?up/prevU-1:NaN,reg=a.meta?.currentTradingPeriod?.regular||{};let r={...p,drag:d,d30,d90,d252,beta:beta(rr),historyDays:rr.length,ep,up,ets,uts,oldestTs:([ets,uts].filter(Boolean).length?Math.min(...[ets,uts].filter(Boolean)):0),todayE,todayU,todayResidual:Number.isFinite(todayE)&&Number.isFinite(todayU)?(p.L*todayU-todayE)*100:NaN,regularStart:(reg.start||0)*1000,regularEnd:(reg.end||0)*1000,prevE,prevU,splitCount:syntheticSplits(a).length+syntheticSplits(b).length};r.edge=edge(r);R[p.e]=r}catch(err){R[p.e]=R[p.e]?.ep>0?{...R[p.e],failed:true,errorAt:now()}:{...p,err:1,errorAt:now()}}}
function phase(r){let t=now(),win=(+$('closeWindow').value||15)*60000;if(!r.regularStart||!r.regularEnd)return'unknown';if(t<r.regularStart)return'pre';if(t>=r.regularEnd)return'post';if(t>=r.regularEnd-win)return'closing';return'regular'}
function activePrices(e){let r=R[e],s=snapshots[e],fresh=s&&now()>=s.ts&&now()-s.ts<=30*60000;if(fresh&&+s.ep>0&&+s.up>0)return{ep:+s.ep,up:+s.up,source:'Fidelity snapshot',ts:s.ts};return r&&r.ep>0&&r.up>0?{ep:r.ep,up:r.up,source:r.failed?'Yahoo — last valid, refresh failed':'Yahoo',ts:r.oldestTs,failed:!!r.failed}:null;}
function ledger(e){const p=PAIRS.find(x=>x.e===e);if(!p)return null;let computed;try{computed=ETFData.replay(journal.data)[e]}catch{return null}if(!computed)return null;let baseLots=trades.filter(t=>t.e===e),pr=activePrices(e),closed=computed.longQty===0&&computed.shortQty===0,unreal=closed?0:pr?computed.longQty*(pr.up-computed.longAvg)+computed.shortQty*(computed.shortAvg-pr.ep):NaN;return{...p,...computed,lotCount:baseLots.length,firstOpenedAt:baseLots.map(t=>t.openedAt).sort()[0],unreal,gross:computed.realized+unreal,net:computed.realized+unreal-computed.costs+computed.income,prices:pr,closed,corpApplied:actionsFor(e).filter(a=>now()>=a.effectiveTs&&actionRelevantToHistory(a)).map(a=>({...a,fractional:Math.abs(computed.shortQty-Math.round(computed.shortQty))>1e-8}))};}

function allLedgers(){return PAIRS.map(p=>ledger(p.e)).filter(x=>x&&(x.longQty>0||x.shortQty>0))}
function targetAdjustment(acct){if(!acct.prices||acct.longQty<=0||acct.shortQty<=0)return null;let {ep,up}=acct.prices,longMV=acct.longQty*up,shortMV=acct.shortQty*ep,ratio=shortMV*acct.L/longMV*100,idealShort=longMV/(acct.L*ep),diff=idealShort-acct.shortQty;return{longMV,shortMV,ratio,idealShort,diff}}
function arbStatus(r,prices){if(!r||r.err||!prices)return{label:'Unknown',cls:'neutral',text:'Need current prices.'};let eRet=Number.isFinite(r.prevE)&&r.prevE>0?prices.ep/r.prevE-1:r.todayE,uRet=Number.isFinite(r.prevU)&&r.prevU>0?prices.up/r.prevU-1:r.todayU,res=Number.isFinite(eRet)&&Number.isFinite(uRet)?(r.L*uRet-eRet)*100:NaN;if(!Number.isFinite(res))return{label:'Unknown',cls:'neutral',text:'Not enough session data.'};let target=pct(r.L*uRet*100,2),actual=pct(eRet*100,2);if(res>.25)return{label:'WORKING TODAY',cls:'good',text:`Target ${target}; actual ${actual}. ETF is short by ${res.toFixed(2)} percentage points.`};if(res<-.25)return{label:'AGAINST YOU TODAY',cls:'bad',text:`Target ${target}; actual ${actual}. ETF is ahead by ${Math.abs(res).toFixed(2)} percentage points.`};return{label:'ROUGHLY ON TARGET',cls:'neutral',text:`Target ${target}; actual ${actual}. Difference ${res.toFixed(2)} percentage points.`}}
function borrowStatus(e,r,acct){let b=parseFloat(gb(e)),f=inputFresh(borrowTs[e]),be=r&&!r.err?r.breakEvenBorrow:NaN;if(!Number.isFinite(b))return{label:'UPDATE BORROW',cls:'bad',text:'Enter the current Fidelity borrow rate before relying on the trade screen.'};let run=acct?.prices&&acct.shortQty>0?acct.shortQty*acct.prices.ep*b/100:NaN,base=`${pct(b,2)} borrow`;if(Number.isFinite(be))base+=` vs ~${pct(be,1)} screening break-even`;if(!f.ok)return{label:'RECHECK FIDELITY',cls:'warn',text:base+`. Borrow input is ${f.label.toLowerCase()}.`};if(Number.isFinite(be)&&b>=be)return{label:'EDGE USED UP',cls:'bad',text:base+'. At this screen estimate, borrow consumes the expected excess edge.'};return{label:'BORROW OK',cls:'good',text:base+(Number.isFinite(run)?`; current annual run-rate about ${money(run)} (~${money(run/360,2)}/day rough).`:'.')}}
function corporateActionGate(acct){let recent=(acct.corpApplied||[]).filter(a=>now()>=a.effectiveTs&&now()<a.effectiveTs+3*86400000);if(!recent.length)return null;let a=recent.at(-1),snap=snapshots[acct.e],verified=snap&&snap.ts>=a.effectiveTs&&borrowTs[acct.e]>=a.effectiveTs&&availTs[acct.e]>=a.effectiveTs;if(verified&&!a.fractional)return null;let expected=a.leg==='short'?acct.shortQty:acct.longQty,frac=a.fractional?' The calculated post-split quantity is fractional, so Fidelity may use cash-in-lieu or another adjustment.':'';return{label:'VERIFY SPLIT IN FIDELITY',cls:'risk',reason:`${acct.e} had a ${a.label} on ${a.date}. The tracker adjusted the pre-split share count and cost basis automatically and now expects about ${expected.toLocaleString(undefined,{maximumFractionDigits:4})} ${acct.e} shares on that leg.${frac} Confirm the actual post-split position, then enter fresh Fidelity price, borrow, and availability before acting.`}}
function decision(acct){let r=R[acct.e],pr=acct.prices,adj=targetAdjustment(acct),ph=r&&!r.err?phase(r):'unknown',qf=r&&!r.err?freshClass(r.oldestTs):{cls:'stale',label:'No data'},bs=borrowStatus(acct.e,r,acct),arb=arbStatus(r,pr),band=+$('band').value||10,em=+$('emergencyBand').value||20,cg=corporateActionGate(acct);if(cg)return{...cg,arb,bs,adj,qf,ph};if(pr?.failed)return{label:'REFRESH FAILED — CHECK QUOTES',cls:'risk',reason:'The last valid prices are shown for context. Rebalance instructions are paused until prices refresh.',arb,bs,adj,qf,ph};if(!pr||!adj)return{label:'CHECK POSITION DATA',cls:'risk',reason:'Need both long and short quantities plus current prices.',arb,bs,adj,qf,ph};if(qf.cls==='stale'&&pr.source!=='Fidelity snapshot')return{label:'CHECK LIVE FIDELITY QUOTES',cls:'risk',reason:'Market data is stale. Do not rebalance from an old quote.',arb,bs,adj,qf,ph};if(bs.label==='UPDATE BORROW')return{label:'UPDATE BORROW FIRST',cls:'risk',reason:'Borrow is a core cost and can change quickly.',arb,bs,adj,qf,ph};if(bs.label==='RECHECK FIDELITY')return{label:'RECHECK FIDELITY BORROW',cls:'check',reason:'Your borrow input is old. Refresh the rate before relying on a hold or rebalance decision.',arb,bs,adj,qf,ph};if(bs.label==='EDGE USED UP')return{label:'REVIEW THESIS / BORROW',cls:'risk',reason:'Current borrow is at or above the screen break-even estimate.',arb,bs,adj,qf,ph};let dist=Math.abs(adj.ratio-100);if(ph==='closing'){if(dist>band&&pr.source!=='Fidelity snapshot')return{label:'ENTER LIVE FIDELITY PRICES',cls:'check',reason:`Yahoo indicates a ${pct(adj.ratio)} hedge. Enter fresh Fidelity prices before executing a near-close rebalance.`,arb,bs,adj,qf,ph};if(adj.ratio>100+band)return{label:`COVER ~${Math.max(1,Math.round(-adj.diff))} ${acct.e} NEAR CLOSE`,cls:'risk',reason:`Using your fresh Fidelity snapshot, the indicative hedge is ${pct(adj.ratio)} and is outside your ±${band}% close-time band.`,arb,bs,adj,qf,ph};if(adj.ratio<100-band){let af=inputFresh(availTs[acct.e]);if(!af.ok)return{label:'CHECK FIDELITY SHORT AVAILABILITY',cls:'check',reason:`The hedge suggests adding short, but the availability input is ${af.label.toLowerCase()}. Refresh it before adding shares.`,arb,bs,adj,qf,ph};let a=parseFloat(ga(acct.e)),need=Math.max(1,Math.round(adj.diff));if(Number.isFinite(a)&&need>a){let targetLong=acct.shortQty*pr.ep*acct.L/pr.up,trim=Math.max(1,Math.round(acct.longQty-targetLong));return{label:`BORROW LIMITED — CONSIDER TRIMMING ~${trim} ${acct.u}`,cls:'risk',reason:`Hedge is ${pct(adj.ratio)}, but shown short availability may not cover the needed ${need} shares.`,arb,bs,adj,qf,ph}}return{label:`SHORT ~${need} MORE ${acct.e} NEAR CLOSE`,cls:'risk',reason:`Using your fresh Fidelity snapshot, the indicative hedge is ${pct(adj.ratio)} and is outside your ±${band}% close-time band.`,arb,bs,adj,qf,ph}}return{label:'HOLD — NO REBALANCE',cls:'hold',reason:`Near the close, the indicative hedge is ${pct(adj.ratio)}, inside your ${100-band}%–${100+band}% band.`,arb,bs,adj,qf,ph}}
if(ph==='regular'&&dist>em){if(pr.source!=='Fidelity snapshot')return{label:'CONFIRM LIVE FIDELITY PRICES NOW',cls:'risk',reason:`Yahoo indicates an unusually large hedge drift of ${pct(adj.ratio)}. Enter live Fidelity prices before acting.`,arb,bs,adj,qf,ph};return{label:'RISK CHECK NOW',cls:'risk',reason:`Using your Fidelity snapshot, the indicative hedge is ${pct(adj.ratio)}, beyond the emergency ±${em}% intraday band.`,arb,bs,adj,qf,ph}};if(ph==='regular'&&dist>band)return{label:'HOLD FOR NOW — RECHECK NEAR CLOSE',cls:'check',reason:`Indicative hedge is ${pct(adj.ratio)}, outside the close-time band, but daily-reset leverage can drift intraday. If prices stay here into the close, the estimated adjustment is ${adj.diff<0?'cover '+Math.round(-adj.diff):'short '+Math.round(adj.diff)+' more'} ${acct.e}.`,arb,bs,adj,qf,ph};if(ph==='regular')return{label:'HOLD',cls:'hold',reason:`Indicative hedge is ${pct(adj.ratio)} and no close-time rebalance is currently needed.`,arb,bs,adj,qf,ph};if(ph==='post')return{label:'MARKET CLOSED — REVIEW NEXT SESSION',cls:'info',reason:`Last indicative hedge is ${pct(adj.ratio)}. Use fresh Fidelity quotes before the next adjustment.`,arb,bs,adj,qf,ph};return{label:'WAIT FOR REGULAR SESSION',cls:'info',reason:`Indicative hedge is ${pct(adj.ratio)}. Use the regular-session close for the normal rebalance check.`,arb,bs,adj,qf,ph}}

function renderDecision(){let L=allLedgers();if(!L.length){$('decisionCenter').innerHTML='<div class="note">No open paired positions are recorded. Add your actual fills below, then this section will tell you what needs attention.</div>';return}$('decisionCenter').innerHTML=L.map(a=>{let d=decision(a),r=R[a.e],ad=d.adj,src=a.prices?`${a.prices.source}${a.prices.source==='Fidelity snapshot'?' • '+ageText(a.prices.ts)+' ago':''}`:'No price',b=d.bs,arb=d.arb,df=d.qf;return`<div class="pairCard"><div class="decisionHead"><div><div class="big">${a.e} / ${a.u}</div><div class="sourceLine">${src}</div></div><span class="decisionBadge ${d.cls}">${d.label}</span></div><div class="statusLine">${d.reason}</div><div class="grid" style="margin-top:10px"><div class="metric"><span class="tiny muted">ARB TODAY</span><b class="${arb.cls}">${arb.label}</b><div class="tiny">${arb.text}</div></div><div class="metric"><span class="tiny muted">HEDGE</span><b>${ad?pct(ad.ratio):'—'}</b><div class="tiny">Indicative next-reset hedge. Normal target 100%.</div></div><div class="metric"><span class="tiny muted">BORROW</span><b class="${b.cls}">${b.label}</b><div class="tiny">${b.text}</div></div><div class="metric"><span class="tiny muted">DATA</span><b class="${df.cls==='fresh'?'good':df.cls==='delay'?'warn':'bad'}">${a.prices?.source==='Fidelity snapshot'?'FIDELITY SNAPSHOT':df.label.split(' • ')[0]}</b><div class="tiny">${a.prices?.source==='Fidelity snapshot'?fmtET(a.prices.ts):r&&!r.err?`ETF ${fmtET(r.ets)}<br>Hedge ${fmtET(r.uts)}`:'No market data'}</div></div></div><div class="note small" style="margin-top:10px"><b>Position:</b> long ${a.longQty.toLocaleString()} ${a.u} / short ${a.shortQty.toLocaleString()} ${a.e}. <b>Gross P&L:</b> <span class="${a.gross>=0?'good':'bad'}">${money(a.gross)}</span>${a.costs?` • recorded costs ${money(a.costs)} • net ${money(a.net)}`:''}.</div></div>`}).join('')}
function renderPositions(){let L=allLedgers(),TL=0,TS=0,G=0,C=0;for(let a of L){if(a.prices){TL+=a.longQty*a.prices.up;TS+=a.shortQty*a.prices.ep}G+=a.gross;C+=a.costs} $('positionSummary').innerHTML=`<div class="metric"><span class="tiny muted">Open pairs</span><b class="headlineValue">${L.length}</b></div><div class="metric"><span class="tiny muted">Current long / short MV</span><b>${money(TL)} / ${money(TS)}</b></div><div class="metric"><span class="tiny muted">Gross P&L</span><b class="${G>=0?'good':'bad'}">${money(G)}</b></div><div class="metric"><span class="tiny muted">Recorded costs</span><b>${money(C)}</b></div>`;if(!L.length){$('positions').innerHTML='<tr><td colspan="8" class="muted">No open paired positions.</td></tr>';return}$('positions').innerHTML=L.map(a=>{let ad=targetAdjustment(a),d=decision(a),b=parseFloat(gb(a.e)),run=a.prices&&Number.isFinite(b)?a.shortQty*a.prices.ep*b/100:NaN;return`<tr><td><b>${a.e}/${a.u}</b><div class="tiny muted">${a.L}x • ${a.hedge}</div></td><td>Long <b>${a.longQty.toLocaleString()} ${a.u}</b><br>Short <b>${a.shortQty.toLocaleString()} ${a.e}</b><div class="tiny muted">${a.prices?`${a.prices.source}: ${a.u} ${px(a.prices.up)} / ${a.e} ${px(a.prices.ep)}`:'No current price'}</div></td><td>${a.longQty?`${a.u} ${money(a.longAvg,3)}`:'—'}<br>${a.shortQty?`${a.e} ${money(a.shortAvg,3)}`:'—'}</td><td><b class="${a.gross>=0?'good':'bad'}">${money(a.gross)}</b><div class="tiny muted">Realized ${money(a.realized)}<br>Unrealized ${money(a.unreal)}</div></td><td>${money(a.costs)}<div class="tiny muted">Net ${money(a.net)}</div></td><td><b>${ad?pct(ad.ratio):'—'}</b><div class="tiny muted">Use near close for normal rebalance</div></td><td>${Number.isFinite(run)?`${money(run)}/yr<div class="tiny muted">~${money(run/360,2)}/day rough</div>`:'Update borrow'}</td><td><span class="act ${d.cls==='hold'?'ok':d.cls==='risk'?'alert':'wait'}">${d.label}</span></td></tr>`}).join('')}
async function saveTrade(){let e=$('tp').value,p=PAIRS.find(x=>x.e===e),ls=+$('tls').value,lf=+$('tlf').value,ss=+$('tss').value,sf=+$('tsf').value;if(!p||![ls,lf,ss,sf].every(x=>Number.isFinite(x)&&x>0))return alert('Enter valid shares and fills for both legs.');let d=draft();if(editingTradeId){let t=d.trades.find(x=>x.id===editingTradeId);if(!t)return alert('This lot no longer exists. Reload first.');if(t.e!==e)return alert('Keep the original pair when correcting a lot.');Object.assign(t,{longShares:ls,longFill:lf,shortShares:ss,shortFill:sf});}else{let ts=$('tradeWhen').value?new Date($('tradeWhen').value).getTime():now();d.trades.push({id:id(),e,u:p.u,L:p.L,longShares:ls,longFill:lf,shortShares:ss,shortFill:sf,openedAt:new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(ts)),openedTs:ts,borrowAtEntry:parseFloat(gb(e))||null,availAtEntry:ga(e)===''?null:+ga(e)});}if(await saveState(d,editingTradeId?'Corrected entry lot':'Added entry lot'))clearTradeForm();}

function clearTradeForm(){editingTradeId=null;['tls','tlf','tss','tsf'].forEach(x=>$(x).value='');$('tradeSaveBtn').textContent='Save New Lot'}
function editTrade(tid){let t=trades.find(x=>x.id===tid);if(!t)return;let ca=actionsFor(t.e).find(a=>now()>=a.effectiveTs&&((Number.isFinite(+t.openedTs)?+t.openedTs:Date.parse((t.openedAt||'1970-01-01')+'T00:00:00Z'))<a.effectiveTs));if(ca&&!confirm(`This is a pre-split historical ${t.e} lot. The tracker already adjusts it for the ${ca.label}. Edit only if the ORIGINAL fill was entered incorrectly. Continue?`))return;editingTradeId=tid;$('tp').value=t.e;$('tls').value=t.longShares;$('tlf').value=t.longFill;$('tss').value=t.shortShares;$('tsf').value=t.shortFill;$('tradeSaveBtn').textContent='Update This Lot';window.scrollTo({top:$('tp').getBoundingClientRect().top+window.scrollY-100,behavior:'smooth'})}
async function deleteTrade(tid){let d=draft(),t=d.trades.find(x=>x.id===tid);if(!t)return;if(!confirm('Archive this entry lot? It stays recoverable. If later exits depend on it, the change will be blocked.'))return;d.archive.push({id:id(),kind:'trade',record:t,archivedAt:now()});d.trades=d.trades.filter(x=>x.id!==tid);await saveState(d,'Archived entry lot');}
function adjActionChanged(){let c=['cost','income'].includes($('adjAction').value);$('adjSharesLabel').textContent=c?'Amount $':'Shares';$('adjPriceLabel').textContent=c?'Not used':'Fill price';$('adjPrice').disabled=c;$('costCategory').hidden=!c;refreshAdjustmentOptions();}
async function saveAdjustment(){
  let e=$('adjPair').value,a=$('adjAction').value;
  if(!eligibleAdjustmentPairs(a).some(p=>p.e===e))return alert('Select a recorded position.');
  const current=ETFData.replay(journal.data)[e],pair=PAIRS.find(p=>p.e===e);
  if(a==='short_cover'&&current.shortQty<=0)return alert(`No ${e} short shares remain. Choose Sell long to record your ${pair.u} sale.`);
  if(a==='long_sell'&&current.longQty<=0)return alert(`No ${pair.u} long shares remain. Choose Cover short to record your ${e} cover.`);
  let note=$('adjNote').value.trim(),d=draft(),ts=$('adjustWhen').value?new Date($('adjustWhen').value).getTime():now(),x={id:id(),e,action:a,ts,note};
  if(['cost','income'].includes(a)){
    x.cost=+$('adjShares').value;x.category=$('costCategory').value;
  }else{
    x.shares=+$('adjShares').value;x.price=+$('adjPrice').value;
    if(!Number.isFinite(x.shares)||x.shares<=0||!Number.isFinite(x.price)||x.price<=0)return alert('Enter a positive share quantity and actual fill price.');
    if(a==='short_cover'&&x.shares>current.shortQty+1e-8)return alert(`Only ${current.shortQty.toLocaleString()} ${e} shares remain short.`);
    if(a==='long_sell'&&x.shares>current.longQty+1e-8)return alert(`Only ${current.longQty.toLocaleString()} ${pair.u} shares remain long.`);
  }
  d.adjustments.push(x);
  if(await saveState(d,'Recorded '+a.replace('_',' ')+' for '+e))['adjShares','adjPrice','adjNote','adjustWhen'].forEach(k=>$(k).value='');
}

async function deleteAdjustment(aid){let d=draft(),a=d.adjustments.find(x=>x.id===aid);if(!a||!confirm('Archive this journal item? You can recover it below.'))return;d.archive.push({id:id(),kind:'adjustment',record:a,archivedAt:now()});d.adjustments=d.adjustments.filter(x=>x.id!==aid);await saveState(d,'Archived journal item');}
function renderJournal(){if(!trades.length)$('lots').innerHTML='<tr><td colspan="7" class="muted">No entry lots.</td></tr>';else $('lots').innerHTML=[...trades].sort((a,b)=>(+a.openedTs||Date.parse((a.openedAt||'1970-01-01')+'T00:00:00Z'))-(+b.openedTs||Date.parse((b.openedAt||'1970-01-01')+'T00:00:00Z'))).map(t=>{let enL=t.longShares*t.longFill,enS=t.shortShares*t.shortFill,ratio=enL?enS*t.L/enL*100:NaN,when=Number.isFinite(+t.openedTs)?fmtET(+t.openedTs):(t.openedAt||'—'),ctx=t.borrowAtEntry!=null&&Number.isFinite(+t.borrowAtEntry)?`${pct(+t.borrowAtEntry,2)} borrow${t.availAtEntry!=null&&Number.isFinite(+t.availAtEntry)?` • ${(+t.availAtEntry).toLocaleString()} avail.`:''}`:'Not captured';return`<tr><td><b>${t.e}/${t.u}</b>${actionsFor(t.e).some(a=>(Number.isFinite(+t.openedTs)?+t.openedTs:Date.parse((t.openedAt||'1970-01-01')+'T00:00:00Z'))<a.effectiveTs)?'<div class="tiny warn">Pre-split historical fill — current position is adjusted automatically after the effective date.</div>':''}</td><td>${when}</td><td>${t.longShares} ${t.u} @ ${money(+t.longFill,3)}</td><td>${t.shortShares} ${t.e} @ ${money(+t.shortFill,3)}</td><td>${pct(ratio)}</td><td>${ctx}</td><td><button class="secondary" onclick="editTrade('${t.id}')">Edit</button> <button class="dangerBtn" onclick="deleteTrade('${t.id}')">Archive</button></td></tr>`}).join('');let names={short_cover:'Cover short',short_add:'Add short',long_buy:'Buy long',long_sell:'Sell long',cost:'Cost / fee',income:'Income / dividend'},auto=CORPORATE_ACTIONS.filter(a=>now()>=a.effectiveTs&&actionRelevantToHistory(a)).map(a=>({id:'auto_'+a.id,e:a.e,ts:a.effectiveTs,action:'corp',note:`Automatic ${a.label}. Original fills are preserved; current share quantity and basis are split-adjusted for calculations.`,corp:a})),items=[...adjustments,...auto].sort((a,b)=>b.ts-a.ts);if(!items.length)$('adjustments').innerHTML='<tr><td colspan="7" class="muted">No rebalances, costs, or corporate actions recorded.</td></tr>';else $('adjustments').innerHTML=items.map(a=>a.action==='corp'?`<tr><td><b>${a.e}</b></td><td>${a.corp.date}</td><td>Automatic reverse split</td><td>${a.corp.numerator}-for-${a.corp.denominator}</td><td>Basis ×${(a.corp.denominator/a.corp.numerator).toFixed(0)}</td><td>${a.note}</td><td><span class="tiny muted">automatic</span></td></tr>`:`<tr><td><b>${a.e}</b></td><td>${fmtET(a.ts)}</td><td>${esc(names[a.action]||a.action)}</td><td>${['cost','income'].includes(a.action)?money(+a.cost):(+a.shares).toLocaleString()+' shares'}</td><td>${['cost','income'].includes(a.action)?'—':money(+a.price,3)}</td><td>${esc(a.note||'—')}</td><td><button class="dangerBtn" onclick="deleteAdjustment('${a.id}')">Archive</button></td></tr>`).join('')}
async function saveSnapshot(){let e=$('snapPair').value,ep=+$('snapETF').value,up=+$('snapUnder').value,b=$('snapBorrow').value,a=$('snapAvail').value;if(!(ep>0&&up>0))return alert('Enter both live Fidelity prices.');let d=draft();d.snapshots[e]={ep,up,ts:now()};if(b!==''){d.borrow[e]=b;d.borrowTs[e]=now();d.borrowHistory.push({id:id(),e,rate:+b,ts:now()});}if(a!==''){d.avail[e]=a;d.availTs[e]=now();}if(await saveState(d,'Saved Fidelity snapshot for '+e)){$('snapMsg').textContent='Saved '+e+' snapshot at '+fmtET(now())+'. It overrides Yahoo for 30 minutes.';calcAll();renderAll();}}

async function commitB(e,v){let d=draft();if(v==='')delete d.borrow[e];else d.borrow[e]=v;d.borrowTs[e]=now();d.borrowHistory.push({id:id(),e,rate:v===''?null:+v,ts:now()});await saveState(d,'Updated '+e+' borrow');calcAll();renderAll();}
async function commitA(e,v){let d=draft();if(v==='')delete d.avail[e];else d.avail[e]=v;d.availTs[e]=now();await saveState(d,'Updated '+e+' availability');}
async function commitP(e,v){let d=draft();if(v==='')delete d.planned[e];else d.planned[e]=v;await saveState(d,'Updated '+e+' planned shares');}
function setup(r){let pr=activePrices(r.e)||{ep:r.ep,up:r.up},a=parseFloat(ga(r.e)),p=parseFloat(gp(r.e)),manual=Number.isFinite(p)&&p>0,ss=manual?Math.round(p):Math.max(1,Math.round(((+$('target').value||10000)/r.L)/pr.ep)),limited=false;if(Number.isFinite(a)&&ss>a){limited=true;if(!manual)ss=Math.max(0,Math.floor(a))}let smv=ss*pr.ep,lmv=smv*r.L;return{ss,smv,lmv,ls:lmv/pr.up,use:Number.isFinite(a)&&a>0?ss/a*100:NaN,limited,manual,pr}}
function screenRating(r){if(r.inactive)return{rank:-2,label:'HALTED / WIND-DOWN',cls:'bad',why:r.note};if(r.watchOnly)return{rank:-1,label:'WATCHLIST ONLY',cls:'warn',why:r.note};if(r.failed||r.err||!(r.ep>0&&r.up>0)||freshClass(r.oldestTs).cls==='stale')return{rank:0,label:'CHECK PRICE DATA',cls:'warn',why:'Prices are missing, stale or a refresh failed'};let b=parseFloat(gb(r.e)),bf=inputFresh(borrowTs[r.e]),af=inputFresh(availTs[r.e]),a=parseFloat(ga(r.e)),p=parseFloat(gp(r.e)),betaDev=Number.isFinite(r.beta)?Math.abs(r.beta/r.L-1):1,windows=[r.d30,r.d90,r.d252].filter(Number.isFinite),positive=windows.filter(x=>x>0).length,ca=actionsFor(r.e).find(x=>x.effectiveTs>now()&&x.effectiveTs-now()<=7*86400000),recentCa=actionsFor(r.e).find(x=>now()>=x.effectiveTs&&now()-x.effectiveTs<=3*86400000);if(ca)return{rank:.3,label:'SPLIT SOON — WAIT',cls:'warn',why:`${ca.label} on ${ca.date}; recheck price, borrow and availability after the split`};if(recentCa&&!(borrowTs[r.e]>=recentCa.effectiveTs&&availTs[r.e]>=recentCa.effectiveTs))return{rank:.3,label:'VERIFY POST-SPLIT',cls:'warn',why:'Refresh Fidelity borrow and availability on the new share scale'};if(!Number.isFinite(b))return{rank:0,label:'UPDATE BORROW',cls:'bad',why:'Need current borrow rate'};if(!bf.ok)return{rank:.5,label:'RECHECK BORROW',cls:'warn',why:'Borrow input is old'};if(!Number.isFinite(a))return{rank:.6,label:'CHECK AVAIL.',cls:'warn',why:'Need current short availability'};if(!af.ok)return{rank:.7,label:'RECHECK AVAIL.',cls:'warn',why:'Availability input is old'};if(Number.isFinite(p)&&p>a)return{rank:.2,label:'NOT ENOUGH BORROW',cls:'bad',why:'Planned short exceeds availability'};if(r.historyDays<45)return{rank:.8,label:'LOW HISTORY',cls:'warn',why:'Too little history'};if(betaDev>.25)return{rank:.9,label:'TRACKING MISMATCH',cls:'bad',why:'Actual beta far from official target'};if(positive<Math.min(2,windows.length))return{rank:1,label:'INCONSISTENT',cls:'warn',why:'Drag not persistent across windows'};if(!Number.isFinite(r.edge)||r.edge<4)return{rank:1,label:'SKIP',cls:'bad',why:'Net excess edge too small'};if(r.edge<8)return{rank:2,label:'WATCH',cls:'warn',why:'Some edge, but not strong'};return{rank:3,label:r.q==='A'?'READY TO REVIEW':'REVIEW PROXY RISK',cls:r.q==='A'?'good':'warn',why:r.q==='A'?'Passes current screen gates':'Tradable proxy adds basis risk'}}
function val(r,k){if(k==='pair')return r.e;if(k==='edge')return r.edge;if(k==='borrow')return parseFloat(gb(r.e));if(k==='avail')return parseFloat(ga(r.e));if(k==='planned')return parseFloat(gp(r.e));if(k==='rating')return r.err?-1:screenRating(r).rank}
function sortBy(k){if(sk===k)sd*=-1;else{sk=k;sd=k==='pair'?1:-1}localStorage.etfEdgeSortKey=sk;localStorage.etfEdgeSortDir=sd;renderScreen()}
function renderCorporateActions(){let soon=CORPORATE_ACTIONS.filter(a=>now()<a.effectiveTs&&a.effectiveTs-now()<=7*86400000),recent=CORPORATE_ACTIONS.filter(a=>now()>=a.effectiveTs&&now()-a.effectiveTs<=3*86400000),list=[...recent,...soon];if(!list.length){$('corpActionBar').innerHTML='';return}$('corpActionBar').innerHTML=list.map(a=>{if(now()<a.effectiveTs)return`<div class="corpAlert"><b>Corporate action alert: ${a.e} ${a.label} on ${a.date}.</b> On the effective date, 10 old shares become 1 new share and the price/cost-basis scale should be about 10× higher. The tracker will normalize the price history and automatically adjust any pre-split ${a.e} position in its accounting while preserving the original fills and broker inputs. <b>Do not manually rewrite old entry fills.</b></div>`;return`<div class="corpAlert"><b>${a.e} split is now effective.</b> The tracker has switched pre-split positions onto the new share scale automatically while preserving the original fills and broker inputs. Confirm your actual Fidelity post-split share count, price, borrow rate, and availability before trading—especially if the old position was not divisible by 10.</div>`}).join('')}
function renderMarketBar(){let good=Object.values(R).filter(r=>r.oldestTs),errs=Object.values(R).filter(r=>r.err||r.failed).length;$('appRefresh').textContent=refreshRunning?$('appRefresh').textContent:lastRefreshAt?'Last attempt '+fmtET(lastRefreshAt):'Not refreshed yet';$('oldestQuote').textContent=good.length?'Oldest quote '+fmtET(Math.min(...good.map(r=>r.oldestTs))):'Prices unavailable';$('errorCount').textContent=refreshNote||(errs?errs+' pair(s) failed; last valid values retained where available.':lastSuccessAt?'All pairs refreshed '+fmtET(lastSuccessAt):'');renderCorporateActions();}

function renderScreen(){let arr=PAIRS.map(p=>R[p.e]||{...p,loading:1}).sort((x,y)=>{let a=val(x,sk),b=val(y,sk);if(typeof a==='string')return sd*a.localeCompare(b||'');if(!Number.isFinite(a))a=-Infinity;if(!Number.isFinite(b))b=-Infinity;return sd*(a-b)});$('rows').innerHTML=arr.map(r=>{if(r.inactive)return`<tr><td><b>${r.e} / ${r.u}</b>${pairNote(r)}</td><td colspan="6" class="warn">HALTED / WIND-DOWN — excluded from active screening. Existing journal records remain available.</td></tr>`;if(r.loading)return`<tr><td><b>${r.e}/${r.u}</b>${pairNote(r)}</td><td colspan="6" class="muted">Loading…</td></tr>`;if(r.deferred)return`<tr><td><b>${r.e}/${r.u}</b>${pairNote(r)}</td><td colspan="6" class="muted">Refresh deferred to keep the page responsive. Try later; do not treat this as a current price.</td></tr>`;if(r.err)return`<tr><td><b>${r.e}/${r.u}</b>${pairNote(r)}</td><td colspan="6" class="bad">Market-data error — do not trade from this row</td></tr>`;let s=setup(r),rt=screenRating(r),bf=inputFresh(borrowTs[r.e]),af=inputFresh(availTs[r.e]),use=Number.isFinite(s.use)?`<div class="tiny ${s.use>95?'bad':s.use>80?'warn':'muted'}">Uses ${s.use.toFixed(0)}% of shown borrow</div>`:'',betaDev=Number.isFinite(r.beta)?Math.abs(r.beta/r.L-1):NaN,quality=betaDev<=.15&&r.historyDays>=90?'A':betaDev<=.25&&r.historyDays>=45?'B':'C',f=freshClass(r.oldestTs);let ca=actionsFor(r.e).find(a=>Math.abs(a.effectiveTs-now())<=7*86400000||now()>=a.effectiveTs&&now()-a.effectiveTs<=3*86400000),caHtml=ca?`<div class="tiny warn"><b>Corporate action:</b> ${ca.label} ${now()<ca.effectiveTs?'on':'effective'} ${ca.date}. ${now()<ca.effectiveTs?'Tracker will auto-adjust; do not edit old fills.':'Recheck Fidelity borrow/availability.'}</div>`:'';return`<tr><td><b>${r.e} / ${r.u}</b>${pairNote(r)}<div class="tiny muted">${r.L}x • ${r.hedge}<br>beta ${Number.isFinite(r.beta)?r.beta.toFixed(2)+'x':'—'} • ${r.historyDays} daily obs.</div>${caHtml}<span class="pill quality${quality}">Data quality ${quality}</span><span class="freshbadge ${f.cls}">${f.label}</span></td><td><b>Net excess edge ${r.watchOnly?'— (watchlist)':pct(r.edge)}</b><div class="tiny muted">Annualized estimates<br>Observed ${pct(r.drag)}<br>Normal costs ${pct(r.normal)}<br>Excess before borrow/buffer ${pct(r.excess)}<br>30D ${pct(r.d30)} • 90D ${pct(r.d90)} • 1Y ${pct(r.d252)}</div></td><td><input aria-label="${r.e} borrow rate percent" class="num" min="0" type="number" step=".01" value="${esc(gb(r.e))}" onchange="commitB('${r.e}',this.value)" onkeydown="if(event.key==='Enter')this.blur()"><div class="tiny ${bf.cls==='fresh'?'good':bf.cls==='delay'?'warn':'bad'}">${bf.label}</div><div class="tiny muted">Screen break-even ~${pct(r.breakEvenBorrow)}</div></td><td><input aria-label="${r.e} shares available" class="shares" min="0" type="number" value="${esc(ga(r.e))}" onchange="commitA('${r.e}',this.value)" onkeydown="if(event.key==='Enter')this.blur()"><div class="tiny ${af.cls==='fresh'?'good':af.cls==='delay'?'warn':'bad'}">${af.label}</div></td><td><input aria-label="${r.e} planned short shares" class="shares" min="0" type="number" value="${esc(gp(r.e))}" onchange="commitP('${r.e}',this.value)" onkeydown="if(event.key==='Enter')this.blur()">${use}</td><td><b>Short ${s.ss.toLocaleString()} ${r.e}</b> (${money(s.smv)})<br><b>Buy ${s.ls.toFixed(2)} ${r.u}</b> (${money(s.lmv)})<div class="tiny muted">Price source: ${s.pr.source||'Yahoo'}<br>official ${r.L}x starting hedge</div></td><td><span class="${rt.cls}">● ${rt.label}</span><div class="tiny muted">${rt.why}</div></td></tr>`}).join('');renderMarketBar()}
function renderAll(){renderDecision();renderPositions();renderJournal();renderScreen();renderCapital();renderLifetime();renderSafety();refreshAdjustmentOptions();if(typeof globalThis.etfRenderEnhancements==='function')globalThis.etfRenderEnhancements();}
async function run(){
  if(refreshRunning)return;
  refreshRunning=true;
  refreshAbort=new AbortController();
  refreshCache=new Map();
  refreshNote='';
  const started=now(),active=PAIRS.filter(p=>!p.inactive);
  const held=new Set([...journal.data.trades,...journal.data.adjustments].map(x=>x.e));
  // Prioritize owned positions and existing hedge decisions, not the research-only screener.
  const score=p=>held.has(p.e)?0:['MSTU','BMNU','SMCL'].includes(p.e)?1:PRIORITY_PAIRS.has(p.e)?2:3;
  const queue=active.slice().sort((a,b)=>score(a)-score(b));
  const total=queue.length;
  let completed=0,successes=0;
  const deadline=setTimeout(()=>refreshAbort.abort(),35000);
  document.querySelectorAll('[data-refresh]').forEach(b=>b.disabled=true);
  $('appRefresh').textContent='Refreshing 0/'+total+' pairs…';
  try{
    const workers=Array.from({length:6},async()=>{
      while(queue.length&&!refreshAbort.signal.aborted){
        const p=queue.shift();
        await pair(p);
        completed++;
        if(!R[p.e]?.err&&!R[p.e]?.failed)successes++;
        if(completed<=6||completed%4===0){
          $('appRefresh').textContent='Refreshing '+completed+'/'+total+' pairs…';
          // Update positions and the screener as each batch of quotes arrives.
          renderAll();
        }
      }
    });
    await Promise.all(workers);
    lastRefreshAt=now();
    const unfinished=queue.length;
    if(unfinished){
      for(const p of queue)if(!R[p.e])R[p.e]={...p,deferred:true};
      refreshNote='Partial refresh: '+successes+'/'+total+' pairs updated; '+unfinished+' deferred after 35 seconds. Held positions were prioritized. Older quotes are not live.';
    }else if(successes<total){
      refreshNote='Refresh finished: '+successes+'/'+total+' pairs updated. Some quotes failed; use broker prices for trading.';
    }else{
      lastSuccessAt=lastRefreshAt;
      refreshNote='All '+total+' pairs refreshed successfully '+fmtET(lastSuccessAt)+'.';
    }
    renderAll();
    // Release the refresh UI before starting any journal write. A browser lock held
    // by another tab must never strand the market-data spinner.
    if(successes)queueMicrotask(()=>{capturePerformance().catch(error=>console.warn('Performance snapshot not saved:',error));});
  }catch(error){
    lastRefreshAt=now();
    refreshNote='Refresh interrupted: '+(error?.message||String(error))+'. Previous valid quotes were preserved.';
    console.warn('Market refresh failed:',error);
  }finally{
    clearTimeout(deadline);
    refreshAbort.abort();
    refreshAbort=null;
    refreshRunning=false;
    document.querySelectorAll('[data-refresh]').forEach(b=>b.disabled=false);
    renderAll();
  }
}

function downloadBackup(){downloadJSON({...draft(),exportedAt:new Date().toISOString()},'etf-edge-backup-'+etDate()+'.json');$('saveStatus').textContent='Backup download requested. Keep the file outside this browser.';}
async function restoreBackup(file){if(!file)return;try{if(file.size>2000000)throw Error('Backup is too large.');const incoming=ETFData.validate(JSON.parse(await file.text())),next=ETFData.merge(draft(),incoming),added=next.trades.length+next.adjustments.length-trades.length-adjustments.length;if(!confirm('Merge '+added+' new journal records from this backup? Existing records and newer inputs stay unchanged. Conflicts stop the import.'))return;await saveState(next,'Merged backup');}catch(e){alert('Import cancelled: '+e.message);}finally{$('restoreFile').value='';}}

$('adjPair').addEventListener('change',adjPairChanged);
adjActionChanged();renderAll();if(!journal.error)run();

function downloadJSON(data,name){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}

function renderCapital(){
  const L=allLedgers();let longMV=0,shortMV=0,priced=0;
  for(const a of L)if(a.prices){longMV+=a.longQty*a.prices.up;shortMV+=a.shortQty*a.prices.ep;priced++}
  const capital=strategyCapitalValue(),gross=longMV+shortMV,netExposure=longMV-shortMV,ratio=Number.isFinite(capital)?gross/capital:NaN,ts=Number(journal.data.settings?.strategyCapitalTs);
  $('capitalSummary').innerHTML=`<div class="metric"><span class="tiny muted">Actual strategy capital</span><b class="headlineValue">${money(capital)}</b><span class="small">${Number.isFinite(ts)?'Updated '+fmtET(ts):'Enter the account capital allocated to this strategy'}</span></div><div class="metric"><span class="tiny muted">Gross long / short exposure</span><b>${money(longMV)} / ${money(shortMV)}</b><span class="small">${priced}/${L.length} open pairs priced</span></div><div class="metric"><span class="tiny muted">Total gross exposure</span><b>${money(gross)}</b><span class="small">Long + short market value; not capital</span></div><div class="metric"><span class="tiny muted">Net market exposure</span><b>${money(netExposure)}</b><span class="small">Long minus short market value</span></div><div class="metric"><span class="tiny muted">Gross exposure / capital</span><b>${Number.isFinite(ratio)?ratio.toFixed(2)+'x':'—'}</b><span class="small">Simple exposure multiple, not broker margin requirement</span></div>`;
  $('strategyCapitalStatus').textContent=Number.isFinite(capital)?'This user-entered amount is the capital base used for strategy-return observations. Changes are time-stamped so later deposits or withdrawals do not rewrite older returns.':'Set this to the actual account equity/capital you consider committed to this strategy. Gross long + short notional is shown separately.';
}
function performanceValue(obs,key){return key==='aggregate'?{net:+obs.net,gross:+obs.gross,costs:+obs.costs,income:+obs.income}:obs.positions?.[key]||null}
function renderPerformanceView(){
  const select=$('performanceView');if(!select)return;
  const history=[...journal.data.performance].sort((a,b)=>a.ts-b.ts),keys=[...new Set(history.flatMap(x=>Object.keys(x.positions||{})))].sort(),current=select.value||'aggregate';
  select.innerHTML='<option value="aggregate">Aggregate strategy</option>'+keys.map(k=>`<option value="${esc(k)}">${esc(k)}</option>`).join('');
  select.value=[...select.options].some(o=>o.value===current)?current:'aggregate';const key=select.value;
  const rows=history.map(x=>({obs:x,val:performanceValue(x,key)})).filter(x=>x.val&&Number.isFinite(+x.val.net));
  let rendered=[];for(let i=0;i<rows.length;i++){let x=rows[i],prev=i?rows[i-1]:null,delta=prev?+x.val.net-+prev.val.net:NaN,cap=capitalAt(x.obs.ts,x.obs.capital),ret=Number.isFinite(delta)&&Number.isFinite(cap)&&cap>0?delta/cap*100:NaN;rendered.push({x,delta,ret})}
  $('performanceRows').innerHTML=rendered.slice().reverse().map(({x,delta,ret})=>`<tr><td>${esc(x.obs.day)}</td><td>${fmtET(x.obs.ts)}</td><td>${money(+x.val.net,2)}</td><td>${money(delta,2)}</td><td>${pct(ret,3)}</td><td>${key==='aggregate'?(x.obs.pairs+' pairs'):(x.val.closed?'Closed':'Open')}</td></tr>`).join('')||`<tr><td colspan="6">${key==='aggregate'?'Daily observations start after a complete refresh. Older performance is not fabricated.':'Position-level observations begin with the first complete refresh that captured this pair. Older aggregate history is preserved.'}</td></tr>`;
  const ranks=keys.map(k=>{let a=history.map(x=>({obs:x,val:x.positions?.[k]})).filter(x=>x.val&&Number.isFinite(+x.val.net));if(!a.length)return null;let first=a[0],last=a.at(-1),change=a.length>1?+last.val.net-+first.val.net:0;return{k,first,last,change,n:a.length}}).filter(Boolean).sort((a,b)=>b.change-a.change);
  $('performanceRankingRows').innerHTML=ranks.map(r=>`<tr><td><b>${esc(r.k)}</b></td><td>${esc(r.first.obs.day)}</td><td class="${r.change>=0?'good':'bad'}"><b>${money(r.change,2)}</b></td><td>${money(+r.last.val.net,2)}</td><td>${r.n}</td></tr>`).join('')||'<tr><td colspan="5">Position-level tracking will populate after the next complete market refresh.</td></tr>';
  $('performanceStartNote').textContent=keys.length?'Position-level ranking measures the change in each pair’s net P&L from its first stored position observation to its latest; it does not pretend older aggregate snapshots can be split reliably by pair.':'Position-level tracking starts with the first complete refresh after this update. Existing aggregate observations remain intact.';
}
function renderLifetime(){
  const list=PAIRS.map(p=>ledger(p.e)).filter(Boolean),complete=list.every(a=>Number.isFinite(a.net)),net=complete?list.reduce((v,a)=>v+a.net,0):NaN,realized=list.reduce((v,a)=>v+a.realized,0),costs=list.reduce((v,a)=>v+a.costs,0);
  $('lifetimeSummary').innerHTML=`<div class="metric"><span>Net after recorded costs</span><b class="headlineValue">${money(net,2)}</b><span class="small">Unrecorded costs may remain</span></div><div class="metric"><span>Realized price P&L</span><b>${money(realized,2)}</b></div><div class="metric"><span>Recorded costs</span><b>${money(costs,2)}</b></div><div class="metric"><span>Open / closed pairs</span><b>${list.filter(a=>!a.closed).length} / ${list.filter(a=>a.closed).length}</b></div>`;
  $('lifetimeRows').innerHTML=list.length?list.map(a=>`<tr><td><b>${esc(a.u+' / '+a.e)}</b><br>${a.closed?'Closed':'Open'}</td><td>${money(a.realized,2)}</td><td>${money(a.unreal,2)}</td><td>${money(a.costs,2)}</td><td>${money(a.income,2)}</td><td><b>${money(a.net,2)}</b><div class="small">${a.prices?.failed?'Refresh failed — last valid prices':a.closed?'Final price result, before unrecorded costs':a.prices?esc(a.prices.source)+' · '+fmtET(a.prices.ts):'Waiting for prices; no zero substituted'}</div></td></tr>`).join(''):'<tr><td colspan="6">No recorded trades. Add a trade or import your backup.</td></tr>';
  renderPerformanceView();
  $('borrowHistoryRows').innerHTML=[...journal.data.borrowHistory].reverse().slice(0,60).map(x=>`<tr><td>${esc(x.e)}</td><td>${x.rate==null?'Cleared':pct(x.rate,2)}</td><td>${fmtET(x.ts)}</td></tr>`).join('')||'<tr><td colspan="3">Borrow-rate history starts with your next update.</td></tr>';
}
async function capturePerformance(){
  if(journal.error)return;const list=PAIRS.map(p=>ledger(p.e)).filter(Boolean);if(!list.length||list.some(a=>!a.closed&&(!a.prices||a.prices.failed||now()-a.prices.ts>4*86400000)))return;
  const d=draft(),day=etDate(),capital=strategyCapitalValue(),positions=Object.fromEntries(list.map(a=>[a.e,{e:a.e,u:a.u,gross:a.gross,costs:a.costs,income:a.income,net:a.net,closed:a.closed,priceTs:a.prices?.ts||null}]));
  const x={id:day,day,ts:now(),gross:list.reduce((s,a)=>s+a.gross,0),costs:list.reduce((s,a)=>s+a.costs,0),income:list.reduce((s,a)=>s+a.income,0),net:list.reduce((s,a)=>s+a.net,0),pairs:list.length,capital:Number.isFinite(capital)?capital:null,positions,priceTimes:Object.fromEntries(list.filter(a=>a.prices).map(a=>[a.e,a.prices.ts]))};
  if(!Number.isFinite(x.net))return;let i=d.performance.findIndex(p=>p.day===day),old=i>=0?d.performance[i]:null;if(old&&old.net===x.net&&old.costs===x.costs&&old.capital===x.capital&&ETFData.stable(old.positions||{})===ETFData.stable(x.positions||{}))return;if(i>=0)d.performance[i]=x;else d.performance.push(x);await saveState(d,'Saved daily performance observation');
}

function renderSafety(){let points=journal.recoveryPoints();$('storageWarning').hidden=!journal.error;$('storageWarning').textContent=journal.error?'Existing browser data could not be read. Saving is paused to protect it. '+journal.error.message:'';$('localSafety').textContent=journal.error?'Saving paused':journal.revision?(journal.mode==='indexedDB'?'IndexedDB journal active · ':'Browser journal active · ')+trades.length+' entries · '+adjustments.length+' adjustments':'Existing records loaded. Original browser keys preserved.';if(journal.persistenceWarning)$('localSafety').textContent+=' · '+journal.persistenceWarning;$('recoveryPoints').innerHTML=points.map((p,i)=>`<option value="${i}">${fmtET(p.savedAt)} · ${esc(p.label)} · ${p.data.trades?.length??0} entries</option>`).join('');$('recoveryRestore').disabled=!points.length;$('archiveRows').innerHTML=journal.data.archive.map((x,i)=>`<tr><td>${esc(x.kind)}</td><td>${esc(x.record.e)}</td><td>${fmtET(x.archivedAt)}</td><td><button class="secondary" onclick="recoverArchived(${i})">Recover</button></td></tr>`).join('')||'<tr><td colspan="4">No archived records.</td></tr>';$('activityRows').innerHTML=[...journal.data.activity].reverse().slice(0,100).map(x=>`<tr><td>${fmtET(x.ts)}</td><td>${esc(x.label)}</td></tr>`).join('')||'<tr><td colspan="2">Changes made with this version will appear here.</td></tr>';}
async function recoverArchived(i){let d=draft(),x=d.archive[i];if(!x)return;const field=x.kind==='trade'?'trades':'adjustments';if(d[field].some(r=>r.id===x.record.id))return alert('This record is already active.');d[field].push(x.record);d.archive.splice(i,1);await saveState(d,'Recovered archived '+x.kind);}
async function restoreRecoveryPoint(){const point=journal.recoveryPoints()[+$('recoveryPoints').value];if(!point)return;if(!confirm('Revert to '+fmtET(point.savedAt)+'? This changes the active journal to '+point.data.trades.length+' entries and '+point.data.adjustments.length+' adjustments. A recovery copy of the current journal is saved first.'))return;await saveState(point.data,'Restored local recovery point');}

async function storageDiagnosticReport(){
  const info={build:globalThis.__etfBuild||'unknown',site:location.origin,generated:new Date().toISOString(),
    storageBackend:journal.mode,journalRevision:journal.revision,
    appError:journal.error?{name:journal.error.name,message:journal.error.message}:null,
    migrationWarning:journal.persistenceWarning||null,
    previousSaveError:globalThis.__etfLastSaveError||null,
    indexedDBAvailable:typeof indexedDB!=='undefined',
    indexedDBActive:!!journal.db,
    recordCounts:{trades:journal.data.trades.length,adjustments:journal.data.adjustments.length,
      activity:journal.data.activity.length,performance:journal.data.performance.length,
      recoveries:journal.recoveryPoints().length}};
  try{
    const keys=[];
    for(let i=0;i<localStorage.length;i++){
      const key=localStorage.key(i);
      if(key?.startsWith('etfEdge')){
        const value=localStorage.getItem(key)||'';
        keys.push({name:key.startsWith('etfEdgeRecovery:')?'etfEdgeRecovery:<snapshot>':key,approxBytes:2*(key.length+value.length)});
      }
    }
    info.browserStorage={trackerKeys:keys.length,recoveryCopies:keys.filter(x=>x.name.startsWith('etfEdgeRecovery:')).length,
      approxBytes:keys.reduce((s,x)=>s+x.approxBytes,0),
      largestKeys:keys.sort((a,b)=>b.approxBytes-a.approxBytes).slice(0,8)};
  }catch(e){info.browserStorage={error:e?.message||String(e)};}
  try{
    const estimate=await navigator.storage?.estimate?.();
    if(estimate)info.storageEstimate={usageBytes:estimate.usage,quotaBytes:estimate.quota};
  }catch(e){info.storageEstimate={error:e?.message||String(e)};}
  // Isolated probe does not touch the journal or its database.
  if(typeof indexedDB!=='undefined'){
    try{
      const db=await new Promise((resolve,reject)=>{
        const req=indexedDB.open('ETFEdgeStorageHealthProbe',1);
        req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('checks'))req.result.createObjectStore('checks')};
        req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
        req.onblocked=()=>reject(Error('Database blocked by another tab'));
      });
      try{
        await new Promise((resolve,reject)=>{
          const tx=db.transaction('checks','readwrite');
          tx.objectStore('checks').put({tested:new Date().toISOString()},'test');
          tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);
          tx.onabort=()=>reject(tx.error);
        });
        info.indexedDBWriteProbe='passed';
      }finally{db.close();}
    }catch(e){info.indexedDBWriteProbe=(e?.name||'Error')+': '+(e?.message||String(e));}
  }
  return info;
}
async function runStorageDiagnosis(){
  const button=$('runStorageDiagnosis'),out=$('storageDiagnosisOutput');
  if(button)button.disabled=true;
  if(out)out.textContent='Checking browser storage without changing your journal…';
  try{
    const report=JSON.stringify(await storageDiagnosticReport(),null,2);
    if(out)out.textContent=report;
    $('saveStatus').textContent='Storage diagnostic generated. Copy the report below for troubleshooting.';
  }catch(e){if(out)out.textContent='Diagnosis failed: '+(e?.message||String(e));}
  finally{if(button)button.disabled=false;}
}
function copyStorageDiagnosis(){
  const report=$('storageDiagnosisOutput')?.textContent||'';
  if(!report||report.startsWith('No diagnosis'))return;
  navigator.clipboard?.writeText(report).then(
    ()=>$('saveStatus').textContent='Storage diagnosis copied.',
    ()=>$('saveStatus').textContent='Select and copy the diagnosis text manually.'
  );
}

function exportRawStorage(){const out={exportedAt:new Date().toISOString(),raw:{}};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('etfEdge')&&!k.includes('CloudKey'))out.raw[k]=localStorage.getItem(k);}downloadJSON(out,'etf-edge-raw-recovery-'+etDate()+'.json');}
window.addEventListener('storage',e=>{if(e.key===ETFData.KEY&&e.newValue!==journal.raw){$('storageWarning').hidden=false;$('storageWarning').textContent='Another tab saved newer journal data. Reload this tab before editing to prevent overwriting it.';}});
window.addEventListener('journal-changed-elsewhere',()=>{$('storageWarning').hidden=false;$('storageWarning').textContent='Another tab saved newer tracker data. Reload this tab before editing.';});
setInterval(()=>{if(document.visibilityState!=='visible'||journal.error||refreshRunning)return;let active=Object.values(R).some(r=>['regular','closing'].includes(phase(r))),interval=active?300000:1800000;if(now()-lastRefreshAt>=interval)run();},60000);
