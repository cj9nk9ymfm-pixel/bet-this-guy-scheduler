const assert=require('node:assert/strict'),vm=require('node:vm'),{webcrypto}=require('node:crypto'),{DatabaseSync}=require('node:sqlite');
const {read}=require('./helpers/client.cjs');
// Stat corrections: for 48 hours after a pick settles, its box score is
// re-read every 2 hours. A changed stat regrades the pick (Nov 29, Ajay
// Mitchell); the first number stays on the leg as originalValue.
const context=vm.createContext({URL,URLSearchParams,Request,Response,Headers,AbortSignal,Date,console,setTimeout,clearTimeout,crypto:webcrypto,TextEncoder,btoa,atob});
const template=read('worker/index.template.js');
vm.runInContext(template.slice(template.indexOf('const API_BASE')).replace('__MOVEMENT_SERVER__',read('worker/movement.js')).replace('__LIVE_SERVER__',read('worker/live.js')).replace('__STATS_SHARED__',read('dist/stats.js')).replace('__RECORDS_SERVER__',read('worker/records.js')).replace('__ACCOUNTS_SERVER__',read('worker/accounts.js')).replace('export default {','this.worker={'),context);
const db=new DatabaseSync(':memory:');
for(const f of ['0000_public_record.sql','0001_record_settlement.sql','0002_historical_replays.sql'])db.exec(read('drizzle/'+f).replaceAll('--> statement-breakpoint',''));
const wrap=(sql,args=[])=>({bind(...values){return wrap(sql,values)},async first(){return db.prepare(sql).get(...args)||null},async all(){return{results:db.prepare(sql).all(...args)}},async run(){const r=db.prepare(sql).run(...args);return{success:true,meta:{changes:Number(r.changes)}}}});
context.env={DB:{prepare:sql=>wrap(sql),async batch(list){for(const s of list)await s.run()}},BALLDONTLIE_API_KEY:'k'};
const run=code=>vm.runInContext(code,context);
(async()=>{
  const now=Date.parse('2026-10-24T12:00:00Z'),settled='2026-10-24T02:01:03.105Z',game='2026-10-23T23:10:00.000Z';
  const leg={player:'Obi Toppin',market:'Rebounds',side:'Under',line:4.5,odds:120,sport:'NBA',gameTime:game,team:'Dallas Mavericks · @ Indiana Pacers',book:'BetMGM',result:'won',actualValue:4,boxScoreFinal:true};
  const cols=db.prepare("SELECT name FROM pragma_table_info('public_recommendations')").all().map(c=>c.name);
  const row={id:'nba|toppin',kind:'prop',sport:'NBA',player:'Obi Toppin',market:'Rebounds',side:'Under',line:4.5,odds:120,game_time:game,legs_json:JSON.stringify([leg]),posted_at:'2026-10-23T18:41:03.620Z',status:'final',result:'won',settled_at:settled,created_at:settled,source:'market-verified-v2'};
  const keys=Object.keys(row).filter(k=>cols.includes(k));
  db.prepare(`INSERT INTO public_recommendations (${keys.join(',')}) VALUES (${keys.map(()=>'?').join(',')})`).run(...keys.map(k=>row[k]));
  const legOf=()=>JSON.parse(db.prepare('SELECT legs_json FROM public_recommendations').get().legs_json)[0];
  let reb=4,lookups=0;context.reb=()=>reb;context.count=()=>lookups++;
  run('recordPlayerStats=async()=>{count();return {reb:reb(),min:"25",scoreboardFinal:true}}');
  // Same stat: nothing noted.
  assert.equal(JSON.parse(JSON.stringify(await run(`recheckSettledRecords(env,${now})`))).corrected,0);
  assert.equal(legOf().correctedValue,undefined);assert.ok(legOf().recheckedAt);
  // A rebound added after grading: the pick is regraded.
  reb=5;
  assert.equal(JSON.parse(JSON.stringify(await run(`recheckSettledRecords(env,${now+3600000})`))).checked,0,'re-checked at most every 2 hours');
  assert.equal(JSON.parse(JSON.stringify(await run(`recheckSettledRecords(env,${now+2*3600000})`))).corrected,1);
  let r=db.prepare('SELECT status,result FROM public_recommendations').get();
  assert.deepEqual([r.status,r.result],['final','lost'],'the result follows the official stat');
  assert.deepEqual([legOf().actualValue,legOf().result,legOf().originalValue,legOf().originalResult],[5,'lost',4,'won']);
  assert.equal(legOf().correctedValue,undefined);
  // Unchanged on the next look: not counted again, first number kept.
  assert.equal(JSON.parse(JSON.stringify(await run(`recheckSettledRecords(env,${now+4*3600000})`))).corrected,0);
  assert.deepEqual([legOf().actualValue,legOf().originalValue],[5,4]);
  // A pick posted to X gets a correction reply queued, once.
  db.exec("CREATE TABLE IF NOT EXISTS app_settings (key TEXT PRIMARY KEY, value TEXT)");
  const text=run(`regradeReplyText(${JSON.stringify(row)},[${JSON.stringify({...leg,actualValue:5,result:'lost',originalValue:4,originalResult:'won'})}],'lost')`);
  assert.match(text,/CORRECTION: Obi Toppin Under 4.5 rebounds \(\+120\) is a LOSS/);assert.match(text,/finished with 5 rebounds, not 4/);assert.match(text,/−\$100 on a \$100 pick, not \+\$120/);
  assert.ok([...text].length<=280);
  // Dec 2: an early call the final overturns, after our X result reply went out: a correction is queued once.
  db.prepare("INSERT OR REPLACE INTO app_settings (key,value) VALUES ('x-nba-r:nba|brooks','t'),('xid:nba|brooks','123')").run();
  const brooks={id:'nba|brooks',kind:'prop',player:'Dillon Brooks',market:'Rebounds',side:'Over',line:3.5,odds:100,status:'provisional',result:'won'};
  await run(`queueResultFlipReply(env,${JSON.stringify(brooks)},{result:'lost',legs:[{actualValue:3}]})`);
  const flip=JSON.parse(db.prepare("SELECT value FROM app_settings WHERE key='x-regrade:nba|brooks'").get().value).text;
  assert.match(flip,/CORRECTION: Dillon Brooks Over 3.5 rebounds \(\+100\) is a LOSS, not a hit/);assert.match(flip,/finished with 3 rebounds/);assert.match(flip,/−\$100 on a \$100 pick, not \+\$100/);
  await run(`queueResultFlipReply(env,${JSON.stringify({...brooks,id:'nba|quiet'})},{result:'lost',legs:[{actualValue:3}]})`);
  assert.equal(db.prepare("SELECT 1 FROM app_settings WHERE key='x-regrade:nba|quiet'").get(),undefined,'no X result reply, nothing to correct');
  // Past 48 hours from settling: no more look-ups.
  const before=lookups;await run(`recheckSettledRecords(env,${Date.parse(settled)+49*3600000})`);assert.equal(lookups,before);
  console.log('PASS: settled picks re-checked for 48 hours (every 2 hours); a corrected stat regrades the pick and keeps the first number');
})().catch(e=>{console.error(e);process.exit(1)});
