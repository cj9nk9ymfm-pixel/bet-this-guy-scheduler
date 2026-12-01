// Novig auto-bet (Dec 1, Tim): every single pick we post (sportsbook and
// prediction app, NBA and NFL) is bought on Novig for a fixed stake.
//
// Settings (app_settings):
//   novig-autobet         off | paper | live      (absent = off)
//   novig-autobet-stake   dollars per pick        (default 10)
//   novig-autobet-daily   dollars per ET day      (default 100)
//   novig-autobet-worse   0.10 = accept a payout down to 90% of the one we posted
//   novig-page-key        the secret in the log and setup page links
// Secrets (Cloudflare): NOVIG_PAPER_KEY_ID / NOVIG_PAPER_KEY for paper,
// NOVIG_KEY_ID / NOVIG_KEY for live. Each is a subaccount TRADING key (an
// Ed25519 PKCS8 PEM), so the most it can ever spend is what that
// subaccount holds. The setup page makes both keys in the browser.
//
// An order is a GTT bid at the price cap, good until tip-off: it takes what
// is offered at or under the cap right away, and the rest waits at the cap
// until the game starts. One order per pick, ever (novig_bets is keyed by
// pick id and claimed before anything is sent).
const NOVIG_HOSTS={paper:'https://api.paper.novig.com',live:'https://api.novig.com'};
const NOVIG_EMPTY_SHA='e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
const novigHex=buf=>[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
const novigB64=buf=>{let s='';for(const b of new Uint8Array(buf))s+=String.fromCharCode(b);return btoa(s)};
function novigPemBytes(pem){
  const body=String(pem||'').replace(/\\n/g,'\n').replace(/-----[^-]+-----/g,'').replace(/\s+/g,'');
  return Uint8Array.from(atob(body),c=>c.charCodeAt(0));
}
// The canonical query (docs: decode, re-encode RFC 3986 unreserved, sort bytewise).
function novigQuery(raw){
  if(!raw)return '';
  const dec=s=>{try{return decodeURIComponent(s)}catch{return s}};
  const enc=s=>[...new TextEncoder().encode(s)].map(b=>/[A-Za-z0-9\-._~]/.test(String.fromCharCode(b))?String.fromCharCode(b):'%'+b.toString(16).toUpperCase().padStart(2,'0')).join('');
  const pairs=String(raw).replace(/^\?/,'').split('&').filter(Boolean).map(p=>{const i=p.indexOf('=');return i<0?[enc(dec(p)),'']:[enc(dec(p.slice(0,i))),enc(dec(p.slice(i+1)))]});
  const cmp=(a,b)=>a<b?-1:a>b?1:0;
  return pairs.sort((a,b)=>cmp(a[0],b[0])||cmp(a[1],b[1])).map(p=>p[0]+'='+p[1]).join('&');
}
async function novigCanonical(ts,method,path,query,body){
  const hash=body?novigHex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(body))):NOVIG_EMPTY_SHA;
  return ['NOVIG-V3',String(ts),method.toUpperCase(),path,novigQuery(query),hash].join('\n');
}
const novigKeyCache=new Map();
async function novigKey(pem){
  if(!novigKeyCache.has(pem))novigKeyCache.set(pem,await crypto.subtle.importKey('pkcs8',novigPemBytes(pem),{name:'Ed25519'},false,['sign']));
  return novigKeyCache.get(pem);
}
function novigCreds(env,mode){
  const id=mode==='live'?env.NOVIG_KEY_ID:env.NOVIG_PAPER_KEY_ID,pem=mode==='live'?env.NOVIG_KEY:env.NOVIG_PAPER_KEY;
  return id&&pem&&NOVIG_HOSTS[mode]?{id:String(id).trim(),pem,host:NOVIG_HOSTS[mode]}:null;
}
// One signed call. Returns {status, data}; never throws on an HTTP error.
async function novigCall(creds,method,path,{query='',body=null,fetcher=fetch}={}){
  const text=body==null?'':JSON.stringify(body),ts=Date.now();
  const canonical=await novigCanonical(ts,method,path,query,text);
  const sig=novigB64(await crypto.subtle.sign({name:'Ed25519'},await novigKey(creds.pem),new TextEncoder().encode(canonical)));
  const headers={'Novig-Key-Id':creds.id,'Novig-Timestamp':String(ts),'Novig-Signature':sig,accept:'application/json'};
  if(text)headers['content-type']='application/json';
  const res=await fetcher(`${creds.host}${path}${query?'?'+query:''}`,{method,headers,body:text||undefined,signal:AbortSignal.timeout(15000)});
  let data=null;try{data=await res.json()}catch{}
  return {status:res.status,data};
}

// Price grid: 0.001–0.050 by 0.001, 0.055–0.945 by 0.005, 0.950–0.999 by 0.001.
function novigGridDown(p){
  const x=Math.min(0.999,Math.max(0.001,p));
  const step=x<0.0505||x>=0.9495?0.001:0.005;
  let v=Math.floor((x+1e-9)/step)*step;
  if(v>0.050&&v<0.055)v=0.050;if(v>0.945&&v<0.950)v=0.945;
  return Number(v.toFixed(3));
}
const novigDecimal=american=>{const a=Number(american);return a>0?1+a/100:a<0?1+100/Math.abs(a):null};
// The highest probability price we accept: a payout at least (1 - worse) of the posted one.
function novigCap(postedOdds,worse=0.10){
  const d=novigDecimal(postedOdds);if(!d)return null;
  return novigGridDown(1/(1+(d-1)*(1-worse)));
}
const novigName=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w&&!['jr','sr','ii','iii','iv','v'].includes(w)).join(' ');
const NOVIG_TYPE_ALIASES={
  '3 POINTERS MADE':['THREES','THREE_POINTERS_MADE','THREE_POINTERS','THREES_MADE','THREE_POINT_FIELD_GOALS','MADE_THREES'],
  'POINTS':['POINTS'],'REBOUNDS':['REBOUNDS'],'ASSISTS':['ASSISTS'],
  'RECEPTIONS':['RECEPTIONS'],'RECEIVING YARDS':['RECEIVING_YARDS'],'RUSHING YARDS':['RUSHING_YARDS'],'PASSING YARDS':['PASSING_YARDS'],
  'PASSING TOUCHDOWNS':['PASSING_TOUCHDOWNS','PASSING_TDS'],'INTERCEPTIONS THROWN':['INTERCEPTIONS','INTERCEPTIONS_THROWN','PASSING_INTERCEPTIONS'],
  'FIELD GOALS MADE':['FIELD_GOALS_MADE','FIELD_GOALS'],
};
function novigTypes(market){
  const key=String(market||'').toUpperCase().replace(/[^A-Z0-9]+/g,' ').trim();
  return [...new Set([...(NOVIG_TYPE_ALIASES[key]||[]),key.replace(/ /g,'_')])];
}

// Picks posted in the last 12 hours whose games haven't started: singles only.
async function novigCandidates(env,now){
  const since=new Date(now-12*3600000).toISOString(),soon=new Date(now+2*60000).toISOString();
  const sb=((await env.DB.prepare("SELECT id,player,market,side,line,odds,game_time,legs_json FROM public_recommendations WHERE source='market-verified-v2' AND kind!='parlay' AND posted_at>? AND game_time>? AND (id LIKE 'nba|%' OR id LIKE 'official|%')").bind(since,soon).all().catch(()=>({results:[]}))).results)||[];
  const pm=((await env.DB.prepare("SELECT id,event_id,player,market,side,line,odds,game_time FROM prediction_picks WHERE posted_at>? AND game_time>?").bind(since,soon).all().catch(()=>({results:[]}))).results)||[];
  const voided=r=>{try{return JSON.parse(r.legs_json||'[]').some(l=>l.voided)}catch{return false}};
  return [
    ...sb.filter(r=>!voided(r)).map(r=>({id:r.id,league:r.id.startsWith('nba|')?'NBA':'NFL',player:r.player,market:r.market,side:r.side,line:Number(r.line),odds:Number(r.odds),gameTime:r.game_time})),
    ...pm.map(r=>({id:r.id,league:String(r.event_id||'').startsWith('NBA--')?'NBA':'NFL',player:r.player,market:r.market,side:r.side,line:Number(r.line),odds:Number(r.odds),gameTime:r.game_time})),
  ].filter(p=>p.player&&['Over','Under'].includes(p.side)&&Number.isFinite(p.line)&&Number.isFinite(p.odds));
}

// Find the pick's market and outcome on Novig.
async function novigMatch(creds,pick,fetcher){
  const t=Date.parse(pick.gameTime);
  const q=`league=${pick.league}&startsAfter=${t-3*3600000}&startsBefore=${t+3*3600000}&limit=500`;
  const parts=await novigCall(creds,'GET','/v3/catalog/participants',{query:q,fetcher});
  if(parts.status!==200)return {reason:`participants ${parts.status} ${parts.data?.code||''}`.trim()};
  const want=novigName(pick.player);let event=null,player=null;
  for(const e of parts.data?.items||[]){const p=(e.players||[]).find(x=>novigName(x.name)===want);if(p){event=e;player=p;break}}
  if(!player)return {reason:'player not on Novig'};
  const ids=new Set(player.marketIds||[]);
  const mk=await novigCall(creds,'GET','/v3/catalog/markets',{query:`event=${event.eventId}&limit=5000`,fetcher});
  if(mk.status!==200)return {reason:`markets ${mk.status} ${mk.data?.code||''}`.trim()};
  const mine=(mk.data?.items||[]).filter(m=>ids.has(m.marketId));
  const types=novigTypes(pick.market),ofType=mine.filter(m=>types.includes(m.marketType));
  if(!ofType.length)return {reason:`no ${pick.market} market (has ${[...new Set(mine.map(m=>m.marketType))].join(', ')||'none'})`};
  const market=ofType.find(m=>Number(m.strike)===pick.line);
  if(!market)return {reason:`line ${pick.line} not offered (has ${ofType.map(m=>m.strike).join(', ')})`};
  if(market.status&&market.status!=='OPEN')return {reason:`market ${market.status}`};
  const side=new RegExp(`\\b${pick.side}\\b`,'i'),outcome=(market.outcomes||[]).find(o=>side.test(o.name||''));
  if(!outcome)return {reason:`no ${pick.side} outcome (${(market.outcomes||[]).map(o=>o.name).join(' / ')})`};
  const other=(market.outcomes||[]).find(o=>o!==outcome);
  const ask=other?.bid?.price!=null?Number((1-Number(other.bid.price)).toFixed(3)):null;
  return {market,outcome,ask};
}

const novigUuid=async seed=>{const h=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(seed))).slice(0,16);h[6]=(h[6]&0x0f)|0x40;h[8]=(h[8]&0x3f)|0x80;const x=novigHex(h);return `${x.slice(0,8)}-${x.slice(8,12)}-${x.slice(12,16)}-${x.slice(16,20)}-${x.slice(20)}`};
const novigEtDay=ms=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(ms));
async function novigSetting(env,key,fallback){const v=typeof appSetting==='function'?await appSetting(env,key):null;return v==null||v===''?fallback:v}

async function runNovigAutobet(env,now=Date.now(),fetcher=fetch){
  if(!env.DB)return {disabled:true};
  const mode=await novigSetting(env,'novig-autobet','off');
  if(mode!=='paper'&&mode!=='live')return {off:true};
  const creds=novigCreds(env,mode);if(!creds)return {mode,missing:'keys'};
  const stake=Number(await novigSetting(env,'novig-autobet-stake','10'))||10,daily=Number(await novigSetting(env,'novig-autobet-daily','100'))||100,worse=Number(await novigSetting(env,'novig-autobet-worse','0.10'));
  const out={mode,placed:0,skipped:0,checked:0,errors:0};
  // 1. Follow up open orders: fills and final status.
  const open=((await env.DB.prepare("SELECT * FROM novig_bets WHERE status IN ('queued','open') AND mode=? LIMIT 20").bind(mode).all().catch(()=>({results:[]}))).results)||[];
  for(const b of open){
    const o=await novigCall(creds,'GET',`/v3/orders/${b.order_id}`,{fetcher}).catch(()=>null);if(!o||o.status!==200)continue;
    const order=o.data?.orderId?o.data:Object.values(o.data||{})[0]||{};
    const filled=Math.max(0,Number(order.qty??b.qty)-Number(order.remaining??order.qty??b.qty));
    const fills=await novigCall(creds,'GET','/v3/portfolio/fills',{query:`order=${b.order_id}&limit=100`,fetcher}).catch(()=>null);
    const items=(fills?.data?.items||Object.values(fills?.data||{})[0]?.items||[]);
    const cost=items.reduce((s,f)=>s+Number(f.cost||0),0);
    const done=['FILLED','CANCELED','REJECTED'].includes(order.status);
    const status=order.status==='FILLED'?'filled':done?(filled?'partial':order.status==='REJECTED'?'rejected':'unfilled'):'open';
    await env.DB.prepare('UPDATE novig_bets SET status=?,filled_qty=?,cost=?,updated_at=? WHERE id=? AND mode=?').bind(status,filled,cost?Number(cost.toFixed(5)):null,new Date(now).toISOString(),b.id,mode).run();
    out.checked++;
  }
  // 2. New picks.
  const day=novigEtDay(now);
  const spent=Number((await env.DB.prepare("SELECT COALESCE(SUM(stake),0) AS s FROM novig_bets WHERE mode=? AND day=? AND status NOT IN ('skipped','error','rejected')").bind(mode,day).first().catch(()=>null))?.s||0);
  for(const pick of await novigCandidates(env,now)){
    const at=new Date(now).toISOString();
    const claim=await env.DB.prepare("INSERT OR IGNORE INTO novig_bets (id,mode,day,player,market,side,line,posted_odds,stake,status,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,'placing',?,?)").bind(pick.id,mode,day,pick.player,pick.market,pick.side,pick.line,pick.odds,stake,at,at).run();
    if(!Number(claim?.meta?.changes??claim?.changes))continue;
    const skip=async reason=>{await env.DB.prepare("UPDATE novig_bets SET status='skipped',reason=?,updated_at=? WHERE id=? AND mode=?").bind(String(reason).slice(0,300),at,pick.id,mode).run();out.skipped++};
    if(spent+stake*(out.placed+1)>daily+1e-9){await skip(`daily cap $${daily}`);continue}
    const cap=novigCap(pick.odds,worse);if(!cap){await skip('no posted price');continue}
    let match;try{match=await novigMatch(creds,pick,fetcher)}catch(error){match={reason:`lookup failed: ${error.message}`}}
    if(!match.outcome){
      // A lookup that failed (not a clean "not offered") is tried again next run.
      if(/^(participants|markets|lookup)/.test(match.reason)&&Date.parse(pick.gameTime)-now>15*60000){await env.DB.prepare("DELETE FROM novig_bets WHERE id=? AND mode=? AND status='placing'").bind(pick.id,mode).run();out.errors++;continue}
      await skip(match.reason);continue;
    }
    const qty=Math.floor(stake*100/cap),clientId=await novigUuid(`${mode}|${pick.id}`);
    const ttl=Math.max(60000,Date.parse(pick.gameTime)-now);
    await env.DB.prepare("UPDATE novig_bets SET market_id=?,outcome_id=?,ask=?,limit_price=?,qty=?,client_id=?,updated_at=? WHERE id=? AND mode=?").bind(match.market.marketId,match.outcome.outcomeId,match.ask,cap,qty,clientId,at,pick.id,mode).run();
    let res;try{res=await novigCall(creds,'POST','/v3/orders',{body:{clientId,outcomeId:match.outcome.outcomeId,price:cap.toFixed(3),qty,tif:'GTT',ttl},fetcher})}
    catch(error){await env.DB.prepare("UPDATE novig_bets SET status='unknown',reason=?,updated_at=? WHERE id=? AND mode=?").bind(`no answer: ${error.message}`.slice(0,300),at,pick.id,mode).run();out.errors++;continue}
    if(res.status===201&&res.data?.orderId){await env.DB.prepare("UPDATE novig_bets SET status='queued',order_id=?,updated_at=? WHERE id=? AND mode=?").bind(res.data.orderId,at,pick.id,mode).run();out.placed++;continue}
    // Throttled or screening down: nothing was placed, so it is tried again next run.
    if([429,503].includes(res.status)){await env.DB.prepare("DELETE FROM novig_bets WHERE id=? AND mode=? AND status='placing'").bind(pick.id,mode).run();out.errors++;continue}
    await env.DB.prepare("UPDATE novig_bets SET status='error',reason=?,updated_at=? WHERE id=? AND mode=?").bind(`${res.status} ${res.data?.code||''} ${res.data?.message||''}`.trim().slice(0,300),at,pick.id,mode).run();out.errors++;
  }
  return out;
}

// ---- Pages (both need the novig-page-key in the link) ----
async function novigPageAllowed(env,url){
  const key=await novigSetting(env,'novig-page-key','');const k=url.searchParams.get('k')||'';
  if(!key||key.length<24||k.length!==key.length)return false;
  let d=0;for(let i=0;i<key.length;i++)d|=key.charCodeAt(i)^k.charCodeAt(i);return d===0;
}
const novigEsc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NOVIG_CSS=`:root{--bg:#0d1117;--card:#161b22;--ink:#e6edf3;--mut:#8b949e;--line:#30363d;--ok:#3fb950;--bad:#f85149;--warn:#d29922}@media (prefers-color-scheme:light){:root{--bg:#f6f8fa;--card:#fff;--ink:#1f2328;--mut:#59636e;--line:#d1d9e0;--ok:#1a7f37;--bad:#cf222e;--warn:#9a6700}}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,-apple-system,sans-serif}main{max-width:900px;margin:0 auto;padding:20px 16px}h1{font-size:22px;margin:0 0 4px}.mut{color:var(--mut)}.card{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:14px;margin:12px 0}table{width:100%;border-collapse:collapse;font-size:13px}td,th{padding:6px 4px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}.wrap{overflow-x:auto}.filled,.queued,.open{color:var(--ok)}.error,.rejected,.unknown{color:var(--bad)}.skipped,.unfilled,.partial{color:var(--warn)}textarea,input,select{width:100%;box-sizing:border-box;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:6px;padding:8px;font:13px ui-monospace,monospace}button{background:#238636;color:#fff;border:0;border-radius:6px;padding:9px 14px;font-weight:600;cursor:pointer;margin:6px 0}label{display:block;margin-top:10px;font-weight:600}`;
async function novigLogPage(request,env){
  const url=new URL(request.url);if(!await novigPageAllowed(env,url))return new Response('Not found',{status:404});
  const mode=await novigSetting(env,'novig-autobet','off');
  const rows=((await env.DB.prepare('SELECT * FROM novig_bets ORDER BY created_at DESC LIMIT 200').all().catch(()=>({results:[]}))).results)||[];
  const money=v=>v==null?'':`$${Number(v).toFixed(2)}`;
  const body=rows.map(r=>`<tr><td>${novigEsc(r.created_at?.slice(5,16).replace('T',' '))}</td><td>${novigEsc(r.mode)}</td><td>${novigEsc(r.player)} ${novigEsc(r.side)} ${novigEsc(r.line)} ${novigEsc(r.market)}<br><span class="mut">posted ${r.posted_odds>0?'+':''}${novigEsc(r.posted_odds)}</span></td><td>${r.limit_price!=null?`cap ${novigEsc(r.limit_price)}`:''}${r.ask!=null?`<br><span class="mut">ask ${novigEsc(r.ask)}</span>`:''}</td><td class="${novigEsc(r.status)}">${novigEsc(r.status)}${r.reason?`<br><span class="mut">${novigEsc(r.reason)}</span>`:''}</td><td>${r.filled_qty!=null?`${novigEsc(r.filled_qty)}/${novigEsc(r.qty)}`:r.qty?`0/${novigEsc(r.qty)}`:''}<br>${money(r.cost)}</td></tr>`).join('');
  return new Response(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Novig Auto-Bets</title><style>${NOVIG_CSS}</style></head><body><main><h1>Novig auto-bets</h1><p class="mut">Mode: <b>${novigEsc(mode)}</b>. Every single pick we post, bought for a fixed stake, never more than 10% under the posted payout. Price is a probability (0.600 = −150).</p><div class="card wrap"><table><tr><th>When (UTC)</th><th>Mode</th><th>Pick</th><th>Price</th><th>Status</th><th>Filled / cost</th></tr>${body||'<tr><td colspan="6" class="mut">Nothing yet.</td></tr>'}</table></div></main></body></html>`,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store','x-robots-tag':'noindex'}});
}
// Setup: keys are made and used in the browser. The Worker only relays the
// already-signed management calls to Novig; it never sees a private key.
const NOVIG_RELAY_PATHS=[/^\/v3\/time$/,/^\/v3\/echo$/,/^\/v3\/account\/balance$/,/^\/v3\/account\/subaccounts$/,/^\/v3\/account\/subaccounts\/[0-9a-f-]{36}\/(transfer|balance)$/];
async function novigRelay(request,env){
  const url=new URL(request.url);if(request.method!=='POST'||!await novigPageAllowed(env,url))return new Response('Not found',{status:404});
  let req;try{req=await request.json()}catch{return Response.json({error:'bad json'},{status:400})}
  const host=NOVIG_HOSTS[req.env];if(!host||!NOVIG_RELAY_PATHS.some(p=>p.test(String(req.path||''))))return Response.json({error:'path not allowed'},{status:400});
  const method=['GET','POST','PATCH'].includes(req.method)?req.method:'GET',headers={'Novig-Key-Id':String(req.keyId||''),'Novig-Timestamp':String(req.ts||''),'Novig-Signature':String(req.sig||''),accept:'application/json'};
  if(req.body)headers['content-type']='application/json';
  const res=await fetch(`${host}${req.path}${req.query?'?'+req.query:''}`,{method,headers,body:req.body||undefined,signal:AbortSignal.timeout(15000)});
  return new Response(await res.text(),{status:res.status,headers:{'content-type':'application/json','cache-control':'no-store'}});
}
async function novigSetupPage(request,env){
  const url=new URL(request.url);if(!await novigPageAllowed(env,url))return new Response('Not found',{status:404});
  const script=`
const $=id=>document.getElementById(id),k=new URLSearchParams(location.search).get('k');
const pem=(buf,label)=>{const b=btoa(String.fromCharCode(...new Uint8Array(buf))).match(/.{1,64}/g).join('\\n');return '-----BEGIN '+label+'-----\\n'+b+'\\n-----END '+label+'-----\\n'};
const der=p=>Uint8Array.from(atob(p.replace(/-----[^-]+-----/g,'').replace(/\\s+/g,'')),c=>c.charCodeAt(0));
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function pair(){const kp=await crypto.subtle.generateKey({name:'Ed25519'},true,['sign','verify']);return {pub:pem(await crypto.subtle.exportKey('spki',kp.publicKey),'PUBLIC KEY'),priv:pem(await crypto.subtle.exportKey('pkcs8',kp.privateKey),'PRIVATE KEY')}}
async function call(method,path,body){
  const env=$('env').value,keyId=$('mid').value.trim(),key=await crypto.subtle.importKey('pkcs8',der($('mpriv').value),{name:'Ed25519'},false,['sign']);
  const text=body?JSON.stringify(body):'',ts=Date.now(),hash=hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)));
  const sig=btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.sign({name:'Ed25519'},key,new TextEncoder().encode(['NOVIG-V3',ts,method,path,'',hash].join('\\n'))))));
  const r=await fetch('/api/novig-relay?k='+encodeURIComponent(k),{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({env,method,path,keyId,ts,sig,body:text||null})});
  const out=await r.text();$('log').textContent+=method+' '+path+' → '+r.status+'\\n'+out+'\\n\\n';try{return {status:r.status,data:JSON.parse(out)}}catch{return {status:r.status,data:null}}
}
$('gen1').onclick=async()=>{try{const p=await pair();$('mpub').value=p.pub;$('mpriv').value=p.priv}catch(e){alert('This browser cannot make Ed25519 keys. Use current Chrome, Safari or Firefox.')}};
$('test').onclick=()=>call('POST','/v3/echo',{hello:'novig'});
$('open').onclick=async()=>{const t=await pair();const r=await call('POST','/v3/account/subaccounts',{label:'bet-this-guy-auto',publicKey:t.pub,algorithm:'Ed25519'});if(r.status===201){$('tid').value=r.data.keyId;$('tpriv').value=t.priv}};
$('fund').onclick=()=>call('POST','/v3/account/subaccounts/'+$('tid').value.trim()+'/transfer',{amount:Number($('amt').value).toFixed(5),clientTransferId:'btg-'+Date.now(),direction:'fund'});
$('bal').onclick=()=>call('GET','/v3/account/subaccounts/'+$('tid').value.trim()+'/balance');
`;
  return new Response(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Novig Key Setup</title><style>${NOVIG_CSS}</style></head><body><main>
<h1>Novig key setup</h1><p class="mut">Keys are made in this browser. Private keys never leave this page except where you paste them yourself (Novig gets public keys only; Cloudflare gets the trading private key).</p>
<div class="card"><label>Environment</label><select id="env"><option value="paper">Paper (play money) – do this first</option><option value="live">Live (real money)</option></select></div>
<div class="card"><b>1. Management key</b><p class="mut">Make a keypair, then add the public key as an API key in your Novig account (the paper and live sites each need their own). Novig gives back a key ID.</p><button id="gen1">Make management keypair</button><label>Public key (paste into Novig)</label><textarea id="mpub" rows="4" readonly></textarea><label>Private key (stays here; save it somewhere safe if you want to reuse it)</label><textarea id="mpriv" rows="4"></textarea><label>Management key ID from Novig</label><input id="mid" placeholder="uuid"><button id="test">Test signature</button></div>
<div class="card"><b>2. Auto-bet subaccount</b><p class="mut">Opens a separate wallet and its trading key. The auto-bettor can only ever spend what is in this wallet.</p><button id="open">Open subaccount</button><label>Trading key ID → Cloudflare secret NOVIG_PAPER_KEY_ID (paper) or NOVIG_KEY_ID (live)</label><input id="tid" readonly><label>Trading private key → Cloudflare secret NOVIG_PAPER_KEY (paper) or NOVIG_KEY (live)</label><textarea id="tpriv" rows="4" readonly></textarea></div>
<div class="card"><b>3. Fund it</b><label>Amount ($)</label><input id="amt" value="100"><button id="fund">Move to subaccount</button> <button id="bal">Check balance</button></div>
<div class="card"><b>Responses</b><pre id="log" class="mut" style="white-space:pre-wrap;font-size:12px"></pre></div>
</main><script>${script}</script></body></html>`,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store','x-robots-tag':'noindex'}});
}
