const assert=require('node:assert/strict'),vm=require('node:vm'),{webcrypto}=require('node:crypto'),{DatabaseSync}=require('node:sqlite');
const {read}=require('./helpers/client.cjs');
// Novig auto-bet (Dec 1): every single pick we post is bought on Novig for a
// fixed stake, at most 10% under the posted payout, once per pick.
const context=vm.createContext({URL,URLSearchParams,Request,Response,Headers,AbortSignal,Date,console,setTimeout,clearTimeout,crypto:webcrypto,TextEncoder,TextDecoder,btoa,atob,Intl,fetch:async()=>{throw new Error('no network')}});
const template=read('worker/index.template.js');
const sub=(s,k,v)=>s.split(k).join(v);
let src=template.slice(template.indexOf('const API_BASE'));
for(const [k,f] of [['__MOVEMENT_SERVER__','worker/movement.js'],['__LIVE_SERVER__','worker/live.js'],['__STATS_SHARED__','dist/stats.js'],['__ACCOUNTS_SERVER__','worker/accounts.js']])src=sub(src,k,read(f));
src=sub(src,'__RECORDS_SERVER__',read('worker/records.js')+'\n'+read('worker/novig.js'));
vm.runInContext(src.replace('export default {','this.worker={'),context);
const db=new DatabaseSync(':memory:');
for(const f of ['0000_public_record.sql','0001_record_settlement.sql','0002_historical_replays.sql','0048_novig_bets.sql'])db.exec(read('drizzle/'+f).replaceAll('--> statement-breakpoint',''));
db.exec("CREATE TABLE IF NOT EXISTS app_settings (key TEXT PRIMARY KEY, value TEXT)");
db.exec("CREATE TABLE IF NOT EXISTS prediction_picks (id TEXT PRIMARY KEY, exchange TEXT, event_id TEXT, player TEXT, team TEXT, market TEXT, side TEXT, line REAL, odds INTEGER, game_time TEXT, posted_at TEXT)");
const wrap=(sql,args=[])=>({bind(...values){return wrap(sql,values)},async first(){return db.prepare(sql).get(...args)||null},async all(){return{results:db.prepare(sql).all(...args)}},async run(){const r=db.prepare(sql).run(...args);return{success:true,meta:{changes:Number(r.changes)}}}});
const run=code=>vm.runInContext(code,context);
(async()=>{
  // Signing: the docs' canonical string for GET /v3/keys at 1755000000000.
  assert.equal(await run(`novigCanonical(1755000000000,'GET','/v3/keys','','')`),'NOVIG-V3\n1755000000000\nGET\n/v3/keys\n\ne3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
  assert.equal(run(`novigQuery('b=2&a=%7e1&Z=x&a=0')`),'Z=x&a=0&a=~1&b=2');
  // Price grid and the cap: -165 posted, 10% smaller payout → 0.645 (about -182).
  assert.equal(run('novigGridDown(0.6372)'),0.635);assert.equal(run('novigGridDown(0.0517)'),0.05);assert.equal(run('novigGridDown(0.9612)'),0.961);
  assert.equal(run('novigCap(-165,0.10)'),0.645);assert.equal(run('novigCap(120,0.10)'),0.48);
  // Keys: an Ed25519 subaccount trading key.
  const kp=await webcrypto.subtle.generateKey({name:'Ed25519'},true,['sign','verify']);
  const pkcs8=Buffer.from(await webcrypto.subtle.exportKey('pkcs8',kp.privateKey)).toString('base64');
  const pem=`-----BEGIN PRIVATE KEY-----\n${pkcs8}\n-----END PRIVATE KEY-----\n`;
  context.env={DB:{prepare:sql=>wrap(sql),async batch(l){for(const s of l)await s.run()}},NOVIG_PAPER_KEY_ID:'11111111-2222-4333-8444-555555555555',NOVIG_PAPER_KEY:pem};
  const now=Date.parse('2026-12-01T20:00:00Z'),tip='2026-12-02T00:10:00.000Z';
  const ins=db.prepare("INSERT INTO public_recommendations (id,source,kind,player,side,line,market,odds,game_time,posted_at,status,legs_json) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)");
  ins.run('nba|2026-12-01|props|prop|v2|aaa','market-verified-v2','prop','Ajay Mitchell','Under',1.5,'3-Pointers Made',-165,tip,'2026-12-01T19:00:00Z','pending','[]');
  ins.run('nba|2026-12-01|props|prop|v2|bbb','market-verified-v2','prop','Nobody Here','Over',4.5,'Rebounds',110,tip,'2026-12-01T19:00:00Z','pending','[]');
  ins.run('nba|2026-12-01|swing|parlay|v2|ccc','market-verified-v2','parlay',null,null,null,null,null,tip,'2026-12-01T19:00:00Z','pending','[]');
  db.prepare("INSERT INTO prediction_picks (id,exchange,event_id,player,market,side,line,odds,game_time,posted_at) VALUES (?,?,?,?,?,?,?,?,?,?)").run('pm|NBA--x|camspencer','Novig','NBA--x','Cam Spencer','3-Pointers Made','Over',1.5,112,tip,'2026-12-01T18:00:00Z');
  // Novig, simulated: every call must carry a valid signature.
  const calls=[];
  context.fake=async(url,init)=>{
    const u=new URL(url),h=init.headers,body=init.body||'';
    const canonical=await run(`novigCanonical(${h['Novig-Timestamp']},${JSON.stringify(init.method)},${JSON.stringify(u.pathname)},${JSON.stringify(u.search.slice(1))},${JSON.stringify(body)})`);
    assert.ok(await webcrypto.subtle.verify({name:'Ed25519'},kp.publicKey,Buffer.from(h['Novig-Signature'],'base64'),new TextEncoder().encode(canonical)),'signature verifies');
    assert.equal(u.origin,'https://api.paper.novig.com');assert.equal(h['Novig-Key-Id'],'11111111-2222-4333-8444-555555555555');
    calls.push(`${init.method} ${u.pathname}`);
    const reply=(status,data)=>({status,json:async()=>data});
    if(u.pathname==='/v3/catalog/participants')return reply(200,{items:[{eventId:'ev1',players:[{name:'Ajay Mitchell',marketIds:['m3pm15','m3pm25','mreb']}]},{eventId:'ev2',players:[{name:'Cam Spencer',marketIds:['mcam']}]}]});
    if(u.pathname==='/v3/catalog/markets'&&u.searchParams.get('event')==='ev1')return reply(200,{items:[
      {marketId:'m3pm15',marketType:'THREES',strike:'1.5',status:'OPEN',outcomes:[{outcomeId:'o-over',name:'Over 1.5',bid:{price:'0.380',qty:500}},{outcomeId:'o-under',name:'Under 1.5',bid:{price:'0.590',qty:900}}]},
      {marketId:'m3pm25',marketType:'THREES',strike:'2.5',status:'OPEN',outcomes:[]},{marketId:'mreb',marketType:'REBOUNDS',strike:'4.5',status:'OPEN',outcomes:[]},{marketId:'other',marketType:'THREES',strike:'1.5',status:'OPEN',outcomes:[]}]});
    if(u.pathname==='/v3/catalog/markets'&&u.searchParams.get('event')==='ev2')return reply(200,{items:[{marketId:'mcam',marketType:'POINTS',strike:'9.5',status:'OPEN',outcomes:[]}]});
    if(u.pathname==='/v3/orders'&&init.method==='POST'){const b=JSON.parse(body);context.lastOrder=b;return reply(201,{clientId:b.clientId,orderId:'ord-1'})}
    if(u.pathname==='/v3/orders/ord-1')return reply(200,{orderId:'ord-1',qty:155,remaining:0,status:'FILLED'});
    if(u.pathname==='/v3/portfolio/fills')return reply(200,{items:[{cost:'9.45000',qty:155}]});
    return reply(404,{code:'NOT_FOUND'});
  };
  // Off by default: nothing happens.
  assert.equal(JSON.parse(JSON.stringify(await run(`runNovigAutobet(env,${now},fake)`))).off,true);assert.equal(calls.length,0);
  db.prepare("INSERT INTO app_settings (key,value) VALUES ('novig-autobet','paper')").run();
  const out=JSON.parse(JSON.stringify(await run(`runNovigAutobet(env,${now},fake)`)));
  assert.deepEqual([out.placed,out.skipped],[1,2]);
  const order=JSON.parse(JSON.stringify(context.lastOrder));
  assert.equal(order.outcomeId,'o-under','the Under, at the posted line, on the player\'s own market');
  assert.equal(order.price,'0.645');assert.equal(order.qty,1550,'$10 at the cap');assert.equal(order.tif,'GTT');assert.equal(order.ttl,Date.parse(tip)-now,'good until tip-off');
  const rows=Object.fromEntries(db.prepare('SELECT id,status,reason,ask FROM novig_bets').all().map(r=>[r.id,r]));
  assert.equal(rows['nba|2026-12-01|props|prop|v2|aaa'].status,'queued');assert.equal(rows['nba|2026-12-01|props|prop|v2|aaa'].ask,0.62,'ask = 1 − the Over bid');
  assert.equal(rows['nba|2026-12-01|props|prop|v2|bbb'].reason,'player not on Novig');
  assert.match(rows['pm|NBA--x|camspencer'].reason,/no 3-Pointers Made market \(has POINTS\)/);
  assert.ok(!rows['nba|2026-12-01|swing|parlay|v2|ccc'],'parlays are left out');
  // Next run: the order is followed up, and nothing is bought twice.
  calls.length=0;const again=JSON.parse(JSON.stringify(await run(`runNovigAutobet(env,${now+600000},fake)`)));
  assert.deepEqual([again.placed,again.checked],[0,1]);assert.ok(!calls.includes('POST /v3/orders'));
  const done=db.prepare("SELECT status,filled_qty,cost FROM novig_bets WHERE id='nba|2026-12-01|props|prop|v2|aaa'").get();
  assert.deepEqual([done.status,done.filled_qty,done.cost],['filled',155,9.45]);
  // Daily cap: $10 already in play today; with a $15 cap the next pick is skipped.
  db.prepare("INSERT OR REPLACE INTO app_settings (key,value) VALUES ('novig-autobet-daily','15')").run();
  ins.run('nba|2026-12-01|props|prop|v2|ddd','market-verified-v2','prop','Ajay Mitchell','Under',1.5,'3-Pointers Made',-150,tip,'2026-12-01T20:05:00Z','pending','[]');
  await run(`runNovigAutobet(env,${now+1200000},fake)`);
  assert.match(db.prepare("SELECT reason FROM novig_bets WHERE id='nba|2026-12-01|props|prop|v2|ddd'").get().reason,/daily cap/);
  // Pages need the key in the link.
  db.prepare("INSERT INTO app_settings (key,value) VALUES ('novig-page-key','abcdefghijklmnopqrstuvwxyz012345')").run();
  assert.equal((await run(`novigLogPage(new Request('https://x.test/novig?k=wrong'),env)`)).status,404);
  const page=await (await run(`novigLogPage(new Request('https://x.test/novig?k=abcdefghijklmnopqrstuvwxyz012345'),env)`)).text();
  assert.match(page,/Ajay Mitchell Under 1.5/);assert.match(page,/player not on Novig/);
  assert.equal((await run(`novigSetupPage(new Request('https://x.test/novig/setup'),env)`)).status,404);
  assert.equal((await run(`novigRelay(new Request('https://x.test/api/novig-relay?k=abcdefghijklmnopqrstuvwxyz012345',{method:'POST',body:JSON.stringify({env:'live',path:'/v3/orders',method:'POST'})}),env)`)).status,400,'the relay never places orders');
  console.log('PASS: Novig auto-bet: signed calls, player/market/line/side match, cap and grid, GTT until tip, one order per pick, fills followed, daily cap, private pages');
})().catch(e=>{console.error(e);process.exit(1)});
