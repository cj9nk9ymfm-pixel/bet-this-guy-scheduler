// Browser errors (Nov 5, Tim): our own scripts' errors only, at most 3 a page,
// as a code plus the message and file:line (web addresses without their query).
(()=>{if(typeof addEventListener!=='function'||typeof fetch!=='function')return;let sent=0;const seen=new Set();
  const report=(msg,src,line,col,stack)=>{try{if(sent>=3)return;const file=String(src||'');if(file&&!/betthisguy\.com|^\/|^https?:\/\/localhost/.test(file)&&!file.startsWith(location.origin))return;
    const m=String(msg||'').replace(/https?:\/\/[^\s?#]+[?#]\S*/g,u=>u.split(/[?#]/)[0]).slice(0,180),f=file.replace(/^https?:\/\/[^/]+/,'').split(/[?#]/)[0].slice(0,60),key=`${m}|${f}|${line||0}`;if(seen.has(key))return;seen.add(key);sent++;
    fetch('/api/client-error',{method:'POST',keepalive:true,headers:{'content-type':'application/json'},body:JSON.stringify({msg:m,file:f,line:Number(line)||0,col:Number(col)||0,stack:String(stack||'').split('\n').slice(0,4).map(x=>x.replace(/https?:\/\/[^/\s]+/g,'').split(/[?#]/)[0].trim()).join(' | ').slice(0,300)})}).catch(()=>{})}catch{}};
  addEventListener('error',e=>{if(e?.message)report(e.message,e.filename,e.lineno,e.colno,e.error?.stack)});
  addEventListener('unhandledrejection',e=>{const r=e?.reason,st=String(r?.stack||''),m=st.match(/(https?:\/\/[^\s)]+\.js[^\s):]*):(\d+):(\d+)/);if(m)report(`Unhandled: ${r?.message||r}`,m[1],m[2],m[3],st)});
})();
const ICON_PATHS={"clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "arrow-right": "<path d=\"M5 12h14M13 6l6 6-6 6\"/>", "external": "<path d=\"M14 4h6v6\"/><path d=\"M20 4l-9 9\"/><path d=\"M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5\"/>", "check": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8.5 12.5 2.5 2.5 4.5-5\"/>", "fair": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12h8\"/>", "over": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m9 9 6 6M15 9l-6 6\"/>", "bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"/>", "lock": "<rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>", "star": "<path d=\"m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z\"/>", "sliders": "<path d=\"M20 6h-8M8 6H4M20 12h-4M12 12H4M20 18h-6M10 18H4M10 4v4M16 10v4M12 16v4\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-4-4\"/>", "share": "<path d=\"M4 13v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6\"/><path d=\"m16 7-4-4-4 4M12 3v13\"/>", "layers": "<path d=\"m12 3 9 5-9 5-9-5z\"/><path d=\"m3 13 9 5 9-5\"/>"};
const icon=(name,cls='ico')=>`<svg class="${cls}" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]||''}</svg>`;
function readStored(key,fallback){try{const value=JSON.parse(localStorage.getItem(key)||'null');return value&&typeof value==='object'&&Array.isArray(value)===Array.isArray(fallback)?value:fallback}catch{return fallback}}
const demoProps=[
 {id:1,sport:'NFL',player:'Josh Allen',team:'BUF · vs MIA',market:'Passing Yards',line:271.5,open:264.5,side:'Over',over:-112,under:-108,edge:12.4,conf:82,time:'5:20 PM',note:'Projection 287.4 · pace-up matchup',trend:[264.5,266.5,268.5,271.5]},
 {id:2,sport:'NFL',player:'CeeDee Lamb',team:'DAL · @ NYG',market:'Receiving Yards',line:82.5,open:88.5,side:'Under',over:104,under:-124,edge:11.1,conf:79,time:'Thu 5:15 PM',note:'Target share down in current model',trend:[88.5,87.5,84.5,82.5]},
 {id:3,sport:'MLB',player:'Logan Webb',team:'SF · vs ARI',market:'Strikeouts',line:5.5,open:4.5,side:'Over',over:105,under:-125,edge:10.6,conf:77,time:'6:45 PM',note:'Opponent K rate supports the over',trend:[4.5,4.5,5,5.5]},
 {id:4,sport:'NBA',player:'Stephen Curry',team:'GSW · vs LAL',market:'Points',line:28.5,open:27.5,side:'Over',over:-118,under:-102,edge:9.8,conf:74,time:'7:00 PM',note:'Projection 31.2 · usage advantage',trend:[27.5,27.5,28,28.5]},
 {id:5,sport:'NBA',player:'Domantas Sabonis',team:'SAC · vs PHX',market:'Rebounds',line:13.5,open:14.5,side:'Under',over:-105,under:-115,edge:8.9,conf:71,time:'7:00 PM',note:'Reduced rebound chances in matchup sim',trend:[14.5,14.5,14,13.5]},
 {id:6,sport:'NHL',player:'Connor McDavid',team:'EDM · @ VAN',market:'Shots',line:3.5,open:3.5,side:'Over',over:115,under:-135,edge:8.2,conf:69,time:'7:30 PM',note:'Price moved while line held',trend:[3.5,3.5,3.5,3.5]},
 {id:7,sport:'NFL',player:'Christian McCaffrey',team:'SF · @ SEA',market:'Receiving Yards',line:36.5,open:32.5,side:'Over',over:-110,under:-110,edge:7.6,conf:68,time:'Sun 1:05 PM',note:'Route share projects above baseline',trend:[32.5,34.5,35.5,36.5]},
 {id:8,sport:'NBA',player:'Jayson Tatum',team:'BOS · @ NYK',market:'Assists',line:5.5,open:6.5,side:'Under',over:-120,under:100,edge:7.2,conf:66,time:'4:30 PM',note:'Potential assists trending lower',trend:[6.5,6.5,5.5,5.5]},
 {id:9,sport:'MLB',player:'Aaron Judge',team:'NYY · @ BOS',market:'Total Bases',line:1.5,open:1.5,side:'Over',over:-130,under:110,edge:4.6,conf:57,time:'4:10 PM',note:'Strong platoon split, but the price is expensive',trend:[1.5,1.5,1.5,1.5]},
 {id:10,sport:'NHL',player:'Auston Matthews',team:'TOR · vs OTT',market:'Shots',line:4.5,open:5.5,side:'Under',over:105,under:-125,edge:2.7,conf:51,time:'6:00 PM',note:'Thin edge after the market correction',trend:[5.5,5,4.5,4.5]},
 {id:11,sport:'NBA',player:'LeBron James',team:'LAL · @ GSW',market:'Assists',line:7.5,open:6.5,side:'Over',over:-108,under:-112,edge:10.2,conf:76,time:'7:00 PM',note:'Creation load projects above baseline',trend:[6.5,7,7.5,7.5]},
 {id:12,sport:'NBA',player:'Anthony Edwards',team:'MIN · vs DEN',market:'Points',line:27.5,open:28.5,side:'Under',over:-105,under:-115,edge:6.7,conf:64,time:'5:30 PM',note:'Matchup model trims scoring efficiency',trend:[28.5,28,27.5,27.5]},
 {id:13,sport:'NFL',player:'Lamar Jackson',team:'BAL · @ CIN',market:'Rushing Yards',line:52.5,open:48.5,side:'Over',over:-110,under:-110,edge:9.3,conf:73,time:'Sun 10:00 AM',note:'Designed-run share remains elevated',trend:[48.5,49.5,51.5,52.5]},
 {id:14,sport:'NFL',player:'Justin Jefferson',team:'MIN · vs GB',market:'Receiving Yards',line:91.5,open:94.5,side:'Under',over:100,under:-120,edge:6.4,conf:63,time:'Sun 1:25 PM',note:'Coverage matchup creates a lower median',trend:[94.5,93.5,92.5,91.5]},
 {id:15,sport:'MLB',player:'Shohei Ohtani',team:'LAD · vs SD',market:'Total Bases',line:2.5,open:1.5,side:'Over',over:120,under:-140,edge:9.1,conf:72,time:'7:10 PM',note:'Power matchup drives the ceiling',trend:[1.5,2,2.5,2.5]},
 {id:16,sport:'MLB',player:'Blake Snell',team:'LAD · @ SF',market:'Strikeouts',line:6.5,open:7.5,side:'Under',over:-105,under:-115,edge:6.2,conf:62,time:'6:45 PM',note:'Pitch-count projection limits upside',trend:[7.5,7,6.5,6.5]},
 {id:17,sport:'NHL',player:'Nathan MacKinnon',team:'COL · vs DAL',market:'Points',line:1.5,open:1.5,side:'Over',over:105,under:-125,edge:8.4,conf:69,time:'6:30 PM',note:'Top-line matchup supports multi-point upside',trend:[1.5,1.5,1.5,1.5]},
 {id:18,sport:'NHL',player:'David Pastrnak',team:'BOS · @ NYR',market:'Shots',line:4.5,open:4.5,side:'Over',over:-105,under:-115,edge:6.5,conf:63,time:'4:00 PM',note:'Shot volume remains stable on the road',trend:[4.5,4.5,4.5,4.5]}
];
let props=[];
let movementRefreshTimer=null,movementRefreshPending=false,movementLastCheck=0,movementRefreshFailed=false;
let baseLiveProps=[];
let scheduleGames=[];
const futurePropBoards=new Map();
const eventBoardRequests=new Map();
let livePropsPromise=null,schedulePromise=null;
let feedMode='loading';
let feedUpdatedAt=null;
let feedCoverage=null;
const resumeSession=(()=>{try{const saved=JSON.parse(localStorage.getItem('btg-app-session')||'null');return saved&&Date.now()-saved.at<1800000?saved:null}catch{return null}})();
// The board's league. NBA is in beta until launch: ?nba=1 turns the NFL|NBA
// switch on for this browser and ?nba=0 turns it off. Switching league reloads
// the page, so NFL and NBA boards never share state.
// NBA is live from opening night (Oct 20, 2026): everyone gets the NFL|NBA switch.
const NBA_BETA=true;
// The league you last picked; until you pick, NBA on nights without an NFL
// game (Tuesday, Wednesday, Friday, Saturday, Eastern time) once the season starts.
const LEAGUE=(()=>{try{const asked=new URLSearchParams(location.search).get('league');if(asked==='NBA'||asked==='NFL')localStorage.setItem('btg-league',asked);const saved=localStorage.getItem('btg-league');if(saved==='NBA'||saved==='NFL')return saved}catch{}
  const now=Date.now(),day=new Date(now-4*3600000).getUTCDay();return now>=Date.parse('2026-10-20T14:00:00Z')&&[2,3,5,6].includes(day)?'NBA':'NFL'})();
// An alert's link can open the prediction view (?view=predictions).
try{const v=new URLSearchParams(location.search).get('view');if(v==='predictions'||v==='odds')localStorage.setItem('btg-price-view',v)}catch{}
// Newest picks: a NEW tag (with how long ago) for 3 hours, until the game starts.
function newTag(posted,start,now=Date.now()){const t=Date.parse(posted||''),m=Math.round((now-t)/60000);if(!t||m>180||Date.parse(start||'')<=now)return '';return `<em class="on-new">NEW · ${m<1?'just now':m<60?`${m}m ago`:`${Math.round(m/60)}h ago`}</em>`}
// An alert opens /?pick=<id>: that pick is revealed, scrolled to and highlighted, once.
function focusPick(){let id='';try{id=new URLSearchParams(location.search).get('pick')||''}catch{}if(!id||focusPick.done)return;
  // From a "Your bet hit" alert (?share=1, Nov 5): open the pick's sheet, where "Share this hit" waits.
  try{if(new URLSearchParams(location.search).get('share')==='1'&&!focusPick.shared){const all=[...(window.BTGOfficialRows?.()||[]),...(window.BTGPmRows?.()||[]),...(Array.isArray(window.BTG_HOME)?window.BTG_HOME:[]),...(Array.isArray(window.BTG_REC_ROWS)?window.BTG_REC_ROWS:[])],r=all.find(x=>x?.id===id);if(r&&window.BTGOpenPick){focusPick.shared=true;focusPick.done=true;window.btgCount?.('share:from-hit');setTimeout(()=>{window.BTGOpenPick(r);setTimeout(()=>{const b=[...document.querySelectorAll('dialog[open] button')].find(x=>/Share this hit/.test(x.textContent||''));if(b){b.scrollIntoView({block:'center',behavior:'smooth'});b.classList.add('share-flash');setTimeout(()=>b.classList.remove('share-flash'),4000)}},500)},300);try{const u=new URL(location.href);u.searchParams.delete('pick');u.searchParams.delete('share');history.replaceState(null,'',u.pathname+u.search+u.hash)}catch{}return}}}catch{}
  const el=[...document.querySelectorAll('[data-pick-id]')].find(e=>e.dataset.pickId===id);if(!el)return;focusPick.done=true;
  for(let p=el.parentElement;p&&p!==document.body;p=p.parentElement)if(p.hidden){p.hidden=false;const b=p.previousElementSibling;if(b?.matches?.('[data-on-toggle]'))b.setAttribute('aria-expanded','true')}
  el.classList.add('on-flash');setTimeout(()=>el.scrollIntoView({behavior:'smooth',block:'center'}),350);setTimeout(()=>el.classList.remove('on-flash'),5000);
  // From a new-pick alert (?slip=id,id, Nov 14): the alert's picks go straight into the bet slip,
  // the same way a tap on a card's price adds it (picks not started or graded only), then the slip opens.
  let slip=[];try{slip=(new URLSearchParams(location.search).get('slip')||'').split(',').filter(Boolean).slice(0,6)}catch{}
  if(slip.length)setTimeout(()=>{let n=0;const rows=[...(window.BTGOfficialRows?.()||[]),...(window.BTGPmRows?.()||[])];
    for(const sid of slip){const r=rows.find(x=>x?.id===sid);if(!r||['won','lost','push','void'].includes(r.result)||Date.parse(r.game_time)<=Date.now())continue;try{if(r.legs||r.kind==='parlay'?addParlayToSlip(r):addBetToSlip(r))n++}catch{}}
    window.btgCount?.('funnel:push-slip');if(n&&typeof innerWidth==='number'&&innerWidth<=720&&typeof showMobilePage==='function')setTimeout(()=>showMobilePage('slip',true),900)},700);
  try{const u=new URL(location.href);u.searchParams.delete('pick');u.searchParams.delete('view');u.searchParams.delete('slip');history.replaceState(null,'',u.pathname+u.search+u.hash)}catch{}}
const leagueParam=(prefix='?')=>LEAGUE==='NBA'?`${prefix}sport=NBA`:'';
// The URL's ?league= wins over the saved choice, so switching rewrites it
// (a reload of /?league=NBA would otherwise land on NBA again).
// Switching league loads that league's page. The tapped button lights up and the
// page dims at once (painted before the navigation starts), and the next page
// times the switch from the tap (perf:switch:*).
function switchLeague(league){const l=league==='NBA'?'NBA':'NFL';try{localStorage.setItem('btg-league',l)}catch{}try{sessionStorage.setItem('btg-switch-at',String(Date.now()))}catch{}
  document.querySelectorAll?.('#leagueSwitch [data-league]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.league===l)));document.body?.classList.add('league-switching');
  const u=new URL(location.href);u.searchParams.set('league',l);const go=()=>location.assign(u.toString());if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>requestAnimationFrame(go));else go()}
let state={sport:LEAGUE,game:'All',team:'All',day:'All',timeSlot:'All',market:'All',side:'All',move:'All',minEdge:0,minConf:0,oddsType:'All',sort:'edge',search:'',high:false,heat:null,view:'board',boardSport:LEAGUE,boardMarket:'All',boardGame:'All',saved:new Set(readStored('propedge-saved',[]).filter(value=>typeof value==='string'&&value.startsWith('['))),slip:[]};
const initializedPages=new Set(['props']);
let mixerSetup=false,selectedPlayer='',propRenderLimit=24,visiblePropTotal=0;
if(resumeSession?.state){const saved=state.saved;state={...state,...resumeSession.state,saved,slip:Array.isArray(resumeSession.state.slip)?resumeSession.state.slip:[]}}
state.sport=LEAGUE;state.boardSport=LEAGUE;
const preferenceDefaults={books:[],favoriteSports:['NFL'],risk:'balanced',typicalWager:100,weeklyBudget:100,noWeeklyLimit:true,bookPings:true,hideInactive:true,lineAlerts:true,shareTheme:'classic',minBookCoverage:3,maxParlayLegs:8,avoidSameGame:true,hideLongshots:true,browserAlerts:false};
// $100 is the site-wide default wager: American odds are quoted per $100, so
// "+175" reads as "win $175". Viewers still on the old $10 default move to
// $100 once; a wager chosen after that is kept.
const upgradePreferences=p=>{if(!p.wagerDefault100&&Number(p.typicalWager)===10)p.typicalWager=100;p.wagerDefault100=true;
  // The weekly limit is opt-in: an untouched $100 default turns off once. The
  // prop rating always needs 3 sportsbooks (no longer a setting).
  if(!p.limitOptIn&&Number(p.weeklyBudget)===100)p.noWeeklyLimit=true;p.limitOptIn=true;p.minBookCoverage=3;return p};
function wagerStake(){return Math.max(1,Number(preferences?.typicalWager)||100)}
// Prediction apps show what a bet pays back in total ($10 at 44% pays $23),
// sportsbooks what it wins on top (+$13). Our prediction prices follow the apps.
function pmPays(stake,dec){return dec?`pays $${Math.round(stake*dec).toLocaleString('en-US')}`:'—'}
// Sportsbook price: the win on top, then the total back with the stake.
function bookPays(stake,dec){return dec?`wins $${Math.round(stake*(dec-1)).toLocaleString('en-US')} · pays $${Math.round(stake*dec).toLocaleString('en-US')}`:'—'}
const stakeText=v=>`$${Number.isInteger(v)?v.toLocaleString('en-US'):v.toFixed(2)}`;
// Default parlay bet (Settings); left blank, a quarter of the default bet, as our record's $25 parlays.
function parlayStake(){const v=preferences?.parlayWager;return v!==null&&v!==undefined&&v!==''&&Number(v)>0?Number(v):wagerStake()/4}
function wagerLabel(){return '$'+wagerStake().toLocaleString('en-US',{maximumFractionDigits:2})}
let preferences=upgradePreferences({...preferenceDefaults,...readStored('bet-this-guy-preferences',{})});
try{localStorage.setItem('bet-this-guy-preferences',JSON.stringify(preferences))}catch{}
preferences.avoidSameGame=false;
preferences.maxParlayLegs=Math.max(2,Math.min(10,Number(preferences.maxParlayLegs)||8));
preferences.books=Array.isArray(preferences.books)?preferences.books:[];
let trackedParlays=readStored('bet-this-guy-tracked',[]);
// One record everywhere (Nov 3, Tim): singles and parlays together, money first.
// s is a season object (wins, losses, pushes, profit, parlayWins, parlayLosses, parlayProfit).
window.btgAll=s=>s?{wins:(+s.wins||0)+(+s.parlayWins||0),losses:(+s.losses||0)+(+s.parlayLosses||0),pushes:+s.pushes||0,profit:Math.round((+s.profit||0)+(+s.parlayProfit||0))}:null;
window.btgMoney=v=>`${v<0?'−':'+'}$${Math.abs(Math.round(+v||0)).toLocaleString('en-US')}`;
window.btgRecordText=s=>{const a=window.btgAll(s);return a?`${window.btgMoney(a.profit)} (${a.wins}–${a.losses}${a.pushes?`–${a.pushes}`:''})`:''};
// First visit: the welcome sheet is the one ask. For the rest of that visit the
// alerts banner and the board's alerts card stay hidden; later visits show them.
window.btgWelcomeVisit=()=>{try{if(sessionStorage.getItem('btg-welcome-visit')==='1')return true;if(localStorage.getItem('btg-welcomed')!=='1'){sessionStorage.setItem('btg-welcome-visit','1');return true}}catch{}return false};
// Theme: Dark (default), Light, or Auto (follows the phone). The other pages
// read the same btg-theme key.
function themeMode(){try{const t=localStorage.getItem('btg-theme');return t==='light'||t==='auto'?t:'dark'}catch{return 'dark'}}
function applyTheme(){const t=themeMode(),light=t==='light'||(t==='auto'&&!!window.matchMedia?.('(prefers-color-scheme: light)').matches);document.body.classList.toggle('light',light)}
function setTheme(t){try{localStorage.setItem('btg-theme',t)}catch{}applyTheme()}
window.matchMedia?.('(prefers-color-scheme: light)')?.addEventListener?.('change',applyTheme);
const savePreferences=()=>{localStorage.setItem('bet-this-guy-preferences',JSON.stringify(preferences));return window.BTGAuth?.savePreferences(preferences)};
const saveTrackedParlays=()=>localStorage.setItem('bet-this-guy-tracked',JSON.stringify(trackedParlays));
function saveAppSession(){try{const{saved,...serialState}=state;localStorage.setItem('btg-app-session',JSON.stringify({at:Date.now(),state:serialState,mobilePage:document.body?.dataset.mobilePage||'props',wager:document.querySelector('#wager')?.value||preferences.typicalWager,scrollY:window.scrollY}));localStorage.setItem('btg-last-active',String(Date.now()))}catch{}}
const normalizeBookName=value=>{const key=String(value||'').toLowerCase().replace(/[^a-z0-9]/g,'');return key==='espnbet'?'thescorebet':key};
// Prices shown on the board come from the big five books, or the viewer's own
// books when they pick some. Every licensed book still feeds the fair price.
const BIG_FIVE_BOOKS=['DraftKings','FanDuel','BetMGM','Caesars','Fanatics'];
const shownBooks=()=>preferences.books.length?preferences.books:BIG_FIVE_BOOKS;
const bookAllowed=book=>shownBooks().some(selected=>normalizeBookName(selected)===normalizeBookName(book));
const sportsbookLinks={draftkings:'https://sportsbook.draftkings.com/',fanduel:'https://sportsbook.fanduel.com/',betmgm:'https://sports.betmgm.com/en/sports',caesars:'https://sportsbook.caesars.com/',betrivers:'https://www.betrivers.com/',thescorebet:'https://thescore.bet/',fanatics:'https://sportsbook.fanatics.com/',bet365:'https://www.bet365.com/',hardrockbet:'https://www.hardrock.bet/'};
const sportsbookDestination=book=>sportsbookLinks[normalizeBookName(book)]||null;
const betHandoffText=p=>`${p.player} — ${p.market}, ${p.side} ${p.line} (${formatOdds(recommendedOdds(p))})`;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const americanToDecimal=o=>o>0?1+o/100:1+100/Math.abs(o);
const formatOdds=o=>o!==null&&o!==undefined&&Number.isFinite(Number(o))?(o>0?`+${o}`:`${o}`):'—';
const formatOddsPretty=o=>o>0?`+${Math.round(o)}`:`${Math.round(o)}`;
const formatMoney=n=>`$${n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}`;
const propIdentity=p=>`${p.eventID||'demo'}|${p.player}|${p.market}|${p.line}|${p.side}`;
function savedPropKey(p){return JSON.stringify([p?.eventID,p?.player,p?.market,p?.line])}
function slipSelectionKey(p,side){return JSON.stringify([savedPropKey(p),side])}
let firePropKeys=new Set();
function calibrateFirePool(){const limit=Math.min(4,Math.max(1,Math.ceil(props.length/150))),sportCounts=new Map(),chosen=[];for(const p of [...props].filter(p=>p.edge>=4.5&&p.bookCount>=Math.max(3,preferences.minBookCoverage)&&!p.oneSided&&!(Date.parse(p.startsAt||'')<=Date.now())).sort((a,b)=>b.edge-a.edge||b.conf-a.conf)){const count=sportCounts.get(p.sport)||0;if(count>=2)continue;sportCounts.set(p.sport,count+1);chosen.push(propIdentity(p));if(chosen.length>=limit)break}firePropKeys=new Set(chosen)}
const getTier=(edge,p)=>p&&firePropKeys.has(propIdentity(p))?{key:'inferno',icon:'▲',label:'Top edge',quip:'One of the strongest verified multi-book edges on the current board'}:edge>=3.5?{key:'hot',icon:'▲',label:'Strong edge',quip:'A strong price edge, just below the board’s top tier'}:edge>=2?{key:'warm',icon:'●',label:'Moderate edge',quip:'Worth a look, but shop for the best line'}:edge>=1?{key:'chilly',icon:'●',label:'Small edge',quip:'A smaller edge. Proceed carefully.'}:{key:'ice',icon:'○',label:'No edge',quip:'Pass for now. The price is not there.'};
const parlaySections=[
 {name:'Long shot',history:'moonshot',subtitle:'+2501 to +15000 · highest payout, highest risk',tag:'LONG SHOT',minLegs:4,maxLegs:7,minEdge:3,minOdds:2501,maxOdds:15000,blurb:'A bold but more selective swing using solid-rated props and a manageable number of legs.'},
 {name:'Mid-range',history:'swing',subtitle:'+1000 to +2500 · moderate risk',tag:'MID-RANGE',minLegs:3,maxLegs:6,minEdge:3,minOdds:1000,maxOdds:2500,blurb:'A middle-ground payout with a limited number of legs.'},
 {name:'Conservative',history:'reasonable',subtitle:'+100 to +999 · lower risk',tag:'CONSERVATIVE',minLegs:2,maxLegs:4,minEdge:4,minOdds:100,maxOdds:999,blurb:'A shorter, more realistic combination using stronger-rated props.'}
];
const parlayFeeds=parlaySections.map(()=>[]);
const parlaySignatures=parlaySections.map(()=>new Set());
const parlayRecentLegs=parlaySections.map(()=>new Set());
const parlayExposure=new Map();
let parlaySerial=0;
let activeParlaySection=2;
const decimalToAmerican=dec=>dec>=2?Math.round((dec-1)*100):Math.round(-100/(dec-1));
let mixerSelection=null,mixerComboKey='',mixerOptionCount=0;
const mixerSeenKeys=new Set();
let mixerLastLegs=new Set();
const mixerExposure=new Map();
const mixerCandidateCache=new Map();
const mixerPropExposure=new Map();
let mixerHistoryScope='',mixerPreviousSelection=null,mixerNotice='';
const teamParts=p=>p.team.split(/\s+·\s+(?:vs|@)\s+/);
const gameName=p=>{const [team,opponent]=teamParts(p);return `${team} ${p.team.includes('· @')?'@':'vs'} ${opponent}`};
const localDateKey=value=>{const date=new Date(value);if(Number.isNaN(date.getTime()))return null;return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`};
const fallbackWeekday=value=>{const match=String(value||'').match(/^(Sun|Mon|Tue|Wed|Thu|Fri|Sat)\b/i);return match?`weekday:${titleCase(match[1])}`:null};
const propDay=p=>p.startsAt?localDateKey(p.startsAt):(p.day||fallbackWeekday(p.time));
const scheduleDay=game=>localDateKey(game.status?.startsAt);
const dayLabel=value=>{if(value.startsWith('weekday:'))return value.slice(8);const date=new Date(`${value}T12:00:00`),today=new Date(),tomorrow=new Date();tomorrow.setDate(today.getDate()+1);const prefix=value===localDateKey(today)?'Today · ':value===localDateKey(tomorrow)?'Tomorrow · ':'';return prefix+date.toLocaleDateString([],{weekday:'short',month:'short',day:'numeric'})};
const movementName=p=>p.line>p.open?'Up':p.line<p.open?'Down':'Hold';
const timeSlot=p=>{const match=p.time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);if(!match)return'All';let hour=+match[1]%12+(match[3].toUpperCase()==='PM'?12:0);return hour<12?'Morning':hour<17?'Afternoon':hour<21?'Evening':'Late'};
const recommendedOdds=p=>p.side==='Over'?p.over:p.under;
const oddsType=p=>recommendedOdds(p)>0?'Plus':recommendedOdds(p)<=-120?'Heavy':'Standard';
const americanProbability=odds=>odds>0?100/(odds+100):Math.abs(odds)/(Math.abs(odds)+100);
const titleCase=value=>String(value||'Prop').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/_/g,' ').toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
const escapeRegExp=value=>value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const marketLabels={points:'Points',rebounds:'Rebounds',assists:'Assists',passingYards:'Passing Yards',rushingYards:'Rushing Yards',receivingYards:'Receiving Yards',receptions:'Receptions',strikeouts:'Strikeouts',totalBases:'Total Bases',hits:'Hits',homeRuns:'Home Runs',shotsOnGoal:'Shots on Goal',shots:'Shots',saves:'Saves',goals:'Goals',blocks:'Blocks',steals:'Steals',threePointersMade:'3-Pointers Made',player_pass_yds:'Passing Yards',player_pass_tds:'Passing Touchdowns',player_pass_completions:'Pass Completions',player_pass_attempts:'Pass Attempts',player_pass_interceptions:'Interceptions Thrown',player_pass_longest_completion:'Longest Pass Completion',player_pass_rush_yds:'Passing + Rushing Yards',player_pass_rush_reception_tds:'Pass + Rush + Receiving TDs',player_pass_rush_reception_yds:'Pass + Rush + Receiving Yards',player_rush_yds:'Rushing Yards',player_rush_attempts:'Rush Attempts',player_rush_longest:'Longest Rush',player_rush_tds:'Rushing Touchdowns',player_receptions:'Receptions',player_reception_yds:'Receiving Yards',player_reception_longest:'Longest Reception',player_reception_tds:'Receiving Touchdowns',player_rush_reception_yds:'Rush + Receiving Yards',player_rush_reception_tds:'Rush + Receiving Touchdowns',player_kicking_points:'Kicking Points',player_field_goals:'Field Goals',player_pats:'Extra Points',player_sacks:'Sacks',player_solo_tackles:'Solo Tackles',player_tackles_assists:'Tackles + Assists',player_defensive_interceptions:'Defensive Interceptions',player_tds:'Touchdowns',player_points:'Points',player_rebounds:'Rebounds',player_assists:'Assists',player_threes:'3-Pointers Made',player_blocks:'Blocks',player_steals:'Steals',player_blocks_steals:'Blocks + Steals',player_turnovers:'Turnovers',player_points_rebounds_assists:'Points + Rebounds + Assists',player_points_rebounds:'Points + Rebounds',player_points_assists:'Points + Assists',player_rebounds_assists:'Rebounds + Assists',player_field_goals:'Field Goals Made',player_frees_made:'Free Throws Made',player_frees_attempts:'Free Throws Attempted',batter_hits:'Hits',batter_total_bases:'Total Bases',batter_home_runs:'Home Runs',batter_rbis:'RBIs',batter_runs_scored:'Runs',batter_hits_runs_rbis:'Hits + Runs + RBIs',batter_singles:'Singles',batter_doubles:'Doubles',batter_triples:'Triples',batter_walks:'Walks',batter_strikeouts:'Batter Strikeouts',batter_stolen_bases:'Stolen Bases',pitcher_strikeouts:'Pitcher Strikeouts',pitcher_hits_allowed:'Hits Allowed',pitcher_walks:'Walks Allowed',pitcher_earned_runs:'Earned Runs',pitcher_outs:'Pitching Outs',player_power_play_points:'Power Play Points',player_blocked_shots:'Blocked Shots',player_shots_on_goal:'Shots on Goal',player_goals:'Goals',player_total_saves:'Saves'};
Object.assign(marketLabels,{player_anytime_td:'Anytime Touchdown',player_1st_td:'First Touchdown',player_last_td:'Last Touchdown',player_tds_over:'Touchdowns',player_double_double:'Double-Double',player_triple_double:'Triple-Double',player_first_basket:'First Basket',player_first_team_basket:'First Team Basket',batter_first_home_run:'First Home Run',pitcher_record_a_win:'Pitcher to Record a Win',player_goal_scorer_anytime:'Anytime Goal Scorer',player_goal_scorer_first:'First Goal Scorer',player_goal_scorer_last:'Last Goal Scorer'});
Object.assign(marketLabels,{player_pass_yds_q1:'First Quarter Passing Yards',player_assists:'Assists'});
const gameTimeFormatter=new Intl.DateTimeFormat(undefined,{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}),gameTimeLabels=new Map();
const formatGameTime=(value,live=false)=>{if(!value)return 'Date unavailable';const timestamp=new Date(value).getTime();if(!Number.isFinite(timestamp))return 'Date unavailable';const key=`${timestamp}|${live}`;if(!gameTimeLabels.has(key)){if(gameTimeLabels.size>200)gameTimeLabels.clear();gameTimeLabels.set(key,gameTimeFormatter.format(timestamp))}return gameTimeLabels.get(key)};
const refreshCachedTime=p=>{const price=recommendedOdds(p),fairChance=Number.isFinite(price)?Math.min(99,(americanProbability(price)+p.edge/100)*100):null,bookMatch=String(p.note||'').match(/(?:Best (?:at|price at)|at) ([^,]+?)(?: vs| price|$)/i);return{...p,time:p.startsAt?formatGameTime(p.startsAt,p.live):p.time,fairChance:p.fairChance||(fairChance?+fairChance.toFixed(1):null),bestBook:p.bestBook||bookMatch?.[1]||'Best available'}};
function bestBookPrice(odd,line){const entries=Object.entries(odd?.byBookmaker||{}).filter(([,book])=>book.available&&Number.isFinite(+book.odds)&&Math.abs(+book.odds)<=5000&&Number.isFinite(+book.overUnder)&&+book.overUnder===line);if(!entries.length)return null;entries.sort((a,b)=>+b[1].odds-+a[1].odds);return{odds:+entries[0][1].odds,book:titleCase(entries[0][0])}}
function playerNameFromOdd(odd,market){const id=String(odd.playerID||odd.statEntityID||'').replace(/_\d+_[A-Z0-9_]+$/,'').replace(/_/g,' ').trim();if(id)return titleCase(id);const name=odd.marketName||'';return name.replace(new RegExp(`\\s+${escapeRegExp(market)}.*$`,'i'),'').replace(/\s+Over\/Under.*$/i,'').trim()||'Player'}
function normalizeOddsApi(events){const out=[];for(const event of events){const groups=new Map();for(const bookmaker of event.bookmakers||[]){for(const market of bookmaker.markets||[]){for(const outcome of market.outcomes||[]){const side=String(outcome.name||'').toLowerCase();const line=Number(outcome.point);const player=String(outcome.description||'').trim();const price=Number(outcome.price);if(!['over','under'].includes(side)||!player||!Number.isFinite(line)||!Number.isFinite(price))continue;const key=`${player}|${market.key}|${line}`,group=groups.get(key)||{player,marketKey:market.key,line,over:[],under:[],byBook:new Map()};const offer={price,book:bookmaker.title||titleCase(bookmaker.key)};group[side].push(offer);const pair=group.byBook.get(bookmaker.key)||{};pair[side]=price;group.byBook.set(bookmaker.key,pair);groups.set(key,group)}}}for(const group of groups.values()){if(!group.over.length||!group.under.length)continue;const paired=[...group.byBook.values()].filter(pair=>Number.isFinite(pair.over)&&Number.isFinite(pair.under));if(!paired.length)continue;const fair=paired.map(pair=>{const over=americanProbability(pair.over),under=americanProbability(pair.under),total=over+under;return{over:over/total,under:under/total}}),fairOver=fair.reduce((sum,pair)=>sum+pair.over,0)/fair.length,fairUnder=fair.reduce((sum,pair)=>sum+pair.under,0)/fair.length,bestOver=group.over.sort((a,b)=>b.price-a.price)[0],bestUnder=group.under.sort((a,b)=>b.price-a.price)[0],overEdge=(fairOver-americanProbability(bestOver.price))*100,underEdge=(fairUnder-americanProbability(bestUnder.price))*100,side=overEdge>=underEdge?'Over':'Under',edge=Math.max(.2,overEdge,underEdge);if(edge>20)continue;const chosen=side==='Over'?bestOver:bestUnder,startsAt=new Date(event.commence_time),live=startsAt.getTime()<=Date.now(),market=marketLabels[group.marketKey]||titleCase(group.marketKey),confidence=Math.round(Math.min(88,52+edge*3));out.push({id:out.length+1,sport:event.sport_label||titleCase(event.sport_key),player:group.player,team:`${event.away_team||'Away'} · @ ${event.home_team||'Home'}`,market,line:group.line,open:group.line,side,over:bestOver.price,under:bestUnder.price,edge:+edge.toFixed(1),rawEdge:+Math.max(overEdge,underEdge).toFixed(2),pairedBooks:paired.length,conf:confidence,time:formatGameTime(startsAt,live),startsAt:Number.isNaN(startsAt.getTime())?null:startsAt.toISOString(),note:`Best at ${chosen.book} vs no-vig market consensus`,trend:[group.line,group.line,group.line,group.line],eventID:event.eventID||event.id,live})}}return out}
function normalizeLiveProps(payload){const events=Array.isArray(payload?.data)?payload.data:[];if(events.some(event=>Array.isArray(event?.bookmakers)))return normalizeOddsApi(events).sort((a,b)=>b.edge-a.edge).slice(0,400);const out=[];for(const event of events){const odds=event.odds||{},seen=new Set(),away=event.teams?.away?.names?.short||event.teams?.away?.names?.medium||'Away',home=event.teams?.home?.names?.short||event.teams?.home?.names?.medium||'Home';for(const odd of Object.values(odds)){if(!odd||seen.has(odd.oddID)||['all','home','away'].includes(odd.statEntityID)||odd.betTypeID!=='ou'||!['game','reg'].includes(odd.periodID)||!['over','under'].includes(odd.sideID))continue;const opposing=odds[odd.opposingOddID];if(!opposing)continue;seen.add(odd.oddID);seen.add(opposing.oddID);const over=odd.sideID==='over'?odd:opposing,under=odd.sideID==='under'?odd:opposing,line=+(over.bookOverUnder||under.bookOverUnder||over.fairOverUnder);if(!Number.isFinite(line)||+over.fairOverUnder!==line||+under.fairOverUnder!==line)continue;const overPrice=bestBookPrice(over,line),underPrice=bestBookPrice(under,line);if(!overPrice||!underPrice)continue;const overFair=Number(over.fairOdds),underFair=Number(under.fairOdds);if(!Number.isFinite(overFair)||!Number.isFinite(underFair)||Math.abs(overFair)>5000||Math.abs(underFair)>5000)continue;const overEdge=(americanProbability(overFair)-americanProbability(overPrice.odds))*100,underEdge=(americanProbability(underFair)-americanProbability(underPrice.odds))*100,side=overEdge>=underEdge?'Over':'Under',edge=Math.max(.2,overEdge,underEdge);if(edge>20)continue;const chosen=side==='Over'?overPrice:underPrice,market=marketLabels[over.statID]||titleCase(over.statID),player=playerNameFromOdd(over,market),startsAt=event.status?.startsAt?new Date(event.status.startsAt):null,time=formatGameTime(startsAt,event.status?.live),open=+(over.openBookOverUnder||under.openBookOverUnder||line),confidence=Math.round(Math.min(88,52+edge*3));out.push({id:out.length+1,sport:event.leagueID||event.sportID||'SPORT',player,team:`${away} · @ ${home}`,market,line,open:Number.isFinite(open)?open:line,side,over:overPrice.odds,under:underPrice.odds,edge:+edge.toFixed(1),conf:confidence,time,startsAt:startsAt&&!Number.isNaN(startsAt)?startsAt.toISOString():null,note:`${chosen.book} price vs fair market consensus`,trend:[Number.isFinite(open)?open:line,line,line,line],eventID:event.eventID,live:Boolean(event.status?.live)})}}const counts=new Map();return out.sort((a,b)=>b.edge-a.edge).filter(p=>{const count=counts.get(p.sport)||0;if(count>=100)return false;counts.set(p.sport,count+1);return true}).slice(0,400)}
const normalizeLivePropsBase=normalizeLiveProps;
function normalizeOneSidedHomeRuns(events){const out=[];for(const event of events){const groups=new Map();for(const bookmaker of event.bookmakers||[]){for(const market of bookmaker.markets||[]){if(market.key!=='batter_home_runs')continue;for(const outcome of market.outcomes||[]){if(String(outcome.name||'').toLowerCase()!=='over'||!outcome.description||!Number.isFinite(Number(outcome.price)))continue;const line=Number.isFinite(Number(outcome.point))?Number(outcome.point):.5,key=`${outcome.description}|${line}`,group=groups.get(key)||{player:outcome.description,line,offers:[]};group.offers.push({price:Number(outcome.price),book:bookmaker.title||titleCase(bookmaker.key)});groups.set(key,group)}}}for(const group of groups.values()){const best=[...group.offers].sort((a,b)=>b.price-a.price)[0],average=group.offers.reduce((sum,offer)=>sum+americanProbability(offer.price),0)/group.offers.length,edge=Math.max(.2,(average-americanProbability(best.price))*100),startsAt=new Date(event.commence_time),live=startsAt.getTime()<=Date.now();out.push({sport:event.sport_label||'MLB',player:group.player,team:`${event.away_team||'Away'} · @ ${event.home_team||'Home'}`,market:'Home Runs',line:group.line,open:group.line,side:'Over',over:best.price,under:null,edge:+Math.min(edge,20).toFixed(1),conf:Math.round(Math.min(82,52+edge*3)),time:formatGameTime(startsAt,live),startsAt:Number.isNaN(startsAt.getTime())?null:startsAt.toISOString(),note:`Best home run price at ${best.book}`,trend:[group.line,group.line,group.line,group.line],eventID:event.eventID||event.id,live})}}return out}
function normalizeBinaryOddsApi(events){const supported=new Set(['player_anytime_td','player_1st_td','player_last_td','player_first_basket','player_first_team_basket','player_double_double','player_triple_double','batter_first_home_run','pitcher_record_a_win','player_goal_scorer_anytime','player_goal_scorer_first','player_goal_scorer_last']),out=[];for(const event of events){const groups=new Map();for(const bookmaker of event.bookmakers||[]){for(const market of bookmaker.markets||[]){if(!supported.has(market.key))continue;for(const outcome of market.outcomes||[]){const name=String(outcome.name||'').trim(),raw=name.toLowerCase(),description=String(outcome.description||'').trim(),price=Number(outcome.price);if(!Number.isFinite(price))continue;const explicit=['yes','no'].includes(raw),player=description||(explicit?'':name);if(!player||/^(no (touchdown|goal|home run)( scorer)?|no scorer|none)$/i.test(player)||/[\s/]D\/ST$/i.test(player))continue;const side=raw==='no'?'no':'yes',key=`${player}|${market.key}`,group=groups.get(key)||{player,marketKey:market.key,yes:[],no:[]};group[side].push({price,book:bookmaker.title||titleCase(bookmaker.key)});groups.set(key,group)}}}for(const group of groups.values()){if(!group.yes.length)continue;const bestYes=[...group.yes].sort((a,b)=>b.price-a.price)[0],bestNo=group.no.length?[...group.no].sort((a,b)=>b.price-a.price)[0]:null,yesAverage=group.yes.reduce((sum,offer)=>sum+americanProbability(offer.price),0)/group.yes.length,noAverage=group.no.length?group.no.reduce((sum,offer)=>sum+americanProbability(offer.price),0)/group.no.length:0,total=yesAverage+noAverage,fairYes=total?yesAverage/total:yesAverage,fairNo=total?noAverage/total:noAverage,yesEdge=(fairYes-americanProbability(bestYes.price))*100,noEdge=bestNo?(fairNo-americanProbability(bestNo.price))*100:-1,side=noEdge>yesEdge?'Under':'Over',edge=Math.max(.2,yesEdge,noEdge),startsAt=new Date(event.commence_time),live=startsAt.getTime()<=Date.now(),scorer=/(_td|basket|home_run|goal_scorer)/.test(group.marketKey);out.push({sport:event.sport_label||titleCase(event.sport_key),player:group.player,team:`${event.away_team||'Away'} · @ ${event.home_team||'Home'}`,market:marketLabels[group.marketKey]||titleCase(group.marketKey),line:.5,open:.5,side,over:bestYes.price,under:bestNo?.price??null,overLabel:scorer?'TO SCORE':'YES',underLabel:'NO',binary:true,edge:+Math.min(edge,20).toFixed(1),conf:Math.round(Math.min(82,52+edge*3)),time:formatGameTime(startsAt,live),startsAt:Number.isNaN(startsAt.getTime())?null:startsAt.toISOString(),note:`Best price at ${(side==='Over'?bestYes:bestNo)?.book||bestYes.book}`,trend:[.5,.5,.5,.5],eventID:event.eventID||event.id,live})}}return out}
normalizeLiveProps=function(payload){const events=Array.isArray(payload?.data)?payload.data:[];if(!events.some(event=>Array.isArray(event?.bookmakers)))return normalizeLivePropsBase(payload);const standard=normalizeOddsApi(events),keys=new Set(standard.map(p=>`${p.eventID}|${p.player}|${p.market}|${p.line}`)),extras=[...normalizeOneSidedHomeRuns(events),...normalizeBinaryOddsApi(events)].filter(p=>!keys.has(`${p.eventID}|${p.player}|${p.market}|${p.line}`)),combined=[...standard,...extras].map(p=>p.binary&&p.under==null&&p.edge>8?{...p,edge:8,conf:76}:p);return combined.sort((a,b)=>b.edge-a.edge)};
const normalizeAllBooks=normalizeLiveProps;
const bookCoverageIndexes=new WeakMap();
function propBookCoverage(payload,prop){
  let index=bookCoverageIndexes.get(payload);
  if(!index){
    index=new Map();
    for(const event of payload.data||[]){
      const coverage=new Map();
      if(Array.isArray(event.bookmakers))for(const bookmaker of event.bookmakers)for(const market of bookmaker.markets||[])for(const outcome of market.outcomes||[]){
        const player=String(outcome.description||outcome.name||'').trim(),line=Number.isFinite(Number(outcome.point))?Number(outcome.point):.5,key=`${player}|${line}`,books=coverage.get(key)||new Set();
        books.add(bookmaker.key||bookmaker.title);coverage.set(key,books);
      }
      index.set(event.eventID||event.id,{event,coverage});
    }
    bookCoverageIndexes.set(payload,index);
  }
  const entry=index.get(prop.eventID);if(!entry)return 0;
  if(Array.isArray(entry.event.bookmakers))return entry.coverage.get(`${prop.player}|${prop.line}`)?.size||0;
  const books=new Set();for(const odd of Object.values(entry.event.odds||{})){if(playerNameFromOdd(odd,prop.market)!==prop.player)continue;for(const [book,offer] of Object.entries(odd.byBookmaker||{})){if(offer.available&&Number.isFinite(+offer.odds))books.add(book)}}return books.size;
}
// Ratings always use every book for the market's fair price (the 3-book bar),
// then a viewer who picked their sportsbooks sees each prop priced and rated at
// the best of their own books. A one-book viewer still gets a real verdict.
function myBookOffers(events){
  const index=new Map();
  for(const event of events){if(!Array.isArray(event?.bookmakers))continue;for(const bookmaker of event.bookmakers){const title=bookmaker.title||titleCase(bookmaker.key||'');if(!bookAllowed(title)&&!bookAllowed(bookmaker.key||''))continue;
    for(const market of bookmaker.markets||[]){const label=marketLabels[market.key]||titleCase(market.key||'');for(const outcome of market.outcomes||[]){const name=String(outcome.name||'').trim(),raw=name.toLowerCase(),price=Number(outcome.price);if(!Number.isFinite(price))continue;
      const side=['over','yes'].includes(raw)?'over':['under','no'].includes(raw)?'under':outcome.description?null:'over',player=String(outcome.description||name).trim(),line=Number.isFinite(Number(outcome.point))?Number(outcome.point):.5;if(!side||!player)continue;
      const key=`${event.eventID||event.id}|${player}|${label}|${line}|${side}`,best=index.get(key);if(!best||price>best.price)index.set(key,{price,book:title})}}}}
  return index;
}
function priceAtMyBooks(prop,index){
  const at=side=>index.get(`${prop.eventID}|${prop.player}|${prop.market}|${prop.line}|${side}`),over=at('over'),under=at('under');
  if(!over&&!under)return null;
  if(!Number.isFinite(Number(prop.rawEdge))||prop.binary){const chosen=prop.side==='Over'?over:under;if(!chosen)return null;return {...prop,over:over?.price??prop.over,under:under?.price??prop.under,note:`Best price at ${chosen.book}`,myBooks:true}}
  const fairChosen=americanProbability(recommendedOdds(prop))+Number(prop.rawEdge)/100,fair=side=>side===prop.side?fairChosen:1-fairChosen;
  const options=[['Over',over],['Under',under]].filter(([,offer])=>offer).map(([side,offer])=>({side,offer,edge:(fair(side)-americanProbability(offer.price))*100})).sort((a,b)=>b.edge-a.edge),pick=options[0];
  return {...prop,side:pick.side,over:over?.price??prop.over,under:under?.price??prop.under,rawEdge:+pick.edge.toFixed(2),edge:+Math.max(.2,pick.edge).toFixed(1),conf:Math.round(Math.min(88,52+Math.max(.2,pick.edge)*3)),note:`Best at ${pick.offer.book} vs no-vig market consensus`,myBooks:true};
}
// Line value, rated on the shared fair-price curve (BTGLine, 3+ books):
// - a line only one or two books hang (205.5 where most have 215.5) is rated
//   on the curve instead of against its own price;
// - every prop notes a better line at another book when it beats the prop's
//   own value (Over 205.5 at Caesars on the 215.5 row).
// At the viewer's own books only, when they picked some.
function bestLines(events){
  const index=new Map();if(!window.BTGLine)return index;
  for(const event of events){if(!Array.isArray(event?.bookmakers))continue;for(const g of BTGLine.rate(event))index.set(`${event.eventID||event.id}|${g.player}|${marketLabels[g.marketKey]||''}`,g)}
  return index;
}
function withBestLine(prop,index){
  const g=index.get(`${prop.eventID}|${prop.player}|${prop.market}`);if(!g||prop.binary)return prop;
  const mine=o=>!o.alt&&(bookAllowed(o.book)||bookAllowed(o.key)),out={...prop};
  if(prop.line!==g.main&&(Number(prop.pairedBooks)||0)<3){
    const here=g.offers.filter(o=>mine(o)&&o.line===prop.line).sort((a,b)=>b.edge-a.edge)[0];
    if(here)Object.assign(out,{side:here.side==='over'?'Over':'Under',rawEdge:+here.edge.toFixed(2),edge:+Math.max(.2,here.edge).toFixed(1),conf:Math.round(Math.min(88,52+Math.max(.2,here.edge)*3)),pairedBooks:g.books,note:`Best at ${here.book} vs the fair price across lines`,curve:true});
  }
  const floor=Math.max(1.5,(Number(out.rawEdge)||0)+1);
  const best=g.offers.filter(o=>mine(o)&&o.line!==prop.line&&BTGLine.lineGain(o.side,o.line,prop.line)>0&&o.edge>=floor).sort((a,b)=>b.edge-a.edge)[0];
  if(best)out.bestLine={side:best.side==='over'?'Over':'Under',line:best.line,odds:best.odds,book:best.book,edge:+best.edge.toFixed(1),gain:+BTGLine.lineGain(best.side,best.line,prop.line).toFixed(1),unit:g.kind==='normal'?' yds':''};
  return out;
}
normalizeLiveProps=function(payload){const events=Array.isArray(payload?.data)?payload.data:[],all=normalizeAllBooks(payload),index=myBookOffers(events),priced=index?all.map(prop=>priceAtMyBooks(prop,index)).filter(Boolean):all;const lines=bestLines(events);return priced.map(prop=>withBestLine(prop,lines)).map(prop=>{const price=recommendedOdds(prop),fairChance=Math.min(.99,americanProbability(price)+prop.edge/100),bookMatch=String(prop.note||'').match(/(?:Best (?:at|price at)|at) ([^,]+?)(?: vs| price|$)/i);return{...prop,bookCount:propBookCoverage(payload,prop),oneSided:Boolean(prop.binary||prop.under===null||prop.under===undefined),fairChance:+(fairChance*100).toFixed(1),bestBook:bookMatch?.[1]||'Best available'}})};
function setFeedStatus(mode,message){feedMode=mode;const button=$('#feedBtn');button.classList.toggle('live',mode==='live');button.classList.toggle('error',mode==='error');button.querySelector('span').textContent=message}
function loadLiveProps(force=false){if(livePropsPromise)return livePropsPromise;livePropsPromise=refreshLiveProps(force).finally(()=>{livePropsPromise=null});return livePropsPromise}
async function refreshLiveProps(force=false){
  setFeedStatus('loading','Loading board…');
  $('#feedMessage').textContent='Loading current player props…';
  const cacheKey='bet-this-guy-live-cache-v15-player-only';
  const cached=(()=>{try{const item=JSON.parse(localStorage.getItem(cacheKey)||'null');return Array.isArray(item?.props)&&item.props.length?item:null}catch{return null}})();
  if(!force&&cached){const live=cached.props.map(refreshCachedTime);baseLiveProps=live;feedCoverage=cached.coverage||null;feedUpdatedAt=new Date(cached.at);rebuildPropBoard();setFeedStatus('live',`${live.length} cached lines`);$('#feedDescription').textContent='Showing saved lines now while the latest prices update.';$('#feedMessage').textContent='Refreshing every posted NFL game in the background…';refreshFilterCatalog();filtersChanged();if(Date.now()-cached.at<600000&&window.BTGMovement?.hasCurrent())return}
  try{
    let live;
    {
      const response=await fetch(`/api/props${force?`?refresh=${Date.now()}${leagueParam('&')}`:leagueParam()}`,{cache:force?'reload':'default'}),payload=await response.json();
      if(!response.ok||payload.success===false)throw new Error(payload.error||'Live lines could not be loaded.');
      feedCoverage=payload.coverage||null;live=normalizeLiveProps(payload);if(cached?.props?.length){const previous=new Map(cached.props.map(prop=>[`${prop.eventID}|${prop.player}|${prop.market}`,prop.line]));live=live.map(prop=>{const open=previous.get(`${prop.eventID}|${prop.player}|${prop.market}`);return Number.isFinite(open)?{...prop,open,trend:[open,open,prop.line,prop.line]}:prop})}
      if(!live.length)throw new Error('No supported player props are posted for the current slate yet.');
      feedUpdatedAt=new Date();
      try{localStorage.setItem(cacheKey,JSON.stringify({at:feedUpdatedAt.getTime(),props:live,coverage:feedCoverage}))}catch{}
    }
    baseLiveProps=live;rebuildPropBoard();setFeedStatus('live',`${live.length} live props`);$('#feedDescription').textContent='Showing current props from every NFL game with sportsbook markets posted.';const coverageText=feedCoverage?`${feedCoverage.loadedGames} of ${feedCoverage.scheduledGames} game boards checked`:'Every available game board checked';$('#feedMessage').textContent=`${coverageText} · updated ${feedUpdatedAt.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}.`;refreshFilterCatalog();filtersChanged();
  }catch(error){
    if(cached){const live=cached.props.map(refreshCachedTime);baseLiveProps=live;feedUpdatedAt=new Date(cached.at);rebuildPropBoard();setFeedStatus('live',`${live.length} cached lines`);$('#feedDescription').textContent='The latest saved real lines are shown while the provider reconnects.';$('#feedMessage').textContent=`Last updated ${feedUpdatedAt.toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}.`;refreshFilterCatalog();filtersChanged();return}
    baseLiveProps=[];rebuildPropBoard();setFeedStatus('error','Lines delayed');$('#feedDescription').textContent='The live feed could not be loaded right now. No sample picks are being mixed into the real board.';$('#feedMessage').textContent=error.message;refreshFilterCatalog();filtersChanged();
  }
}
const scheduleTeams=game=>[game.teams?.away?.names?.short||game.teams?.away?.names?.medium,game.teams?.home?.names?.short||game.teams?.home?.names?.medium].filter(Boolean);
const scheduleGameName=game=>`${scheduleTeams(game)[0]||'Away'} @ ${scheduleTeams(game)[1]||'Home'}`;
function notifyNewFire(){const current=[...firePropKeys],saved=JSON.parse(localStorage.getItem('btg-fire-keys')||'[]'),newKeys=current.filter(key=>!saved.includes(key));localStorage.setItem('btg-fire-keys',JSON.stringify(current));if(preferences.browserAlerts&&saved.length&&newKeys.length&&'Notification'in window&&Notification.permission==='granted'){const prop=props.find(item=>newKeys.includes(propIdentity(item)));new Notification('Top edge on the board',{body:(prop?`${prop.player} · ${prop.side} ${prop.line} ${prop.market}`:`${newKeys.length} new top edges on the board`)+'\nNot an official pick.'})}}
function rebuildPropBoard(){const combined=[...baseLiveProps.filter(p=>!futurePropBoards.has(p.eventID)),...futurePropBoards.values()].flat().filter(p=>p.sport===LEAGUE&&!p.teamMarket),seen=new Set();props=combined.filter(p=>{const key=`${p.eventID||'demo'}|${p.player}|${p.market}|${p.line}`;if(seen.has(key))return false;seen.add(key);return true}).map((p,index)=>({...p,id:index+1}));mixerCandidateCache.clear();calibrateFirePool();notifyNewFire()}
function loadFutureSchedule(force=false){if(schedulePromise)return schedulePromise;schedulePromise=refreshFutureSchedule(force).finally(()=>{schedulePromise=null});return schedulePromise}
async function refreshFutureSchedule(force=false){try{const cacheKey=`bet-this-guy-${LEAGUE==='NBA'?'nba':'nfl'}-schedule-v4`,cached=JSON.parse(localStorage.getItem(cacheKey)||'null');if(!force&&cached?.at&&Date.now()-cached.at<21600000&&Array.isArray(cached.games)){scheduleGames=cached.games}else{const response=await fetch(`/api/schedule${force?`?refresh=${Date.now()}${leagueParam('&')}`:leagueParam()}`,{cache:force?'reload':'default'}),payload=await response.json();if(!response.ok||payload.success===false)throw new Error(payload.error||'Future schedules could not be loaded.');scheduleGames=Array.isArray(payload.data)?payload.data:[];localStorage.setItem(cacheKey,JSON.stringify({at:Date.now(),games:scheduleGames}))}scheduleGames=scheduleGames.filter(game=>game.leagueID===LEAGUE&&(!game.status?.startsAt||new Date(game.status.startsAt).getTime()>Date.now()-14400000));refreshFilterCatalog();render()}catch(error){$('#feedMessage').textContent=`Live props loaded. ${error.message}`}}
async function loadSelectedFutureGame(){if(state.game==='All'&&state.team==='All')return;const candidates=scheduleGames.filter(game=>(state.sport==='All'||game.leagueID===state.sport)&&(state.day==='All'||scheduleDay(game)===state.day)&&(state.game==='All'||scheduleGameName(game)===state.game)&&(state.team==='All'||scheduleTeams(game).includes(state.team))).sort((a,b)=>new Date(a.status?.startsAt)-new Date(b.status?.startsAt)),game=candidates[0];if(game)await loadBoardGame(game)}
function matchesCoreFilters(p){return(state.sport==='All'||p.sport===state.sport)&&(state.game==='All'||gameName(p)===state.game)&&(state.team==='All'||teamParts(p).includes(state.team))&&(state.day==='All'||propDay(p)===state.day)&&(state.timeSlot==='All'||timeSlot(p)===state.timeSlot)&&(state.market==='All'||p.market===state.market)&&(state.side==='All'||p.side===state.side)&&(state.move==='All'||movementName(p)===state.move)&&p.edge>=state.minEdge&&p.conf>=state.minConf&&(state.oddsType==='All'||oddsType(p)===state.oddsType)&&(!state.high||getTier(p.edge,p).key==='inferno')&&(!state.heat||getTier(p.edge,p).key===state.heat)}
function parlayFilterKey(){return JSON.stringify([state.sport,state.game,state.team,state.day,state.timeSlot,state.market,state.side,state.move,state.minEdge,state.minConf,state.oddsType,state.high,state.heat,preferences.risk,preferences.minBookCoverage,preferences.books])}
function parlayMatchesFilters(parlay){return Boolean(parlay?.legs?.length)&&parlay.legs.every(p=>matchesCoreFilters(p)&&Number.isFinite(recommendedOdds(p))&&recommendedOdds(p)!==0)}
function parlayFilterSummary(){return `${state.game==='All'?'All games':compactGameName(state.game)} · ${state.market==='All'?'All prop types':state.market}`}
function recommendationEligible(p){return(p.bookCount||0)>=preferences.minBookCoverage&&(!preferences.hideLongshots||!p.oneSided)}
const popularMarketPriority=market=>/^(Passing|Rushing|Receiving|Receptions|Rush |Pass |Sacks|Tackles|Interceptions|Kicking|Field Goals|Extra Points)/.test(market)?0:market==='Anytime Touchdown'?1:/First|Last/.test(market)?3:/Multiple Touchdowns/.test(market)?4:2;
const featuredLongshotMarket=market=>/^(First Touchdown|Last Touchdown|Multiple Touchdowns)$/i.test(market);
const featuredScore=p=>p.edge*10+Math.min(8,p.bookCount||0)*.6-popularMarketPriority(p.market)*2-(p.market==='Anytime Touchdown'?3:0);
function bestOfBest(selectedGame='All'){const ranked=[...props].filter(p=>p.sport===LEAGUE&&(selectedGame==='All'||gameName(p)===selectedGame)&&!p.oneSided&&recommendationEligible(p)&&!featuredLongshotMarket(p.market)&&!/^No (Scorer|Touchdown)/i.test(p.player)&&!/[\s/]D\/ST$/i.test(p.player)).sort((a,b)=>featuredScore(b)-featuredScore(a)||b.edge-a.edge||b.conf-a.conf),qualified=ranked.filter(p=>['inferno','hot','warm'].includes(getTier(p.edge,p).key)),marketCounts=new Map(),gameCounts=new Map(),players=new Set(),picked=[];const add=(prop,{gameCap=3,marketCap=2}={})=>{const game=prop.eventID||gameName(prop),marketCount=marketCounts.get(prop.market)||0;if(players.has(prop.player)||marketCount>=marketCap||prop.market==='Anytime Touchdown'&&marketCount>=3||selectedGame==='All'&&(gameCounts.get(game)||0)>=gameCap)return;players.add(prop.player);marketCounts.set(prop.market,marketCount+1);gameCounts.set(game,(gameCounts.get(game)||0)+1);picked.push(prop)};for(const prop of qualified){add(prop);if(picked.length===10)break}if(picked.length<10)for(const prop of ranked){add(prop);if(picked.length===10)break}if(picked.length<10)for(const prop of ranked){if(prop.market!=='Anytime Touchdown')add(prop,{gameCap:Infinity,marketCap:3});if(picked.length===10)break}if(picked.length<10)for(const prop of ranked){if(prop.market!=='Anytime Touchdown')add(prop,{gameCap:Infinity,marketCap:Infinity});if(picked.length===10)break}return picked}
function marketCounts(list){const counts=new Map();list.forEach(p=>counts.set(p.market,(counts.get(p.market)||0)+1));return counts}
// One card per player and market on the board: the best-rated line wins
// (ties go to the line more books price). Other lines and every book's price
// are in that card's sheet. Without this, a player shows twice when books
// hang different lines (Over 24.5 at one book, Under 23.5 at another).
function onePerPlayerMarket(list){const seen=new Set();return list.filter(p=>{const key=`${p.eventID||gameName(p)}|${p.player}|${p.market}`;if(seen.has(key))return false;seen.add(key);return true})}
function visibleProps(){let list;const popularView=state.view==='board'&&state.boardMarket==='All';if(popularView)list=bestOfBest(state.boardGame);else{list=props.filter(p=>p.sport===LEAGUE&&(state.boardMarket==='All'||p.market===state.boardMarket)&&(state.boardGame==='All'||gameName(p)===state.boardGame)).sort((a,b)=>b.edge-a.edge||(b.bookCount||0)-(a.bookCount||0)||b.conf-a.conf);if(state.view==='board')list=onePerPlayerMarket(list)}if(state.view==='saved')list=list.filter(p=>state.saved.has(savedPropKey(p)));if(state.view==='movement'){const moved=p=>Math.abs(p.lineMove||0)>=.5||Math.abs(p.priceMove||0)>=10||Math.abs((p.line||0)-(p.open||0))>=1;list=list.filter(moved).sort((a,b)=>(Math.abs(b.lineMove||0)+Math.abs(b.priceMove||0)/100)-(Math.abs(a.lineMove||0)+Math.abs(a.priceMove||0)/100))}return list}
function syncParlayLimitUI(){$('#maxLegLabel').textContent=`${preferences.maxParlayLegs} legs`;$('#slipNotice').textContent=`Tap any price to add it. Up to ${preferences.maxParlayLegs} picks in a parlay.`}
function renderBoardHealth(){syncParlayLimitUI()}
function render(){if(innerWidth<=720&&document.body.dataset.mobilePage!=='props'){syncFilterUI();if(document.body.dataset.mobilePage==='parlays')renderParlays();if(document.body.dataset.mobilePage==='slip'||state.slip.length)renderSlip();return}const list=visibleProps(),popularView=state.view==='board'&&state.boardMarket==='All',gameSelected=state.boardGame!=='All',updated=feedUpdatedAt?feedUpdatedAt.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}):'just now';document.body.dataset.boardView=state.view;document.body.dataset.boardEmpty=String(!list.length);$('#viewTitle').textContent=state.view==='movement'?'Biggest movers right now':state.view==='saved'?'Your saved props':popularView?'Top props this week':state.boardMarket;$('#resultCount').textContent=state.view==='board'?(popularView?`${list.length?`${list.length} featured prop${list.length===1?'':'s'}`:'No props posted yet'}${gameSelected?` for ${compactGameName(state.boardGame)}`:''} · Updated ${updated}`:`${list.length} ${state.boardMarket} props · strongest edges first`):`${list.length} props shown`;$('#propList').innerHTML=list.map((prop,index)=>card(prop,index,popularView)).join('');const empty=$('#emptyState');empty.hidden=!!list.length;document.body.classList.toggle('board-empty',!list.length&&(feedMode==='error'||feedMode==='loading'));empty.classList.toggle('is-loading',feedMode==='loading');empty.innerHTML=feedMode==='loading'?'<span class="sr-only">Loading props</span>'+'<div class="sk-row" aria-hidden="true"><i class="sk-av"></i><span><i class="sk-l" style="width:46%"></i><i class="sk-l" style="width:62%"></i><i class="sk-l" style="width:34%"></i></span><i class="sk-chip"></i></div>'.repeat(3):feedMode==='error'?'<strong>Lines are refreshing</strong><span>Props show here as soon as the sportsbooks post new prices.</span>':state.view==='saved'?'<strong>Your watchlist is empty.</strong><span>Tap the star on any prop to keep it here for quick access.</span>':state.view==='movement'?'<strong>No meaningful line movement yet.</strong><span>We’ll surface the biggest price or line changes here as the market moves.</span>':popularView?'<strong>No current props are available here yet.</strong><span>Try another game or check back as sportsbooks post markets.</span>':'<strong>No NFL props are posted here yet.</strong><span>Try another prop type or game.</span>';renderBoardHealth();syncFilterUI();bindCards();if((document.body.dataset.mobilePage==='parlays'||innerWidth>720)&&initializedPages.has('parlays'))renderParlays();if(initializedPages.has('slip')||state.slip.length)renderSlip();}
const renderBoardBase=render;
render=function(){const movementPage=innerWidth<=720&&document.body.dataset.mobilePage==='movement';if(movementPage){document.body.dataset.mobilePage='props';renderBoardBase();document.body.dataset.mobilePage='movement';const empty=$('#emptyState');if(empty&&!empty.hidden){const baseline=props.some(p=>Array.isArray(p.lineHistory)&&p.lineHistory.length);empty.innerHTML=baseline?'<strong>No meaningful movement yet.</strong><span>The market has a baseline, but no line or price has moved enough to surface.</span>':'<strong>Building the first movement baseline.</strong><span>Prices are loading now. Refresh again after the next odds snapshot to measure movement.</span>'}return}renderBoardBase()};
function card(p,rank=-1,featured=false){const delta=p.line-p.open,alerting=preferences.lineAlerts&&state.saved.has(savedPropKey(p))&&Math.abs(delta)>=.5,recommended=p.side==='Over'?p.over:p.under,initials=p.player.split(' ').map(x=>x[0]).join(''),selection=p.binary?(p.side==='Over'?(p.overLabel||'Yes'):(p.underLabel||'No')):`${p.side} ${p.line}`,top=featured&&rank<3;return `<article class="prop-card mockup-card ${alerting?'line-alert':''} ${top?'top-play':''}" data-id="${p.id}">${top?`<span class="top-play-badge">#${rank+1} ${rank===0?'TOP PLAY':'BEST BET'}</span>`:''}${alerting?'<span class="line-alert-label">LINE MOVED</span>':''}<button class="bookmark ${state.saved.has(savedPropKey(p))?'saved':''}" aria-label="Save ${p.player}">${icon('star')}</button><header class="player prop-player" role="button" tabindex="0" aria-label="View ${p.player} statistics and recent games"><div class="avatar player-photo"><span>${initials}</span><img loading="lazy" decoding="async" src="/api/player-photo?name=${encodeURIComponent(p.player)}${p.sport==="NBA"?"&sport=NBA":""}" alt="${p.player}" onerror="this.hidden=true" /></div><div><strong>${p.player}</strong><span>${compactGameName(p.team.replace(' · vs ',' vs ').replace(' · @ ',' @ '))}</span><small data-game-time="${htmlEscape(gameName(p))}" data-kickoff="${htmlEscape(p.startsAt||'')}" data-default-time="${htmlEscape(p.time)}">${htmlEscape(p.time)}</small></div></header><section class="mockup-pick"><div><span>${p.market.toUpperCase()}</span><strong>${selection}</strong></div><b>${formatOdds(recommended)}</b></section><div class="mockup-proof"><div class="hit-card" data-hit-profile="${p.id}"><strong>Last 10</strong><span>Loading as this card comes into view…</span><i class="hit-loading"></i><div class="mini-games"></div></div></div><div class="bet-actions"><button class="pick-btn recommended add-recommended" data-side="${p.side}"><b>＋</b> Add to Parlay</button></div></article>`}
function bindCards(){$$('.prop-card').forEach(el=>{const id=+el.dataset.id,p=props.find(x=>x.id===id);el.querySelector('.bookmark').onclick=e=>{e.stopPropagation();state.saved.has(savedPropKey(p))?state.saved.delete(savedPropKey(p)):state.saved.add(savedPropKey(p));localStorage.setItem('propedge-saved',JSON.stringify([...state.saved]));window.BTGAuth?.syncSavedProps([...state.saved],props).catch(()=>{});render()};el.querySelectorAll('.pick-btn').forEach(btn=>{const key=slipSelectionKey(p,btn.dataset.side);if(state.slip.some(x=>x.key===key))btn.classList.add('selected');btn.onclick=e=>{e.stopPropagation();toggleLeg(p,btn.dataset.side)}});el.querySelectorAll('[data-book-link]').forEach(link=>link.onclick=e=>{e.stopPropagation();navigator.clipboard?.writeText(betHandoffText(p)).catch(()=>{});link.textContent=`Opening ${p.bestBook||'sportsbook'}…`});const player=el.querySelector('.player');player.onclick=()=>openPlayerProfile(p);player.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openPlayerProfile(p)}};const market=el.querySelector('.market');if(market)market.onclick=()=>openDetail(p)})}
const bindCardsBase=bindCards;
let hitHydrationPromise=Promise.resolve();
bindCards=function(){bindCardsBase();$$('.prop-card').forEach(card=>{const prop=props.find(item=>item.id===+card.dataset.id);if(prop?.binary)card.classList.add('binary-prop');card.querySelectorAll('.pick-btn').forEach(button=>{const over=button.dataset.side==='Over',odds=over?prop?.over:prop?.under;if(odds===null||odds===undefined)button.disabled=true})});observeHitProfiles()};
// pm: the prediction app and price for the leg; null for a sportsbook leg.
// Left out, a price tapped in prediction view keeps the app price it shows.
// Every add says so at the bottom (addBetToSlip/addParlayToSlip say it once).
function toggleLeg(p,side,pm){if(pm===undefined)pm=window.BTGPmBoard?.active?.()?window.BTGPmBoard.hit?.({...p,side})||null:null;const key=slipSelectionKey(p,side),idx=state.slip.findIndex(x=>slipSelectionKey(x.p,x.side)===key);let added=false;if(idx>=0)state.slip.splice(idx,1);else{state.slip=state.slip.filter(x=>savedPropKey(x.p)!==savedPropKey(p));if(state.slip.length<preferences.maxParlayLegs){state.slip.push(pm&&Number(pm.odds)?{key,p,side,odds:Number(pm.odds),pm:{exchange:pm.exchange,odds:Number(pm.odds)}}:{key,p,side,odds:side==='Over'?p.over:p.under});added=true}else if(!toggleLeg.quiet)try{slipToast(`Your slip is full (${preferences.maxParlayLegs} bets). Remove one first.`)}catch{}}render();if(added&&!toggleLeg.quiet)try{slipToast(`${icon('check')} Added to your slip · <button type="button" data-open-slip>Open slip</button>`)}catch{}}
const marketFamily=market=>{const value=market.toLowerCase();if(value.includes('touchdown')||value.includes('scorer'))return'touchdowns';if(value.includes('passing yards')||value.includes('pass completion')||value.includes('pass attempt')||value.includes('interception thrown'))return'passing';if(value.includes('rushing')||value.includes('rush attempt'))return'rushing';if(value.includes('receiving yards')||value.includes('reception'))return'receiving';if(value.includes('field goal')||value.includes('kicking')||value.includes('pat'))return'kicking';if(value.includes('sack')||value.includes('tackle')||value.includes('defensive interception'))return'defense';return'combination'};
function makeParlay(sectionIndex){const cfg=parlaySections[sectionIndex],all=balancedCandidatePool(300),pool=all.filter(p=>p.edge>=1),valid=[],near=[],maxPerGame=sectionIndex===0?2:(preferences.avoidSameGame?1:({conservative:1,balanced:2,aggressive:3}[preferences.risk]||2));if(pool.length<cfg.minLegs)return null;for(let attempt=0;attempt<900&&valid.length<80;attempt++){const sectionMax=Math.min(cfg.maxLegs,15),count=Math.min(pool.length,cfg.minLegs+Math.floor(Math.random()*(Math.max(cfg.minLegs,sectionMax)-cfg.minLegs+1))),usedPlayers=new Set(),gameCounts=new Map(),familyCounts=new Map(),legs=[],shuffled=[...pool].sort(()=>Math.random()-.5),familyLimit=count<=5?1:Math.ceil(count/5),touchdownLimit=Math.max(1,Math.floor(count*.25));for(const prop of shuffled){const playerKey=`${prop.sport}|${prop.player}`,gameKey=prop.eventID||gameName(prop),family=marketFamily(prop.market);if(usedPlayers.has(playerKey)||(gameCounts.get(gameKey)||0)>=maxPerGame||(familyCounts.get(family)||0)>=familyLimit||(family==='touchdowns'&&(familyCounts.get(family)||0)>=touchdownLimit))continue;usedPlayers.add(playerKey);gameCounts.set(gameKey,(gameCounts.get(gameKey)||0)+1);familyCounts.set(family,(familyCounts.get(family)||0)+1);legs.push(prop);if(legs.length===count)break}if(legs.length<count){for(const prop of shuffled){const playerKey=`${prop.sport}|${prop.player}`,gameKey=prop.eventID||gameName(prop),family=marketFamily(prop.market);if(usedPlayers.has(playerKey)||(gameCounts.get(gameKey)||0)>=maxPerGame||(family==='touchdowns'&&(familyCounts.get(family)||0)>=touchdownLimit))continue;usedPlayers.add(playerKey);gameCounts.set(gameKey,(gameCounts.get(gameKey)||0)+1);familyCounts.set(family,(familyCounts.get(family)||0)+1);legs.push(prop);if(legs.length===count)break}}if(legs.length<count)continue;const signature=legs.map(p=>p.id).sort((a,b)=>a-b).join('-');if(parlaySignatures[sectionIndex].has(signature))continue;const dec=legs.reduce((total,p)=>total*americanToDecimal(recommendedOdds(p)),1),american=decimalToAmerican(dec),candidate={signature,legs,dec,american};if(american>=cfg.minOdds&&american<=cfg.maxOdds)valid.push(candidate);}const choices=valid.length?valid:near.sort((a,b)=>Math.abs(a.american-7000)-Math.abs(b.american-7000));if(!choices.length)return null;const choice=valid.length?choices[Math.floor(Math.random()*choices.length)]:choices[0];parlaySignatures[sectionIndex].add(choice.signature);return{id:++parlaySerial,sectionIndex,legs:choice.legs,dec:choice.dec,american:choice.american,payout:choice.dec*wagerStake()}}
function makeCreativeParlay(sectionIndex,excluded=new Set()){const cfg=parlaySections[sectionIndex],all=balancedCandidatePool(300).filter(p=>p.edge>=1),fresh=all.filter(p=>!excluded.has(propIdentity(p))),pool=new Set(fresh.map(p=>p.player)).size>=cfg.minLegs?fresh:all,valid=[],near=[];if(new Set(pool.map(p=>p.player)).size<cfg.minLegs)return null;for(let attempt=0;attempt<1000&&valid.length<80;attempt++){const maxLegs=Math.min(cfg.maxLegs,15,new Set(pool.map(p=>p.player)).size),count=Math.min(pool.length,cfg.minLegs+Math.floor(Math.random()*(Math.max(cfg.minLegs,maxLegs)-cfg.minLegs+1))),legs=[],players=new Set(),familyCounts=new Map(),touchdownLimit=attempt<700?Math.max(1,Math.floor(count*.25)):count,shuffled=[...pool].sort(()=>Math.random()-.5);while(legs.length<count){const options=shuffled.filter(p=>!players.has(p.player)&&(marketFamily(p.market)!=='touchdowns'||(familyCounts.get('touchdowns')||0)<touchdownLimit));if(!options.length)break;options.sort((a,b)=>(familyCounts.get(marketFamily(a.market))||0)-(familyCounts.get(marketFamily(b.market))||0)+(Math.random()-.5));const prop=options[0],family=marketFamily(prop.market);legs.push(prop);players.add(prop.player);familyCounts.set(family,(familyCounts.get(family)||0)+1);shuffled.splice(shuffled.indexOf(prop),1)}if(legs.length<count)continue;const signature=legs.map(p=>p.id).sort((a,b)=>a-b).join('-');if(parlaySignatures[sectionIndex].has(signature))continue;const dec=legs.reduce((total,p)=>total*americanToDecimal(recommendedOdds(p)),1),american=decimalToAmerican(dec),candidate={signature,legs,dec,american};if(american>=cfg.minOdds&&american<=cfg.maxOdds)valid.push(candidate);}const choices=valid.length?valid:near.sort((a,b)=>Math.abs(a.american-7000)-Math.abs(b.american-7000));if(!choices.length)return null;const choice=valid.length?choices[Math.floor(Math.random()*choices.length)]:choices[0];parlaySignatures[sectionIndex].add(choice.signature);return{id:++parlaySerial,sectionIndex,legs:choice.legs,dec:choice.dec,american:choice.american,payout:choice.dec*wagerStake()}}
const parlayGcd=(a,b)=>{while(b){const next=a%b;a=b;b=next}return a};
function fastParlayLegs(pool,count,seed,touchdownCap){
  const total=pool.length,legs=[],players=new Set(),families=new Map(),exclusiveScorers=new Set();
  if(!total||count<1)return legs;
  let stride=17+Math.abs(seed)%31;
  while(parlayGcd(stride,total)!==1)stride++;
  const start=Math.abs(seed*37+parlaySerial*11)%total;
  for(let pass=0;pass<2&&legs.length<count;pass++){
    for(let scanned=0;scanned<total&&legs.length<count;scanned++){
      const prop=pool[(start+scanned*stride)%total],family=marketFamily(prop.market),exclusive=/^(First|Last) Touchdown$/i.test(prop.market)?`${prop.eventID||gameName(prop)}|${prop.market}`:null;
      if(players.has(prop.player)||(exclusive&&exclusiveScorers.has(exclusive))||(family==='touchdowns'&&(families.get(family)||0)>=touchdownCap)||(pass===0&&families.has(family)))continue;
      legs.push(prop);players.add(prop.player);families.set(family,(families.get(family)||0)+1);if(exclusive)exclusiveScorers.add(exclusive)
    }
  }
  return legs
}
// Premade parlays never include a leg the board rates Overpriced.
function premadeEligible(p){return BTGStats.supports(p)&&Date.parse(p.startsAt)>Date.now()&&propVerdict(p)?.key!=='read'}
makeCreativeParlay=function(sectionIndex,excluded=new Set()){
  const cfg=parlaySections[sectionIndex],modelFirst=!excluded.size;
  const modelPool=balancedCandidatePool(300).filter(p=>premadeEligible(p));
  const explorePool=props.filter(p=>premadeEligible(p)&&matchesCoreFilters(p)&&Number.isFinite(recommendedOdds(p))&&recommendedOdds(p)!==0);
  const source=modelFirst&&new Set(modelPool.map(p=>p.player)).size>=cfg.minLegs?modelPool:explorePool,fresh=source.filter(p=>!excluded.has(propIdentity(p)));
  const pool=(new Set(fresh.map(p=>p.player)).size>=cfg.minLegs?fresh:source).sort((a,b)=>(parlayExposure.get(propIdentity(a))||0)-(parlayExposure.get(propIdentity(b))||0)||b.edge-a.edge),valid=[],near=[];
  const uniquePlayers=new Set(pool.map(p=>p.player)).size;
  if(uniquePlayers<cfg.minLegs)return null;
  const maxLegs=Math.min(cfg.maxLegs,10,uniquePlayers),baseSeed=Math.floor(Math.random()*Math.max(1,pool.length));
  for(let attempt=0;attempt<192&&valid.length<16;attempt++){
    const count=cfg.minLegs+((attempt+baseSeed)%(maxLegs-cfg.minLegs+1)),touchdownLimit=state.market==='All'&&!(state.game!=='All'&&attempt>=24&&!valid.length&&!near.length)?Math.max(1,Math.ceil(count*.3)):count;
    const legs=fastParlayLegs(pool,count,baseSeed+attempt*17,touchdownLimit);
    if(legs.length<count)continue;
    const signature=legs.map(p=>p.id).sort((a,b)=>a-b).join('-');if(parlaySignatures[sectionIndex].has(signature))continue;
    const dec=legs.reduce((total,p)=>total*americanToDecimal(recommendedOdds(p)),1),american=decimalToAmerican(dec),candidate={signature,legs,dec,american,novelty:legs.reduce((sum,p)=>sum+(parlayExposure.get(propIdentity(p))||0),0)};
    if(american>=cfg.minOdds&&american<=cfg.maxOdds)valid.push(candidate);
  }
  const choices=valid.length?valid:near;if(!choices.length)return null;
  choices.sort((a,b)=>modelFirst?Math.abs(a.american-(cfg.minOdds+cfg.maxOdds)/2)-Math.abs(b.american-(cfg.minOdds+cfg.maxOdds)/2):a.novelty-b.novelty||Math.random()-.5);
  const choice=choices[Math.floor(Math.random()*Math.min(modelFirst?8:4,choices.length))];parlaySignatures[sectionIndex].add(choice.signature);
  return{id:++parlaySerial,sectionIndex,legs:choice.legs,dec:choice.dec,american:choice.american,payout:choice.dec*wagerStake()}
};
function refreshParlays(sectionIndex,rerender=true){const previous=parlayFeeds[sectionIndex].filter(parlayMatchesFilters).filter(r=>r.legs.every(premadeEligible)),excluded=new Set(parlayRecentLegs[sectionIndex]);parlayFeeds[sectionIndex]=[];for(let i=0;i<6;i++){const parlay=makeCreativeParlay(sectionIndex,excluded)||makeCreativeParlay(sectionIndex,new Set());if(parlay){parlayFeeds[sectionIndex].push(parlay);parlay.legs.forEach(p=>{const key=propIdentity(p);excluded.add(key);parlayExposure.set(key,(parlayExposure.get(key)||0)+1)})}}if(!parlayFeeds[sectionIndex].length)parlayFeeds[sectionIndex]=previous;parlayRecentLegs[sectionIndex]=new Set(parlayFeeds[sectionIndex].flatMap(r=>r.legs.map(propIdentity)));if(rerender)renderParlays()}
function loadSuggestedParlay(r){state.slip=r.legs.map(p=>({key:slipSelectionKey(p,p.side),p,side:p.side,odds:p.side==='Over'?p.over:p.under}));render();if(innerWidth<=720)showMobilePage('slip',true);else $('#slip').scrollIntoView({behavior:'smooth',block:'start'})}
function parlayReason(r){const strong=r.legs.filter(p=>p.edge>=4).length,games=new Set(r.legs.map(p=>p.eventID||gameName(p))).size,markets=new Set(r.legs.map(p=>p.market)).size;return `${strong} of ${r.legs.length} legs carry a 4%+ market edge. The build spreads across ${games} ${games===1?'game':'games'} and ${markets} prop ${markets===1?'type':'types'}, so it is not relying on one exact game script.`}
async function playerFact(p){const key=`${p.sport}|${p.player}|${p.team}`,price=formatOdds(recommendedOdds(p));try{let payload=playerStatsCache.get(key);if(!payload){const params=new URLSearchParams({sport:p.sport,player:p.player,team:p.team}),response=await fetch(`/api/player-stats?${params}`),result=await response.json().catch(()=>({success:false}));if(!response.ok||result.success===false)throw new Error();payload=result;playerStatsCache.set(key,payload)}const player=payload.player||{},rows=(payload.stats||[]).map(row=>({row,date:statDate(row),metric:propMetric(p,row)})).filter(item=>item.metric.value!==null).sort((a,b)=>(b.date?.getTime()||0)-(a.date?.getTime()||0)),recent=rows.slice(0,5),latest=recent[0],hits=recent.filter(item=>hitAgainstLine(p,item.metric.value)===true).length,opponent=latest?opponentLabel(latest.row,player):'';if(!latest)return`${p.player} carries a ${p.edge}% market edge at ${price}, with ${p.bookCount||'multiple'} books compared.`;const market=p.market.toLowerCase(),lastGame=latest.date?latest.date.toLocaleDateString([],{month:'short',day:'numeric'}):'his latest game';if(market.includes('touchdown')||market.includes('scorer'))return`${p.player} scored ${latest.metric.value} ${latest.metric.value===1?'touchdown':'touchdowns'} ${opponent?`${opponent} `:''}on ${lastGame} and is priced at ${price} to do it again. He has cleared this bet in ${hits} of his last ${recent.length} tracked games.`;return`${p.player} posted ${latest.metric.value} ${latest.metric.label} ${opponent?`${opponent} `:''}on ${lastGame}. He has cleared today’s ${p.line} line in ${hits} of his last ${recent.length} tracked games and is priced at ${price}.`}catch{return`${p.player} has a ${p.edge}% market edge at ${price}, based on the best posted price versus the multi-book no-vig consensus.`}}
let returnToParlayDetail=null;
function openParlayLegPlayer(p,r){returnToParlayDetail=r;$('#parlayDetailDialog').close();openPlayerProfile(p)}
// Tapping outside a pop-up closes it (the shaded area around a sheet).
['parlayDetailDialog','detailDialog','movementDialog','feedDialog'].forEach(id=>{const dialog=$('#'+id);if(dialog?.addEventListener)dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()})});
$('#playerDialog').addEventListener('close',()=>{if(!returnToParlayDetail)return;const parlay=returnToParlayDetail;returnToParlayDetail=null;openParlayDetail(parlay)});
async function openParlayDetail(r){if(!r)return;const generated=r.sectionIndex===undefined||r.sectionIndex===null,cfg=generated?{tag:'CUSTOM BUILD',name:'Generated Parlay'}:parlaySections[r.sectionIndex],payout=Number.isFinite(r.payout)?r.payout:r.dec*wagerStake(),content=$('#parlayDetailContent');content.innerHTML=`<p class="eyebrow">${cfg.tag}</p><h2>${cfg.name}</h2><div class="parlay-detail-total"><div><span>${r.legs.length} LEGS</span><strong>${formatOddsPretty(r.american)}</strong></div><div><span>${wagerLabel()} PAYS</span><strong>${formatMoney(payout)}</strong></div></div><section class="parlay-why"><strong>Why it could hit</strong><p>${parlayReason(r)}</p><small>Loading recent player facts…</small></section><div class="parlay-detail-legs">${r.legs.map((p,i)=>`<article class="parlay-detail-player" data-fact-index="${i}" data-parlay-player="${i}" role="button" tabindex="0" aria-label="View ${htmlEscape(p.player)} stats and recent games"><i>${i+1}</i><div><strong>${p.player}</strong><span>${p.side} ${p.line} · ${p.market}</span><small>Checking recent NFL game logs…</small></div><b>${formatOdds(recommendedOdds(p))}</b></article>`).join('')}</div><button class="primary" id="parlayDetailAdd">Add this parlay to slip</button>`;$('#parlayDetailDialog').showModal();content.querySelectorAll('[data-parlay-player]').forEach(leg=>{const open=()=>openParlayLegPlayer(r.legs[+leg.dataset.parlayPlayer],r);leg.onclick=open;leg.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open()}}});$('#parlayDetailAdd').onclick=()=>{$('#parlayDetailDialog').close();loadSuggestedParlay(r)};for(let index=0;index<r.legs.length;index+=1){const fact=await playerFact(r.legs[index]);const target=content.querySelector(`[data-fact-index="${index}"] small`);if(target)target.textContent=fact}const status=content.querySelector('.parlay-why small');if(status)status.textContent='Tap any player for the full Last 10. Recent-game facts supplied by BALLDONTLIE.'}
function renderParlayPreview(){const host=$('#parlayPreview');if(!host)return;const cfg=parlaySections[activeParlaySection],r=parlayFeeds[activeParlaySection][0];host.innerHTML=`<header><div><span>${icon('layers')}</span><strong>Parlay Generator</strong></div><button data-open-generator>${parlayFeeds.flat().length} unique builds available ›</button></header><nav>${parlaySections.map((section,index)=>`<button class="${index===activeParlaySection?'active':''}" data-preview-level="${index}">${section.name}</button>`).join('')}</nav>${r?`<article data-preview-parlay="${r.id}"><div><span><strong>${cfg.name}</strong><small>${r.legs.length} legs&nbsp; • &nbsp;${formatOddsPretty(r.american)}</small><em>${cfg.blurb}</em></span></div><button data-preview-regenerate="${activeParlaySection}">↻ Regenerate</button></article>`:`<div class="filtered-empty"><strong>Building more options…</strong></div>`}`;host.querySelectorAll('[data-preview-level]').forEach(button=>button.onclick=()=>{activeParlaySection=+button.dataset.previewLevel;renderParlays()});host.querySelector('[data-preview-regenerate]')?.addEventListener('click',event=>{event.stopPropagation();refreshParlays(+event.currentTarget.dataset.previewRegenerate)});host.querySelector('[data-preview-parlay]')?.addEventListener('click',()=>openParlayDetail(r));host.querySelector('[data-open-generator]')?.addEventListener('click',()=>showMobilePage('generator',true))}
const shortPlayerName=name=>{const parts=String(name||'Player').trim().split(/\s+/),suffix=/^(Jr\.?|Sr\.?|II|III|IV)$/i.test(parts.at(-1));return suffix&&parts.length>1?`${parts.at(-2)} ${parts.at(-1)}`:parts.at(-1)};
function renderParlays(){$$('[data-parlay-filter-summary]').forEach(label=>label.textContent=parlayFilterSummary());parlaySections.forEach((_,i)=>{parlayFeeds[i]=parlayFeeds[i].filter(parlayMatchesFilters).filter(r=>r.legs.every(premadeEligible))});if(!parlayFeeds[activeParlaySection].length)refreshParlays(activeParlaySection,false);$$('[data-parlay-level]').forEach(button=>{const active=+button.dataset.parlayLevel===activeParlaySection;button.classList.toggle('active',active);button.setAttribute('aria-selected',active)});const sectionIndex=activeParlaySection,cfg=parlaySections[sectionIndex],cards=parlayFeeds[sectionIndex],empty=!cards.length;$('#parlayCards').innerHTML=`<section class="parlay-feed-section parlay-section-${sectionIndex+1}"><div class="parlay-feed-head"><div><h3>${cfg.name}</h3><p>${cfg.subtitle}</p><p class="explore-note">Ideas built from today’s board, not official picks. <a class="category-results-link" href="/trust#${cfg.history}" aria-label="See official results for ${htmlEscape(cfg.name)}">See official results →</a></p></div><div><b>${empty?'FILTERED':`${cards.length} OPTIONS`}</b><button data-more-parlays="${sectionIndex}" ${empty?'disabled':''}>↻ Show more options</button></div></div>${empty?`<div class="filtered-empty"><strong>No parlay matches these filters and this odds range.</strong><span>Choose another level, game, or prop type. Your selected filters stay in place.</span></div>`:`<div class="parlay-feed-grid">${cards.map((r,i)=>`<article class="parlay-card parlay-compact parlay-${sectionIndex+1}" data-view-parlay="${r.id}" tabindex="0"><header class="pc-head"><b>${r.legs.length} legs · ${formatOddsPretty(r.american)}</b><span>${wagerLabel()} pays <strong>$${Math.round(r.payout).toLocaleString('en-US')}</strong></span></header><ul class="pc-legs">${r.legs.map(p=>`<li><span class="pc-icon" aria-hidden="true">${propVerdict(p)?.svg||'•'}</span><span class="pc-leg"><strong>${htmlEscape(p.player)}</strong><small>${htmlEscape(p.binary?p.market:`${p.side} ${p.line} ${String(p.market||'').toLowerCase()}`)}</small></span><b>${htmlEscape(formatOdds(recommendedOdds(p)))}</b></li>`).join('')}</ul><div class="pc-actions"><button type="button" class="pc-add" data-add-parlay="${r.id}">＋ Add to slip</button><button type="button" data-view-parlay-button="${r.id}">Details & why ›</button></div></article>`).join('')}</div>`}</section>`;$$('[data-more-parlays]').forEach(button=>button.onclick=()=>refreshParlays(+button.dataset.moreParlays));$$('[data-view-parlay]').forEach(card=>{const open=()=>openParlayDetail(parlayFeeds.flat().find(x=>x.id===+card.dataset.viewParlay));card.onclick=open;card.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open()}}});$$('[data-view-parlay-button]').forEach(button=>button.onclick=event=>{event.stopPropagation();openParlayDetail(parlayFeeds.flat().find(x=>x.id===+button.dataset.viewParlayButton))});$$('[data-add-parlay]').forEach(button=>button.onclick=event=>{event.stopPropagation();const r=parlayFeeds.flat().find(x=>x.id===+button.dataset.addParlay);if(r){window.btgCount?.('parlay:add');loadSuggestedParlay(r)}});renderParlayPreview()}
function targetOddsFromSlider(){const raw=200*Math.pow(5000,+$('#oddsSlider').value/100),step=raw<1000?50:raw<10000?500:raw<100000?5000:25000;return Math.round(raw/step)*step}
function balancedCandidatePool(limit=180){const families=new Map(),riskFloor={conservative:3,balanced:1,aggressive:0}[preferences.risk]??1,allMatching=props.filter(p=>matchesCoreFilters(p)&&Number.isFinite(recommendedOdds(p))&&recommendedOdds(p)!==0),preferred=allMatching.filter(p=>p.edge>=riskFloor),preferredFamilies=new Set(preferred.map(p=>marketFamily(p.market))),preferredStandardPlayers=new Set(preferred.filter(p=>marketFamily(p.market)!=='touchdowns').map(p=>p.player)),matching=preferred.length>=15&&preferredFamilies.size>=3&&preferredStandardPlayers.size>=8?preferred:allMatching,coverageFloor=Math.min(preferences.minBookCoverage,Math.max(1,...matching.map(p=>p.bookCount||0))),qualified=matching.filter(p=>(p.bookCount||0)>=coverageFloor),pool=qualified.length>=15?qualified:matching;pool.sort((a,b)=>b.edge-a.edge||b.conf-a.conf).forEach(prop=>{const family=marketFamily(prop.market),markets=families.get(family)||new Map(),group=markets.get(prop.market)||[];group.push(prop);markets.set(prop.market,group);families.set(family,markets)});const familyQueues=[...families.entries()].map(([name,markets])=>({name,markets:[...markets.values()],marketIndex:0,itemIndex:0})).sort((a,b)=>a.name==='touchdowns'?1:b.name==='touchdowns'?-1:0),out=[],used=new Set();while(out.length<limit){let added=false;for(const family of familyQueues){for(let tries=0;tries<family.markets.length;tries++){const market=family.markets[family.marketIndex%family.markets.length];family.marketIndex++;const prop=market[family.itemIndex]||market.find(item=>!used.has(item.id));if(!prop||used.has(prop.id))continue;used.add(prop.id);out.push(prop);added=true;break}if(out.length===limit)break}familyQueues.forEach(family=>family.itemIndex++);if(!added)break}return out}
const mixerPropKey=p=>`${p.eventID||gameName(p)}|${p.player}|${p.market}`;
const mixerCombinationKey=legs=>legs.map(propIdentity).sort().join('\n');
const mixerScorerKey=p=>p.side==='Over'&&/^(First|Last) Touchdown$/i.test(p.market)?`${p.eventID||gameName(p)}|${p.market}`:null;
function mixerEligiblePool(){
  const key=`eligible-v7|${parlayFilterKey()}`;
  if(!mixerCandidateCache.has(key))mixerCandidateCache.set(key,[...new Map(props.filter(p=>matchesCoreFilters(p)&&Number.isFinite(recommendedOdds(p))&&recommendedOdds(p)!==0).map(p=>[propIdentity(p),p])).values()]);
  return mixerCandidateCache.get(key);
}
function mixerLegsCompatible(legs){
  const players=new Set(),scorers=new Set(),touchdownCap=state.market==='All'?Math.max(1,Math.ceil(legs.length*.3)):legs.length;
  let touchdowns=0;
  for(const prop of legs){const scorer=mixerScorerKey(prop),family=marketFamily(prop.market);if(family==='touchdowns'&&++touchdowns>touchdownCap||players.has(prop.player)||(scorer&&scorers.has(scorer)))return false;players.add(prop.player);if(scorer)scorers.add(scorer)}
  return true;
}
function buildMixerCandidates(size,target,shuffle=false){
  size=Math.max(2,Math.min(10,size));
  const full=mixerEligiblePool(),uniqueCount=list=>new Set(list.map(p=>p.player)).size;
  if(uniqueCount(full)<size)return[];
  const previous=mixerPreviousSelection?.legs||[],lastProps=new Set(previous.map(mixerPropKey)),lastPlayers=new Set(previous.map(p=>p.player));
  const targetDec=americanToDecimal(target),legTarget=Math.log(targetDec)/size,results=[],freshResults=[],signatures=new Set(),fullKeys=new Set(full.map(propIdentity));
  const add=legs=>{
    if(legs.length!==size||!mixerLegsCompatible(legs))return;
    const key=mixerCombinationKey(legs);if(signatures.has(key)||(shuffle&&key===mixerComboKey))return;
    signatures.add(key);
    const dec=legs.reduce((sum,p)=>sum*americanToDecimal(recommendedOdds(p)),1),families=new Set(legs.map(p=>marketFamily(p.market)));
    results.push({legs,dec,american:decimalToAmerican(dec),key,
      repeatedLegs:legs.filter(p=>mixerLastLegs.has(propIdentity(p))).length,
      repeatedProps:legs.filter(p=>lastProps.has(mixerPropKey(p))).length,
      repeatedPlayers:legs.filter(p=>lastPlayers.has(p.player)).length,
      usage:legs.reduce((sum,p)=>sum+(mixerExposure.get(propIdentity(p))||0)+(mixerPropExposure.get(mixerPropKey(p))||0),0),
      score:Math.abs(Math.log(dec)-Math.log(targetDec))-families.size*.09});
    if(!mixerSeenKeys.has(key))freshResults.push(results[results.length-1]);
  };
  const rank=list=>list.sort((a,b)=>shuffle?
    a.repeatedLegs-b.repeatedLegs||a.repeatedProps-b.repeatedProps||a.repeatedPlayers-b.repeatedPlayers||a.usage-b.usage||a.score-b.score:
    a.score-b.score);
  const sample=pool=>{
    const grouped=new Map();for(const prop of pool){const group=grouped.get(prop.player)||[];group.push(prop);grouped.set(prop.player,group)}
    const groups=[...grouped.values()];if(groups.length<size)return;
    const touchdownCap=state.market==='All'?Math.max(1,Math.ceil(size*.3)):size,availableFamilies=new Set(pool.map(p=>marketFamily(p.market))).size,familyCap=state.market==='All'&&availableFamilies>=3?Math.max(2,Math.ceil(size*.4)):size,direct=[],directScorers=new Set(),directFamilies=new Map();let directTouchdowns=0;
    const closest=[...groups].sort((a,b)=>Math.min(...a.map(p=>Math.abs(Math.log(americanToDecimal(recommendedOdds(p)))-legTarget)))-Math.min(...b.map(p=>Math.abs(Math.log(americanToDecimal(recommendedOdds(p)))-legTarget))));
    for(const offers of closest){const chosen=[...offers].sort((a,b)=>Math.abs(Math.log(americanToDecimal(recommendedOdds(a)))-legTarget)-Math.abs(Math.log(americanToDecimal(recommendedOdds(b)))-legTarget)).find(prop=>{const scorer=mixerScorerKey(prop),family=marketFamily(prop.market),touchdown=family==='touchdowns';return(!scorer||!directScorers.has(scorer))&&(!touchdown||directTouchdowns<touchdownCap)&&(directFamilies.get(family)||0)<familyCap});if(!chosen)continue;direct.push(chosen);const scorer=mixerScorerKey(chosen),family=marketFamily(chosen.market);if(scorer)directScorers.add(scorer);directFamilies.set(family,(directFamilies.get(family)||0)+1);if(family==='touchdowns')directTouchdowns++;if(direct.length===size)break}add(direct);
    for(let attempt=0;attempt<32;attempt++){
      const order=groups.slice();for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
      const legs=[],scorers=new Set(),families=new Map();
      for(const offers of order){
        let chosen=null,best=Infinity;
        for(const prop of offers){
          const scorer=mixerScorerKey(prop);if(scorer&&scorers.has(scorer))continue;
          const family=marketFamily(prop.market),count=families.get(family)||0;if(family==='touchdowns'&&count>=touchdownCap||count>=familyCap)continue;
          const novelty=shuffle?(mixerLastLegs.has(propIdentity(prop))?1000:0)+(lastProps.has(mixerPropKey(prop))?100:0)+(mixerExposure.get(propIdentity(prop))||0)*3+(mixerPropExposure.get(mixerPropKey(prop))||0):0;
          const score=novelty+count*1.5+(state.market==='All'&&family==='touchdowns'&&count>=Math.ceil(size*.3)?8:0)+Math.abs(Math.log(americanToDecimal(recommendedOdds(prop)))-legTarget)*.4+Math.random()*3;
          if(score<best){best=score;chosen=prop}
        }
        if(!chosen)continue;
        legs.push(chosen);const scorer=mixerScorerKey(chosen),family=marketFamily(chosen.market);if(scorer)scorers.add(scorer);families.set(family,(families.get(family)||0)+1);
        if(legs.length===size)break;
      }
      add(legs);
    }
  };
  const pools=shuffle?
    [full.filter(p=>!lastProps.has(mixerPropKey(p))),full.filter(p=>!mixerLastLegs.has(propIdentity(p))),full]:
    [balancedCandidatePool(300).filter(p=>fullKeys.has(propIdentity(p))),full];
  for(const pool of pools){
    sample(pool);
    const fresh=shuffle?freshResults:results;
    if(fresh.length)return rank(fresh);
  }
  // Search direct replacements if random sampling missed a small, valid pool.
  if(shuffle&&previous.length===size){
    const byKey=new Map(full.map(p=>[propIdentity(p),p])),current=previous.map(p=>byKey.get(propIdentity(p)));
    let checked=0;
    if(current.every(Boolean))for(let index=0;index<size&&checked<2500;index++){
      for(const prop of full){if(checked++>=2500)break;const legs=current.slice();legs[index]=prop;add(legs);if(freshResults.length>=8)return rank(freshResults)}
    }
  }
  return rank(freshResults.length?freshResults:results);
}
function renderMixer(){delete document.body.dataset.mixerBusy;const host=$('#mixerResult');if(mixerSelection&&!parlayMatchesFilters(mixerSelection))mixerSelection=null;$$('[data-parlay-filter-summary]').forEach(label=>label.textContent=parlayFilterSummary());const target=targetOddsFromSlider(),availablePlayers=new Set(mixerEligiblePool().map(p=>p.player)).size;$('#targetOdds').textContent=formatOddsPretty(target);if(!mixerSelection){host.innerHTML=`<div class="filtered-empty"><strong>This selection cannot form a ${+$('#legsSlider').value}-leg parlay.</strong><span>${availablePlayers<+$('#legsSlider').value?`Only ${availablePlayers} players match these filters. `:''}Try fewer legs or another prop type. Your filters stay applied.</span></div>`;host.removeAttribute('role');host.removeAttribute('tabindex');host.removeAttribute('aria-label');host.onclick=null;host.onkeydown=null;$('#mixerLoad').disabled=true;return}$('#mixerLoad').disabled=false;const r=mixerSelection,diff=Math.abs(r.american-target),match=diff<=Math.max(100,target*.05)?'Nailed it':'Closest match',open=()=>openParlayDetail(r);host.innerHTML=`<div class="mixer-result-head"><div><span>${match}</span><strong>${r.legs.length}-leg parlay</strong><small>${htmlEscape(mixerNotice||'Built from your selected props')}</small></div><div><small>BUILT ODDS</small><b>${formatOddsPretty(r.american)}</b></div><div><small>${wagerLabel()} PAYS</small><b>${formatMoney(r.dec*wagerStake())}</b></div></div><div class="mixer-legs">${r.legs.map((p,i)=>{return `<div><i>${i+1}</i><span><b>${p.player}</b><small>${p.market}</small></span><strong>${p.side} ${p.line}</strong></div>`}).join('')}</div><button type="button" class="mixer-detail-button" data-view-mixer-detail>View details & why</button>`;host.setAttribute('role','button');host.setAttribute('tabindex','0');host.setAttribute('aria-label',`View details for this ${r.legs.length}-leg generated parlay`);host.onclick=open;host.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open()}};host.querySelector('[data-view-mixer-detail]')?.addEventListener('click',event=>{event.stopPropagation();open()})}
function generateMixer(shuffle=false){
  preferences.avoidSameGame=false;
  const target=targetOddsFromSlider(),size=+$('#legsSlider').value,scope=`${parlayFilterKey()}|${size}|${target}`,scopeChanged=scope!==mixerHistoryScope;
  if(scopeChanged){
    const restored=mixerSelection?.legs?.length===size&&parlayMatchesFilters(mixerSelection)?mixerSelection:null;
    mixerHistoryScope=scope;mixerSeenKeys.clear();mixerLastLegs.clear();mixerComboKey='';mixerPreviousSelection=restored;
    if(restored){mixerComboKey=mixerCombinationKey(restored.legs);mixerSeenKeys.add(mixerComboKey);mixerLastLegs=new Set(restored.legs.map(propIdentity))}
  }
  if(!shuffle&&!scopeChanged&&mixerPreviousSelection){
    const byKey=new Map(mixerEligiblePool().map(p=>[propIdentity(p),p])),legs=mixerPreviousSelection.legs.map(p=>byKey.get(propIdentity(p)));
    if(legs.length===size&&legs.every(Boolean)&&mixerLegsCompatible(legs)){
      const dec=legs.reduce((total,p)=>total*americanToDecimal(recommendedOdds(p)),1);
      mixerSelection={...mixerPreviousSelection,legs,dec,american:decimalToAmerican(dec)};mixerPreviousSelection=mixerSelection;renderMixer();return;
    }
  }
  const previousKey=mixerComboKey,candidates=buildMixerCandidates(size,target,shuffle);
  mixerOptionCount=candidates.length;mixerNotice='Built from your selected props';
  const chosen=candidates[0];
  if(!chosen){
    const byKey=new Map(mixerEligiblePool().map(p=>[propIdentity(p),p])),legs=(mixerPreviousSelection?.legs||[]).map(p=>byKey.get(propIdentity(p)));
    if(shuffle&&legs.length===size&&legs.every(Boolean)&&mixerLegsCompatible(legs)){
      const dec=legs.reduce((total,p)=>total*americanToDecimal(recommendedOdds(p)),1);
      mixerSelection={...mixerPreviousSelection,legs,dec,american:decimalToAmerican(dec)};mixerNotice='No different build found — try fewer legs or another prop type';
    }else mixerSelection=null;
    renderMixer();return;
  }
  if(shuffle){
    const changed=size-chosen.repeatedLegs,revisited=mixerSeenKeys.has(chosen.key);
    mixerNotice=`${revisited?'Revisited combination · ':''}${changed===size?'All '+size+' legs changed':changed+' of '+size+' legs changed'}`;
  }
  mixerSelection=chosen;mixerComboKey=chosen.key;mixerPreviousSelection=chosen;mixerLastLegs=new Set(chosen.legs.map(propIdentity));
  mixerSeenKeys.add(chosen.key);
  if(mixerSeenKeys.size>2000)mixerSeenKeys.delete(mixerSeenKeys.values().next().value);
  if(chosen.key!==previousKey)chosen.legs.forEach(p=>{const key=propIdentity(p),prop=mixerPropKey(p);mixerExposure.set(key,(mixerExposure.get(key)||0)+1);mixerPropExposure.set(prop,(mixerPropExposure.get(prop)||0)+1)});
  renderMixer();
}
function queueMixer(shuffle=false){document.body.dataset.mixerBusy='true';requestAnimationFrame(()=>generateMixer(shuffle))}
function setupParlayMixer(){const odds=$('#oddsSlider'),legs=$('#legsSlider'),maxLegs=Math.max(2,Math.min(15,+preferences.maxParlayLegs||8));legs.max=maxLegs;legs.value=Math.max(2,Math.min(+legs.value||5,maxLegs));$('#maxLegLabel').textContent=`${maxLegs} legs`;const updateTracks=()=>{const span=Math.max(1,maxLegs-2);odds.style.setProperty('--slider-fill',`${odds.value}%`);legs.style.setProperty('--slider-fill',`${((+legs.value-2)/span)*100}%`);$('#legsCount').textContent=`${legs.value} legs`};odds.oninput=()=>{updateTracks();queueMixer(false)};legs.oninput=()=>{updateTracks();mixerComboKey='';queueMixer(false)};$('#mixerShuffle').onclick=()=>queueMixer(true);$('#mixerLoad').onclick=()=>{if(!mixerSelection)return;state.slip=mixerSelection.legs.map(p=>({key:slipSelectionKey(p,p.side),p,side:p.side,odds:p.side==='Over'?p.over:p.under}));render();if(innerWidth<=720)showMobilePage('slip',true);else $('#slip').scrollIntoView({behavior:'smooth',block:'start'})};updateTracks();mixerSelection&&parlayMatchesFilters(mixerSelection)?renderMixer():generateMixer(false)}
function removeSlipLeg(index){if(!Number.isInteger(index)||index<0||index>=state.slip.length)return;state.slip.splice(index,1);render()}
function renderSlip(){const legs=$('#slipLegs');legs.innerHTML=state.slip.map((x,index)=>`<div class="slip-leg"><div><span>${x.p.sport}</span><strong>${x.p.player} ${x.side} ${x.p.line}</strong><span>${x.p.market} · ${x.pm?`${Math.round(100/americanToDecimal(x.odds))}% on ${htmlEscape(x.pm.exchange)}`:formatOdds(x.odds)}</span></div><button type="button" data-remove-slip="${index}" aria-label="Remove ${htmlEscape(x.p.player)} ${htmlEscape(x.side)} ${htmlEscape(x.p.line)} from slip">×</button></div>`).join('');legs.querySelectorAll('[data-remove-slip]').forEach(button=>button.onclick=()=>removeSlipLeg(Number(button.dataset.removeSlip)));const has=state.slip.length>0;$('#slipEmpty').hidden=has;$('#parlaySummary').hidden=!has;($('#slipCount').textContent=state.slip.length,$('#slipCount').hidden=!state.slip.length);if(has)calcParlay()}
function weeklyStaked(){const cutoff=Date.now()-7*86400000;return trackedParlays.filter(item=>item.createdAt>=cutoff).reduce((sum,item)=>sum+item.wager,0)}
function calcParlay(){const dec=state.slip.reduce((a,x)=>a*americanToDecimal(x.odds),1),american=decimalToAmerican(dec);$('#combinedOdds').textContent=formatOddsPretty(american);{const l=$('#combinedOdds').previousElementSibling;if(l)l.textContent=state.slip.length>1?'Combined odds':'Odds'}$('#parlayProb').textContent=`${(100/dec)>=10?Math.round(100/dec):(100/dec).toFixed(1)}%`;const wager=Math.max(0,parseFloat($('#wager').value)||0),remaining=Math.max(0,preferences.weeklyBudget-weeklyStaked());{const pmSlip=state.slip.length&&state.slip.every(l=>l.pm),lab=$('#payout')?.closest('label')?.querySelector('span');if(lab)lab.textContent=pmSlip?'Pays':'To win';$('#payout').textContent=formatMoney(wager*(dec-(pmSlip?0:1)))}const warning=$('#budgetWarning');warning.hidden=preferences.noWeeklyLimit||!preferences.weeklyBudget||wager<=remaining;warning.textContent=`This exceeds your remaining seven-day entertainment budget of ${formatMoney(remaining)}.`;scheduleShareCard()}
const playerStatsCache=new Map(),playerStatsPending=new Map();
async function playerStatsFor(p){const key=`${p.sport}|${p.player}|${p.team}`;let payload=playerStatsCache.get(key);if(payload)return payload;if(playerStatsPending.has(key))return playerStatsPending.get(key);const request=(async()=>{const params=new URLSearchParams({sport:p.sport,player:p.player,team:p.team}),response=await fetch(`/api/player-stats?${params}`),result=await response.json().catch(()=>({success:false}));if(!response.ok||result.success===false)throw new Error(result.error||'Recent games unavailable');playerStatsCache.set(key,result);return result})().finally(()=>playerStatsPending.delete(key));playerStatsPending.set(key,request);return request}
async function hydrateHitProfile(host,p){try{const payload=await playerStatsFor(p),player=payload.player||{},recent=(payload.stats||[]).map(row=>({row,date:statDate(row),metric:propMetric(p,row)})).filter(item=>item.metric.value!==null).sort((a,b)=>(b.date?.getTime()||0)-(a.date?.getTime()||0)).slice(0,10),hits=recent.filter(item=>hitAgainstLine(p,item.metric.value)===true).length;if(!host.isConnected)return;if(!recent.length){host.querySelector('strong').textContent='No graded games';host.querySelector('span').textContent='This stat is not included in the connected feed.';return}host.querySelector('strong').textContent=`${hits} of last ${recent.length}`;host.querySelector('span').textContent=`hit ${p.side.toLowerCase()} ${p.line}`;host.querySelector('i').className='';host.querySelector('i').innerHTML=recent.map(item=>`<b class="${hitAgainstLine(p,item.metric.value)?'hit':'miss'}" title="${htmlEscape(item.date?item.date.toLocaleDateString():'Game')} · ${htmlEscape(opponentLabel(item.row,player))} · ${htmlEscape(item.metric.value)}"></b>`).join('');host.querySelector('.mini-games').innerHTML=recent.map(item=>{const hit=hitAgainstLine(p,item.metric.value);return`<div class="${hit?'hit':'miss'}"><span>${item.date?item.date.toLocaleDateString([],{month:'numeric',day:'numeric'}):'Game'}</span><b>${htmlEscape(opponentLabel(item.row,player))}</b><em>${htmlEscape(item.metric.value)} · ${hit?'HIT':'MISS'}</em></div>`}).join('')}catch(error){if(host.isConnected){host.querySelector('strong').textContent='Last 10 unavailable';host.querySelector('span').textContent=error.message;host.querySelector('i').className=''}}}
async function hydrateHitProfiles(){const entries=$$('[data-hit-profile]').map(host=>({host,p:props.find(item=>item.id===+host.dataset.hitProfile)})).filter(item=>item.p);for(const item of entries)await hydrateHitProfile(item.host,item.p)}
let hitObserver=null,hitActive=0;
const hitQueue=[],hitQueuedHosts=new WeakSet();
function drainHitQueue(){while(hitActive<2&&hitQueue.length){const item=hitQueue.shift();if(!item.host.isConnected)continue;hitActive++;hydrateHitProfile(item.host,item.p).finally(()=>{hitActive--;drainHitQueue()})}}
function queueHitProfile(host,p){if(hitQueuedHosts.has(host))return;hitQueuedHosts.add(host);hitQueue.push({host,p});drainHitQueue()}
function observeHitProfiles(){const entries=$$('[data-hit-profile]').map(host=>({host,p:props.find(item=>item.id===+host.dataset.hitProfile)})).filter(item=>item.p);hitObserver?.disconnect();if('IntersectionObserver'in window){hitObserver=new IntersectionObserver(items=>items.forEach(item=>{if(!item.isIntersecting)return;const entry=entries.find(candidate=>candidate.host===item.target);if(entry)queueHitProfile(entry.host,entry.p);hitObserver.unobserve(item.target)}),{rootMargin:'280px 0px'});entries.slice(3).forEach(entry=>hitObserver.observe(entry.host))}entries.slice(0,3).forEach(entry=>queueHitProfile(entry.host,entry.p))}
const htmlEscape=value=>String(value??'').replace(/[&<>'"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
const statSources=row=>[row,row?.stats,row?.statistics,row?.totals].filter(Boolean);
function statNumber(row,aliases){for(const source of statSources(row)){for(const alias of aliases){const value=source?.[alias];if(value!==null&&value!==undefined&&Number.isFinite(+value))return +value}}return null}
const statSum=(row,groups)=>{const values=groups.map(group=>statNumber(row,group));return values.some(value=>value!==null)?values.reduce((sum,value)=>sum+(value||0),0):null};
function propMetric(p,row){const market=p.market.toLowerCase();if(market.includes('hits + runs + rbis'))return{label:'H + R + RBI',value:statSum(row,[['hits','h'],['runs','r'],['runs_batted_in','rbi','rbis']])};if(market.includes('points + rebounds + assists'))return{label:'PTS + REB + AST',value:statSum(row,[['pts','points'],['reb','rebounds','total_rebounds'],['ast','assists']])};if(market.includes('points + rebounds'))return{label:'PTS + REB',value:statSum(row,[['pts','points'],['reb','rebounds','total_rebounds']])};if(market.includes('points + assists'))return{label:'PTS + AST',value:statSum(row,[['pts','points'],['ast','assists']])};if(market.includes('rebounds + assists'))return{label:'REB + AST',value:statSum(row,[['reb','rebounds','total_rebounds'],['ast','assists']])};if(market.includes('pass + rush + receiving yards'))return{label:'Total yards',value:statSum(row,[['passing_yards','pass_yds'],['rushing_yards','rush_yds'],['receiving_yards','rec_yds']])};if(market.includes('passing + rushing yards'))return{label:'Pass + rush yds',value:statSum(row,[['passing_yards','pass_yds'],['rushing_yards','rush_yds']])};if(market.includes('rush + receiving yards'))return{label:'Rush + rec yds',value:statSum(row,[['rushing_yards','rush_yds'],['receiving_yards','rec_yds']])};if(market.includes('touchdown')||market.includes('scorer'))return{label:'TDs',value:statSum(row,[['rushing_touchdowns','rushing_tds','rush_td'],['receiving_touchdowns','receiving_tds','rec_td']])};if(market.includes('home run'))return{label:'HR',value:statNumber(row,['home_runs','home_runs_hit','hr'])};if(market.includes('total bases'))return{label:'TB',value:statNumber(row,['total_bases','tb'])};if(market.includes('pitcher strikeout'))return{label:'K',value:statNumber(row,['strikeouts','pitcher_strikeouts','so'])};if(market==='hits')return{label:'Hits',value:statNumber(row,['hits','h'])};if(market.includes('rbi'))return{label:'RBI',value:statNumber(row,['runs_batted_in','rbi','rbis'])};if(market==='runs')return{label:'Runs',value:statNumber(row,['runs','r'])};if(market.includes('stolen base'))return{label:'SB',value:statNumber(row,['stolen_bases','sb'])};if(market.includes('passing yards'))return{label:'Pass yds',value:statNumber(row,['passing_yards','pass_yds'])};if(market.includes('passing touchdown'))return{label:'Pass TD',value:statNumber(row,['passing_touchdowns','passing_tds','pass_td'])};if(market.includes('pass completion'))return{label:'CMP',value:statNumber(row,['passing_completions','completions','cmp'])};if(market.includes('pass attempt'))return{label:'ATT',value:statNumber(row,['passing_attempts','attempts','pass_att'])};if(market.includes('interception'))return{label:'INT',value:statNumber(row,['passing_interceptions','interceptions','int'])};if(market.includes('rushing yards'))return{label:'Rush yds',value:statNumber(row,['rushing_yards','rush_yds'])};if(market.includes('rush attempt'))return{label:'Carries',value:statNumber(row,['rushing_attempts','rush_attempts','carries'])};if(market.includes('receiving yards'))return{label:'Rec yds',value:statNumber(row,['receiving_yards','rec_yds'])};if(market.includes('reception'))return{label:'REC',value:statNumber(row,['receptions','rec'])};if(market.includes('3-pointer'))return{label:'3PM',value:statNumber(row,['fg3m','three_pointers_made','three_point_field_goals_made'])};if(market==='points')return{label:'PTS',value:statNumber(row,['pts','points'])};if(market==='rebounds')return{label:'REB',value:statNumber(row,['reb','rebounds','total_rebounds'])};if(market==='assists')return{label:'AST',value:statNumber(row,['ast','assists'])};if(market==='blocks')return{label:'BLK',value:statNumber(row,['blk','blocks'])};if(market==='steals')return{label:'STL',value:statNumber(row,['stl','steals'])};if(market.includes('shots on goal')||market==='shots')return{label:'SOG',value:statNumber(row,['shots_on_goal','shots','sog'])};if(market==='goals')return{label:'Goals',value:statNumber(row,['goals'])};if(market==='saves')return{label:'Saves',value:statNumber(row,['saves','goalie_saves'])};return{label:p.market,value:null}}
// Passing touchdowns must be graded from the passing-touchdown field. Keep this
// correction after the broad market parser so it overrides its older ordering.
const propMetricBase=propMetric;
propMetric=(p,row)=>BTGStats.metric(p,row);
function statDate(row){const value=row?.game?.date||row?.game?.datetime||row?.date||row?.game_date||row?.game?.start_time;const date=new Date(value);return Number.isNaN(date.getTime())?null:date}
function opponentLabel(row,player){const game=row?.game||{},teamId=player?.team?.id,home=game.home_team||game.home,away=game.visitor_team||game.away_team||game.away;const name=team=>team?.full_name||team?.name||team?.abbreviation||'';if(teamId&&home?.id===teamId)return`vs ${name(away)}`;if(teamId&&away?.id===teamId)return`@ ${name(home)}`;return name(away)||name(home)||`Game ${game.id||''}`.trim()}
function hitAgainstLine(p,value){const result=BTGStats.grade(p.side,p.binary?.5:p.line,value);return result==='won'?true:result==='lost'?false:null}
function renderPlayerProfile(p,payload){const player=payload.player||{},rows=(payload.stats||[]).map(row=>({row,date:statDate(row),metric:propMetric(p,row)})).sort((a,b)=>(b.date?.getTime()||0)-(a.date?.getTime()||0)),measured=rows.filter(item=>item.metric.value!==null),recent=measured.slice(0,10),last5=recent.slice(0,5),hits=recent.filter(item=>hitAgainstLine(p,item.metric.value)===true).length,hits5=last5.filter(item=>hitAgainstLine(p,item.metric.value)===true).length,average=list=>list.length?(list.reduce((sum,item)=>sum+item.metric.value,0)/list.length).toFixed(1):'—',team=player.team?.full_name||player.team?.name||player.team?.abbreviation||p.team.split(' · ')[0],position=player.position||player.position_abbreviation||'',jersey=player.jersey_number||player.jersey||'',metricLabel=measured[0]?.metric.label||p.market;$('#playerProfile').innerHTML=`<div class="player-profile-head"><div class="avatar">${htmlEscape(p.player.split(' ').map(part=>part[0]).join(''))}</div><div><p class="eyebrow">${htmlEscape(p.sport)} · PLAYER PROFILE</p><h2>${htmlEscape(p.player)}</h2><span>${htmlEscape([team,position,jersey?`#${jersey}`:''].filter(Boolean).join(' · '))}</span></div></div><div class="profile-line"><span>Current prop</span><strong>${htmlEscape(p.market)} · ${htmlEscape(p.side)} ${htmlEscape(p.line)}</strong></div>${measured.length?`<div class="profile-summary"><div><span>Last 5 avg</span><strong>${average(last5)}</strong><small>${htmlEscape(metricLabel)}</small></div><div><span>Last 5</span><strong>${hits5}-${last5.length-hits5}</strong><small>vs this line</small></div><div><span>Last 10</span><strong>${hits}-${recent.length-hits}</strong><small>vs this line</small></div></div><div class="recent-games-head"><div><h3>Recent games</h3><span>Compared with today’s ${htmlEscape(p.line)} line</span></div><span>${htmlEscape(metricLabel)}</span></div><div class="recent-games">${recent.slice(0,5).map(item=>{const hit=hitAgainstLine(p,item.metric.value);return`<div class="recent-game"><span><b>${item.date?item.date.toLocaleDateString([],{month:'short',day:'numeric'}):'Season'}</b><small>${htmlEscape(opponentLabel(item.row,player))}</small></span><strong>${htmlEscape(item.metric.value)}</strong><em class="${hit?'hit':'miss'}">${hit?'HIT':'MISS'}</em></div>`}).join('')}</div>`:`<div class="profile-empty"><strong>Player matched. Recent ${htmlEscape(p.market.toLowerCase())} data is not included yet.</strong><span>The profile is connected, but this sport or statistic may require a higher BALLDONTLIE plan.</span></div>`}<button class="primary" id="profileAdd">Add ${htmlEscape(p.side)} ${htmlEscape(p.line)} to parlay</button><p class="profile-source">Stats supplied by BALLDONTLIE. Betting lines remain from the live odds board.</p>`;$('#profileAdd').onclick=()=>{toggleLeg(p,p.side);$('#playerDialog').close()}}
renderPlayerProfile=function(p,payload){const player=payload.player||{},rows=(payload.stats||[]).map(row=>({row,date:statDate(row),metric:propMetric(p,row)})).sort((a,b)=>(b.date?.getTime()||0)-(a.date?.getTime()||0)),measured=rows.filter(item=>item.metric.value!==null),recent=measured.slice(0,10),last5=recent.slice(0,5),hitsFor=list=>list.filter(item=>hitAgainstLine(p,item.metric.value)===true).length,average=list=>list.length?list.reduce((sum,item)=>sum+item.metric.value,0)/list.length:null,avg5=average(last5),avg10=average(recent),hits5=hitsFor(last5),hits10=hitsFor(recent),high=recent.length?Math.max(...recent.map(item=>item.metric.value)):null,low=recent.length?Math.min(...recent.map(item=>item.metric.value)):null,team=player.team?.full_name||player.team?.name||player.team?.abbreviation||p.team.split(' · ')[0],position=player.position||player.position_abbreviation||'',jersey=player.jersey_number||player.jersey||'',metricLabel=measured[0]?.metric.label||p.market,profileBits=[team,position,jersey?`#${jersey}`:'',player.experience||'',player.college||''].filter(Boolean),pct=(hits,total)=>total?`${Math.round(hits/total*100)}%`:'—';$('#playerProfile').innerHTML=`<div class="player-profile-head"><div class="avatar">${htmlEscape(p.player.split(' ').map(part=>part[0]).join(''))}</div><div><p class="eyebrow">NFL · PLAYER INTELLIGENCE</p><h2>${htmlEscape(p.player)}</h2><span>${htmlEscape(profileBits.join(' · '))}</span></div></div><div class="profile-line"><span>Current market</span><strong>${htmlEscape(p.side)} ${htmlEscape(p.line)} ${htmlEscape(p.market)} · ${formatOdds(recommendedOdds(p))}</strong><small data-game-time="${htmlEscape(gameName(p))}" data-kickoff="${htmlEscape(p.startsAt||'')}" data-default-time="${htmlEscape(p.time)}">${htmlEscape(p.time)}</small></div>${measured.length?`<div class="profile-summary profile-summary-deep"><div><span>L5 average</span><strong>${avg5?.toFixed(1)??'—'}</strong><small>${htmlEscape(metricLabel)}</small></div><div><span>L10 average</span><strong>${avg10?.toFixed(1)??'—'}</strong><small>${htmlEscape(metricLabel)}</small></div><div><span>L5 hit rate</span><strong>${pct(hits5,last5.length)}</strong><small>${hits5} of ${last5.length}</small></div><div><span>L10 hit rate</span><strong>${pct(hits10,recent.length)}</strong><small>${hits10} of ${recent.length}</small></div><div><span>L10 range</span><strong>${low}–${high}</strong><small>low to high</small></div><div><span>Market edge</span><strong>${p.edge}%</strong><small>${p.bookCount||'—'} books checked</small></div></div><div class="trend-strip"><span>LAST ${recent.length}</span>${recent.map(item=>`<i class="${hitAgainstLine(p,item.metric.value)?'hit':'miss'}" style="--bar:${Math.max(12,Math.min(100,item.metric.value/(high||1)*100))}%" title="${htmlEscape(item.metric.value)}"></i>`).join('')}</div><div class="recent-games-head"><div><h3>Game log</h3><span>Each result compared with ${htmlEscape(p.side)} ${htmlEscape(p.line)}</span></div><span>${htmlEscape(metricLabel)}</span></div><div class="recent-games deep-games">${recent.map(item=>{const hit=hitAgainstLine(p,item.metric.value),game=item.row?.game||{};return`<div class="recent-game"><span><b>${item.date?item.date.toLocaleDateString([],{month:'short',day:'numeric'}):'Season'}</b><small>${htmlEscape(opponentLabel(item.row,player))} · ${game.week?`Week ${game.week}`:LEAGUE}</small></span><strong>${htmlEscape(item.metric.value)}</strong><em class="${hit?'hit':'miss'}">${hit?'HIT':'MISS'}</em></div>`}).join('')}</div>`:`<div class="profile-empty"><strong>${htmlEscape(p.player)} was matched, but this market is not available in the current stat package.</strong><span>The live price remains valid; recent-game grading will appear when the matching NFL statistic is supplied.</span></div>`}<div class="profile-actions"><button class="primary" id="profileAdd">Add ${htmlEscape(p.side)} ${htmlEscape(p.line)} to parlay</button><button class="profile-analysis" id="profileAnalysis">View price analysis</button></div><p class="profile-source">Recent NFL game stats: BALLDONTLIE · Live prices: multi-book odds feed · Always verify before placing a bet.</p>`;$('#profileAdd').onclick=()=>{toggleLeg(p,p.side);$('#playerDialog').close()};$('#profileAnalysis').onclick=()=>{$('#playerDialog').close();openDetail(p)}}
function matchupTeamParts(value){
  const raw=String(value||'').replace(/\s+/g,' ').trim();
  const match=raw.match(/^(.*?)\s*(?:·\s*)?(@|vs\.?|at\b)\s*(.*?)$/i);
  return match?[match[1].trim(),match[3].trim()]:[];
}
function matchupTeamTokens(team){
  const raw=String(team?.full_name||team?.name||team?.abbreviation||team||'').toLowerCase().trim(),tokens=new Set();
  if(team?.id!==undefined&&team?.id!==null)tokens.add(`id:${team.id}`);
  if(team?.abbreviation)tokens.add(String(team.abbreviation).toLowerCase());
  if(raw){tokens.add(raw.replace(/[^a-z0-9]/g,''));const words=raw.split(/\s+/);tokens.add(words.at(-1).replace(/[^a-z0-9]/g,''));}
  if(typeof nflTeamAbbreviations!=='undefined')Object.entries(nflTeamAbbreviations).forEach(([name,abbr])=>{const compactName=name.replace(/[^a-z0-9]/g,'');if(raw.includes(compactName)||raw===abbr.toLowerCase())tokens.add(abbr.toLowerCase())});
  return [...tokens].filter(Boolean);
}
function matchupTeamsEqual(a,b){const left=matchupTeamTokens(a),right=matchupTeamTokens(b);return left.some(token=>right.includes(token)&&!token.startsWith('id:')||token.startsWith('id:')&&right.includes(token))}
function matchupGameTeams(row){const game=row?.game||{};return {home:game.home_team||game.home||game.homeTeam||null,away:game.visitor_team||game.away_team||game.away||game.visitorTeam||null}}
function matchupRowPlayerTeam(row,player){return row?.team||row?.team_data||row?.player_team||row?.player?.team||((row?.team_id||row?.teamId)?{id:row.team_id||row.teamId}:player?.team)||player?.team||null}
function profileOpponentName(p,player){
  const parts=matchupTeamParts(p?.team),current=player?.team||player?.team_data||player?.team_name||'';
  if(parts.length<2)return '';
  const first={name:parts[0]},second={name:parts[1]};
  // Odds feeds list away/home, not player/opponent. Use the matched player
  // team to determine which side is the opponent for every NFL team.
  if(matchupTeamsEqual(first,current))return parts[1];
  if(matchupTeamsEqual(second,current))return parts[0];
  return parts[1];
}
function matchupOpponentMatches(row,p,player){
  const target=profileOpponentName(p,player);if(!target)return false;
  const {home,away}=matchupGameTeams(row),own=matchupRowPlayerTeam(row,player);
  let opponent=null;
  if(home&&matchupTeamsEqual(own,home))opponent=away;
  else if(away&&matchupTeamsEqual(own,away))opponent=home;
  else {
    const targetTokens=matchupTeamTokens({name:target});
    if(home&&matchupTeamTokens(home).some(token=>targetTokens.includes(token)))opponent=home;
    if(away&&matchupTeamTokens(away).some(token=>targetTokens.includes(token)))opponent=away;
  }
  if(!opponent)return false;
  return matchupTeamsEqual(opponent,{name:target});
}
const renderPlayerProfileWithReliableMatchups=renderPlayerProfile;
renderPlayerProfile=function(p,payload){
  renderPlayerProfileWithReliableMatchups(p,payload);
  const panel=$('#playerProfile [data-profile-panel="matchup"]'),player=payload.player||{};
  if(!panel)return;
  const rows=(payload.stats||[]).map(row=>({row,date:statDate(row)})).sort((a,b)=>(b.date?.getTime()||0)-(a.date?.getTime()||0)),meetings=rows.filter(item=>matchupOpponentMatches(item.row,p,player)).slice(0,3),target=profileOpponentName(p,player)||'this opponent';
  const value=(row,...keys)=>BTGStats.read(row,keys);
  const statLine=row=>{const parts=[],pass=value(row,'passing_yards','pass_yards'),rush=value(row,'rushing_yards','rush_yds'),rec=value(row,'receiving_yards','rec_yds'),receptions=value(row,'receptions','rec'),td=value(row,'total_touchdowns','touchdowns','rushing_touchdowns','receiving_touchdowns');if(pass!==null)parts.push(`Pass ${pass}`);if(rush!==null)parts.push(`Rush ${rush}`);if(rec!==null)parts.push(`Rec ${rec}${receptions!==null?` (${receptions})`:''}`);if(td!==null)parts.push(`TD ${td}`);return parts.join(' · ')||'Box-score detail unavailable'};
  panel.innerHTML=`<div class="profile-panel-title"><div><p class="eyebrow">MATCHUP HISTORY</p><h3>Last 3 vs ${htmlEscape(target)}</h3></div><span>${meetings.length}/3 games found</span></div><div class="profile-game-log matchup-log">${meetings.length?meetings.map(item=>`<div class="profile-game-row matchup"><span><strong>${item.date?item.date.toLocaleDateString([],{month:'short',day:'numeric',year:'numeric'}):'Game'}</strong><small>${htmlEscape(opponentLabel(item.row,player))}${item.row?.game?.week?` · Week ${htmlEscape(item.row.game.week)}`:''}</small></span><b>${htmlEscape(statLine(item.row))}</b><em class="neutral">FULL LINE</em></div>`).join(''):'<div class="profile-empty"><strong>No verified meetings found.</strong><span>The connected feed may not include three prior regular/postseason meetings for this player and opponent.</span></div>'}</div>`;
};
let playerProfileRequest=0;
async function openPlayerProfile(p){
  const request=++playerProfileRequest,dialog=$('#playerDialog'),content=$('#playerProfile');
  dialog.showModal();dialog.setAttribute('tabindex','-1');dialog.focus({preventScroll:true});
  content.innerHTML=`<div class="profile-loading"><div class="avatar">${htmlEscape(p.player.split(' ').map(part=>part[0]).join(''))}</div><strong>Loading ${htmlEscape(p.player)}…</strong><span>Pulling regular and postseason game logs.</span><i></i><i></i><i></i></div>`;
  try{
    const payload=await playerStatsFor(p);
    if(dialog.open&&request===playerProfileRequest)renderPlayerProfile(p,payload);
  }catch(error){
    if(!dialog.open||request!==playerProfileRequest)return;
    content.innerHTML=`<div class="profile-error"><h2>${htmlEscape(p.player)}</h2><strong>${htmlEscape(error.message)}</strong><span>Try this player again shortly.</span><button class="primary" id="profileRetry">Try again</button></div>`;
    $('#profileRetry')?.addEventListener('click',()=>openPlayerProfile(p));
  }
}
function openDetail(p){const fresh=feedUpdatedAt?feedUpdatedAt.toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'Not available',bookUrl=sportsbookDestination(p.bestBook);$('#detailContent').innerHTML=`<p class="eyebrow">${p.sport} · PRICE ANALYSIS</p><h2>${p.player}</h2><p>${p.team} · ${p.time}</p><div class="detail-grid"><div class="detail-stat"><span>Recommended line</span><strong>${p.side} ${p.line}</strong></div><div class="detail-stat"><span>Market edge</span><strong>${p.edge}%</strong></div><div class="detail-stat"><span>Market fair chance</span><strong>${p.fairChance?`${p.fairChance}%`:'—'}</strong></div><div class="detail-stat"><span>Sportsbooks checked</span><strong>${p.bookCount||'Limited'}</strong></div><div class="detail-stat"><span>Best listed at</span><strong>${p.bestBook||'Best available'}</strong></div><div class="detail-stat"><span>Updated</span><strong>${fresh}</strong></div></div><p class="thesis"><strong>Why it appears:</strong> ${p.note}. The edge compares the best posted price with the no-vig consensus of available books. It is a price signal—not a guarantee or a performance projection.</p><div class="data-boundary"><strong>What is verified now</strong><span>Current price, market consensus, sportsbook coverage and line movement.</span><strong>Waiting for connected feeds</strong><span>Independent player projection, injuries, weather and confirmed lineups.</span></div>${bookUrl?`<a class="primary detail-book-link" id="detailBook" href="${bookUrl}" target="_blank" rel="noopener noreferrer">Open ${p.bestBook} ↗</a>`:''}<button class="primary" id="detailAdd">Add ${p.side} ${p.line} to parlay</button>`;$('#detailDialog').showModal();$('#detailBook')?.addEventListener('click',()=>navigator.clipboard?.writeText(betHandoffText(p)).catch(()=>{}));$('#detailAdd').onclick=()=>{toggleLeg(p,p.side);$('#detailDialog').close()}}
const unique=items=>[...new Set(items)].sort();
function setOptions(select,values,allLabel,current){select.innerHTML=`<option value="All">${allLabel}</option>`+values.map(value=>`<option value="${value}">${value}</option>`).join('');select.value=values.includes(current)?current:'All';return select.value}
function setDayOptions(values,current){const sorted=[...new Set(values.filter(Boolean))].sort((a,b)=>a.localeCompare(b));const select=$('#dayFilterAdvanced');select.innerHTML='<option value="All">Any day</option>'+sorted.map(value=>`<option value="${value}">${dayLabel(value)}</option>`).join('');select.value=sorted.includes(current)?current:'All';return select.value}
function gameStartTimestamp(value){if(value===null||value===undefined||value==='')return Infinity;const timestamp=new Date(value).getTime();return Number.isFinite(timestamp)?timestamp:Infinity}
const kickoffFormatter=new Intl.DateTimeFormat(undefined,{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',hour12:true,timeZoneName:'short'});
function formatKickoff(value){const timestamp=gameStartTimestamp(value);return Number.isFinite(timestamp)?kickoffFormatter.format(timestamp):'Kickoff TBD'}
const nflTeamAbbreviations={cardinals:'ARI',falcons:'ATL',ravens:'BAL',bills:'BUF',panthers:'CAR',bears:'CHI',bengals:'CIN',browns:'CLE',cowboys:'DAL',broncos:'DEN',lions:'DET',packers:'GB',texans:'HOU',colts:'IND',jaguars:'JAX',chiefs:'KC',raiders:'LV',chargers:'LAC',rams:'LAR',dolphins:'MIA',vikings:'MIN',patriots:'NE',saints:'NO',giants:'NYG',jets:'NYJ',eagles:'PHI',steelers:'PIT','49ers':'SF',seahawks:'SEA',buccaneers:'TB',titans:'TEN',commanders:'WAS'};
function compactTeamName(name){const full=String(name||'').trim();return nflTeamAbbreviations[full.toLowerCase().split(/\s+/).pop()]||full}
function compactGameName(name){const match=String(name).match(/^(.*?)\s+(@|vs\.?)\s+(.+)$/i);return match?`${compactTeamName(match[1])} ${match[2]} ${compactTeamName(match[3])}`:name}
const compactKickoffFormatter=new Intl.DateTimeFormat('en-US',{weekday:'short',month:'numeric',day:'numeric',hour:'numeric',minute:'2-digit',hour12:true});
function formatCompactKickoff(value){
  const timestamp=gameStartTimestamp(value);
  if(!Number.isFinite(timestamp))return 'Kickoff TBD';
  const parts=Object.fromEntries(compactKickoffFormatter.formatToParts(timestamp).map(part=>[part.type,part.value]));
  return `${parts.weekday} ${parts.month}/${parts.day} · ${parts.hour}:${parts.minute}${parts.dayPeriod.toLowerCase()[0]}`;
}
// Merge posted and scheduled games before sorting so extra boards cannot jump the kickoff queue.
function gameCatalog(propPool,schedulePool){
  const games=new Map();
  for(const schedule of schedulePool){
    const name=scheduleGameName(schedule),timestamp=gameStartTimestamp(schedule.status?.startsAt),previous=games.get(name);
    if(!previous||timestamp<previous.timestamp)games.set(name,{name,timestamp,count:0,schedule});
  }
  for(const prop of propPool){
    const name=gameName(prop),timestamp=gameStartTimestamp(prop.startsAt),game=games.get(name)||{name,timestamp,count:0,schedule:null};
    game.count++;
    if(!Number.isFinite(gameStartTimestamp(game.schedule?.status?.startsAt)))game.timestamp=Math.min(game.timestamp,timestamp);
    games.set(name,game);
  }
  return [...games.values()].sort((a,b)=>(a.timestamp-b.timestamp)||a.name.localeCompare(b.name));
}
function setGameOptions(select,games,current){
  if(current!=='All'&&!games.some(game=>game.name===current))games=[...games,{name:current,timestamp:Infinity}];
  select.innerHTML='<option value="All">Any game</option>'+games.map(game=>`<option value="${htmlEscape(game.name)}">${htmlEscape(game.name)} · ${htmlEscape(formatKickoff(game.timestamp))}</option>`).join('');
  select.value=games.some(game=>game.name===current)?current:'All';
  return select.value;
}
function refreshDependentOptions(){const allSportProps=props.filter(p=>state.sport==='All'||p.sport===state.sport),allSchedule=scheduleGames.filter(game=>state.sport==='All'||game.leagueID===state.sport);state.day=setDayOptions([...allSportProps.map(propDay),...allSchedule.map(scheduleDay)],state.day);const sportPool=allSportProps.filter(p=>state.day==='All'||propDay(p)===state.day),schedulePool=allSchedule.filter(game=>state.day==='All'||scheduleDay(game)===state.day);state.game=setGameOptions($('#gameFilterAdvanced'),gameCatalog(sportPool,schedulePool),state.game);state.team=setOptions($('#teamFilterAdvanced'),unique([...sportPool.flatMap(teamParts),...schedulePool.flatMap(scheduleTeams)]),'Any team',state.team)}
function refreshFilterCatalog(){const sportSelect=$('#sportFilterAdvanced');sportSelect.innerHTML=`<option value="${LEAGUE}">${LEAGUE}</option>`;state.sport=LEAGUE;state.market=setOptions($('#propFilterAdvanced'),unique([...props.map(p=>p.market),...(state.market==='All'?[]:[state.market])]),'All prop types',state.market);refreshDependentOptions()}
function renderBoardSubtabs(){
  const parlayMode=['parlays','generator'].includes(document.body.dataset.mobilePage),marketKey=parlayMode?'market':'boardMarket',gameKey=parlayMode?'game':'boardGame';
  const marketBar=$('#propTypeTabs'),gameBar=$('#gameTabs'),pmOnly=window.BTGPmBoard?.active?.(),sportProps=props.filter(p=>p.sport===state.boardSport&&(!pmOnly||window.BTGPmBoard.has(p)));
  if(state.boardSport==='All'){marketBar.hidden=true;gameBar.hidden=true;state.boardMarket='All';state.boardGame='All';return}
  const counts=marketCounts(sportProps),markets=[...counts.keys()].sort((a,b)=>counts.get(b)-counts.get(a)||a.localeCompare(b));
  if(!markets.includes(state[marketKey])){if(parlayMode&&state[marketKey]!=='All')markets.push(state[marketKey]);else state[marketKey]='All'}
  marketBar.hidden=false;
  marketBar.innerHTML=`<span>PROP TYPE</span><button class="sub-tab ${state[marketKey]==='All'?'active':''}" data-board-market="All">${parlayMode?'All props':'Popular'}</button>`+markets.map(market=>`<button class="sub-tab ${state[marketKey]===market?'active':''}" data-board-market="${htmlEscape(market)}">${htmlEscape(market)}<b>${counts.get(market)||0}</b></button>`).join('');
  marketBar.querySelectorAll('[data-board-market]').forEach(button=>button.onclick=()=>{state[marketKey]=button.dataset.boardMarket;propRenderLimit=24;parlayMode?filtersChanged():render()});
  // Prop type changes the matching counts, not the game catalog or selected game.
  const marketProps=sportProps.filter(p=>state[marketKey]==='All'||p.market===state[marketKey]),gameCounts=new Map(),games=gameCatalog(sportProps,scheduleGames.filter(game=>game.leagueID===state.boardSport));
  marketProps.forEach(prop=>gameCounts.set(gameName(prop),(gameCounts.get(gameName(prop))||0)+1));
  games.forEach(game=>game.count=!parlayMode&&state[marketKey]==='All'?bestOfBest(game.name).length:gameCounts.get(game.name)||0);
  if(!games.some(game=>game.name===state[gameKey])){if(parlayMode&&state[gameKey]!=='All')games.push({name:state[gameKey],timestamp:Infinity,count:0,schedule:null});else state[gameKey]='All'}
  const scrollLeft=gameBar.scrollLeft;
  gameBar.hidden=false;
  gameBar.innerHTML=`<span>GAME</span><button type="button" role="tab" aria-selected="${state[gameKey]==='All'}" class="sub-tab ${state[gameKey]==='All'?'active':''}" data-board-game="All">All games</button>`+games.map(game=>{
    const kickoff=htmlEscape(formatCompactKickoff(game.timestamp)),fullLabel=htmlEscape(`${game.name} · ${formatKickoff(game.timestamp)} · ${game.count} matching props`),time=Number.isFinite(game.timestamp)?`<time class="game-tab-time" datetime="${new Date(game.timestamp).toISOString()}">${kickoff}</time>`:`<span class="game-tab-time">${kickoff}</span>`;
    return `<button type="button" role="tab" aria-selected="${state[gameKey]===game.name}" aria-label="${fullLabel}" title="${fullLabel}" class="sub-tab game-tab ${state[gameKey]===game.name?'active':''} ${game.count?'':'scheduled'}" data-board-game="${htmlEscape(game.name)}" data-kickoff="${Number.isFinite(game.timestamp)?new Date(game.timestamp).toISOString():''}"><span class="game-tab-name">${htmlEscape(compactGameName(game.name))}${game.count?`<b aria-hidden="true">${game.count}</b>`:''}</span>${time}</button>`;
  }).join('');
  gameBar.scrollLeft=scrollLeft;
  gameBar.querySelectorAll('[data-board-game]').forEach(button=>button.onclick=async()=>{
    state[gameKey]=button.dataset.boardGame;
    const selected=games.find(game=>game.name===state[gameKey]);
    parlayMode?filtersChanged():render();
    if(selected?.schedule)await loadBoardGame(selected.schedule);
  });window.BTGLive?.updateLabels();
}
async function loadBoardGame(game,rerender=true){
  if(!game||futurePropBoards.has(game.eventID))return;
  if(rerender)$('#feedMessage').textContent=`Loading ${scheduleGameName(game)} props…`;
  let request=eventBoardRequests.get(game.eventID);
  if(!request){
    request=(async()=>{
      const cacheKey=`bet-this-guy-event-v6-${game.eventID}`;
      let cached=null;try{cached=JSON.parse(localStorage.getItem(cacheKey)||'null')}catch{}
      let board;
      if(cached?.at&&Date.now()-cached.at<600000&&Array.isArray(cached.props)&&window.BTGMovement?.hasEvent(game.eventID))board=cached.props;
      else{
        const response=await fetch(`/api/event?eventID=${encodeURIComponent(game.eventID)}`),payload=await response.json().catch(()=>({success:false}));
        if(!response.ok||payload.success===false)throw new Error(payload.error||'Game props could not be loaded.');
        board=normalizeLiveProps(payload);
        try{localStorage.setItem(cacheKey,JSON.stringify({at:Date.now(),props:board}))}catch{}
      }
      futurePropBoards.set(game.eventID,board);return board;
    })().finally(()=>eventBoardRequests.delete(game.eventID));
    eventBoardRequests.set(game.eventID,request);
  }
  try{
    const board=await request;
    if(rerender){rebuildPropBoard();$('#feedMessage').textContent=board.length?`${board.length} props loaded for ${scheduleGameName(game)}.`:`Sportsbooks have not posted player props for ${scheduleGameName(game)} yet.`;refreshFilterCatalog();filtersChanged()}
    return board;
  }catch(error){if(rerender){$('#feedMessage').textContent=error.message;render()}return[]}
}
let parlayUniversePromise=null,parlayUniverseReady=false;
async function ensureParlayUniverse(){if(parlayUniverseReady)return;if(parlayUniversePromise)return parlayUniversePromise;parlayUniversePromise=(async()=>{if(!scheduleGames.length)await loadFutureSchedule();const loadedEvents=new Set([...baseLiveProps,...futurePropBoards.values()].flat().map(prop=>prop.eventID)),games=[...scheduleGames].filter(game=>game.leagueID===LEAGUE&&!loadedEvents.has(game.eventID)&&!futurePropBoards.has(game.eventID)).sort((a,b)=>new Date(a.status?.startsAt)-new Date(b.status?.startsAt));if(games.length){$('#feedMessage').textContent=`Checking all ${games.length} remaining NFL game boards…`;for(let index=0;index<games.length;index+=3)await Promise.all(games.slice(index,index+3).map(game=>loadBoardGame(game,false)))}rebuildPropBoard();mixerCandidateCache.clear();parlayFeeds.forEach(feed=>feed.length=0);parlaySignatures.forEach(set=>set.clear());refreshFilterCatalog();filtersChanged();parlayUniverseReady=true;const covered=new Set(props.map(prop=>prop.eventID)).size,scheduled=scheduleGames.filter(game=>game.leagueID===LEAGUE).length;$('#feedMessage').textContent=`${LEAGUE} board: ${props.length} props across ${covered} games${scheduled?` · ${scheduled-covered} scheduled games do not have player props posted yet`:''}.`})().finally(()=>{parlayUniversePromise=null});return parlayUniversePromise}
function prioritizeFeaturedTabs(){const featured={MLB:['Home Runs','Total Bases','Hits','Pitcher Strikeouts','RBIs','Runs','Hits + Runs + RBIs','Stolen Bases','First Home Run'],NFL:['Anytime Touchdown','First Touchdown','Passing Yards','Receiving Yards','Rushing Yards','Receptions','Passing Touchdowns','Rush + Receiving Yards','Touchdowns','Pass Completions','Pass Attempts','Interceptions Thrown'],NCAAF:['Anytime Touchdown','First Touchdown','Passing Yards','Receiving Yards','Rushing Yards','Receptions','Passing Touchdowns','Rush + Receiving Yards','Touchdowns'],NBA:['Points','Points + Rebounds + Assists','3-Pointers Made','Rebounds','Assists','Points + Rebounds','Points + Assists','Double-Double','First Basket','Triple-Double'],NCAAB:['Points','Points + Rebounds + Assists','3-Pointers Made','Rebounds','Assists','Points + Rebounds','Points + Assists','Double-Double','First Basket','Triple-Double'],NHL:['Shots on Goal','Anytime Goal Scorer','Points','Goals','Assists','Saves','Power Play Points','Blocked Shots','First Goal Scorer']}[state.boardSport]||[],bar=$('#propTypeTabs'),popular=bar.querySelector('[data-board-market="All"]');[...featured].reverse().forEach(label=>{const button=[...bar.querySelectorAll('[data-board-market]')].find(item=>item.dataset.boardMarket===label);if(button)bar.insertBefore(button,popular.nextSibling)})}
function renderSportTabs(){state.boardSport=LEAGUE;renderBoardSubtabs();prioritizeFeaturedTabs()}
function activeFilterTotal(){return[state.game,state.team,state.day,state.timeSlot,state.market,state.side,state.move,state.oddsType].filter(v=>v!=='All').length+[state.minEdge,state.minConf].filter(Boolean).length+(state.heat?1:0)}
function syncFilterUI(){
  renderSportTabs();
  $('#sportFilterAdvanced').value=state.sport;$('#gameFilterAdvanced').value=state.game;$('#teamFilterAdvanced').value=state.team;$('#dayFilterAdvanced').value=state.day;$('#timeFilterAdvanced').value=state.timeSlot;$('#propFilterAdvanced').value=state.market;$('#sideFilterAdvanced').value=state.side;$('#heatFilterAdvanced').value=state.heat||'All';$('#moveFilterAdvanced').value=state.move;$('#edgeFilterAdvanced').value=String(state.minEdge);$('#confidenceFilterAdvanced').value=String(state.minConf);$('#oddsFilterAdvanced').value=state.oddsType;$('#sortFilterAdvanced').value=state.sort;$('#marketFilter').value=state.market;$('#sortFilter').value=state.sort;
  $$('.sport-tab').forEach(tab=>tab.classList.toggle('active',tab.dataset.sport===state.boardSport));
  const count=props.filter(matchesCoreFilters).length,active=activeFilterTotal(),parts=[LEAGUE,state.day==='All'?'Any day':dayLabel(state.day),state.game==='All'?'All games':state.game,state.market==='All'?'All props':state.market];
  $('#filterSummary').textContent=parts.join(' · ');$('#filterMatchCount').textContent=`${count} match${count===1?'':'es'}`;$('#activeFilterCount').textContent=`${active} active`;$('#activeFilterCount').classList.toggle('has-filters',active>0);
}
function filtersChanged(){parlayFeeds.forEach(feed=>feed.length=0);parlaySignatures.forEach(set=>set.clear());parlayRecentLegs.forEach(set=>set.clear());mixerCandidateCache.clear();mixerSelection=null;if((document.body.dataset.mobilePage==='generator'||innerWidth>720)&&(mixerSetup||initializedPages.has('generator')))generateMixer(false);render()}
function setupAdvancedFilters(){
  refreshFilterCatalog();
  const bindings={sportFilterAdvanced:['sport',false],gameFilterAdvanced:['game',false],teamFilterAdvanced:['team',false],dayFilterAdvanced:['day',false],timeFilterAdvanced:['timeSlot',false],propFilterAdvanced:['market',false],sideFilterAdvanced:['side',false],heatFilterAdvanced:['heat',false],moveFilterAdvanced:['move',false],edgeFilterAdvanced:['minEdge',true],confidenceFilterAdvanced:['minConf',true],oddsFilterAdvanced:['oddsType',false],sortFilterAdvanced:['sort',false]};
  Object.entries(bindings).forEach(([id,[key,numeric]])=>{$(`#${id}`).onchange=async e=>{state[key]=numeric?+e.target.value:(key==='heat'&&e.target.value==='All'?null:e.target.value);if(key==='sport'||key==='day')refreshDependentOptions();if(key==='heat')state.high=false;filtersChanged();if(key==='game'||key==='team'||key==='day'){await loadSelectedFutureGame()}}});
  $('#resetAdvancedFilters').onclick=()=>{Object.assign(state,{sport:LEAGUE,game:'All',team:'All',day:'All',timeSlot:'All',market:'All',side:'All',move:'All',minEdge:0,minConf:0,oddsType:'All',sort:'edge',heat:null,high:false});$('#highEdgeBtn').classList.remove('active');refreshDependentOptions();filtersChanged()};
}
$$('[data-parlay-level]').forEach(button=>button.onclick=()=>{activeParlaySection=+button.dataset.parlayLevel;renderParlays();$('#parlayLab').scrollIntoView({behavior:'smooth',block:'start'})});
$$('[data-tier-filter]').forEach(b=>b.onclick=()=>{state.heat=state.heat===b.dataset.tierFilter?null:b.dataset.tierFilter;state.high=false;$('#highEdgeBtn').classList.remove('active');filtersChanged()});
$('#marketFilter').onchange=e=>{state.market=e.target.value;propRenderLimit=24;filtersChanged()};$('#sortFilter').onchange=e=>{state.sort=e.target.value;propRenderLimit=24;render()};$('#highEdgeBtn').onclick=e=>{state.high=!state.high;state.heat=null;e.currentTarget.classList.toggle('active');propRenderLimit=24;filtersChanged()};
function setView(view){state.view=view;$$('[data-view]').forEach(x=>x.classList.toggle('active',x.dataset.view===view));render()}
function canvasRoundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
const canvasImage=src=>new Promise(resolve=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>resolve(null);image.src=src});
async function createParlayShareImage(){const decimal=state.slip.reduce((total,leg)=>total*americanToDecimal(leg.odds),1),combined=decimalToAmerican(decimal),wager=Math.max(0,+$('#wager').value||0),width=1080,height=500+state.slip.length*116,canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;const ctx=canvas.getContext('2d'),background=ctx.createLinearGradient(0,0,width,height);background.addColorStop(0,'#071a3d');background.addColorStop(.55,'#030b20');background.addColorStop(1,'#08183a');ctx.fillStyle=background;ctx.fillRect(0,0,width,height);ctx.strokeStyle='rgba(40,135,255,.13)';ctx.lineWidth=1;for(let x=0;x<width;x+=54){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,height);ctx.stroke()}for(let y=0;y<height;y+=54){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(width,y);ctx.stroke()}const glow=ctx.createRadialGradient(820,70,10,820,70,430);glow.addColorStop(0,'rgba(0,177,255,.28)');glow.addColorStop(1,'rgba(0,95,255,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);const logo=await canvasImage('/logo.png');if(logo)ctx.drawImage(logo,58,52,58*logo.naturalWidth/logo.naturalHeight,58);ctx.fillStyle='#64d8ff';ctx.font='700 25px DM Sans, sans-serif';ctx.textAlign='right';ctx.fillText(`${state.slip.length}-LEG PARLAY`,1018,80);ctx.fillStyle='#829bc4';ctx.font='600 19px DM Sans, sans-serif';ctx.fillText('BETTHISGUY.COM',1018,112);ctx.textAlign='left';ctx.fillStyle='#f5f9ff';ctx.font='700 52px Space Grotesk, sans-serif';ctx.fillText('PARLAY SLIP',58,188);ctx.fillStyle='#ff9257';ctx.font='700 23px DM Sans, sans-serif';ctx.fillText('Prices at time of sharing. Odds change.',60,226);let y=270;state.slip.forEach((leg,index)=>{canvasRoundRect(ctx,58,y,964,92,18);ctx.fillStyle='rgba(12,31,68,.92)';ctx.fill();ctx.strokeStyle=index%2?'#245793':'#178dd7';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#48d3ff';ctx.font='700 25px Space Grotesk, sans-serif';ctx.fillText(String(index+1).padStart(2,'0'),82,y+55);ctx.fillStyle='#f4f8ff';ctx.font='700 27px DM Sans, sans-serif';ctx.fillText(leg.p.player,142,y+38);ctx.fillStyle='#91a8ca';ctx.font='500 19px DM Sans, sans-serif';const detail=`${leg.p.sport} · ${leg.p.market}`;ctx.fillText(detail.length>62?detail.slice(0,59)+'…':detail,142,y+68);ctx.textAlign='right';ctx.fillStyle='#f5f9ff';ctx.font='700 25px DM Sans, sans-serif';ctx.fillText(`${leg.side} ${leg.p.line}`,990,y+38);ctx.fillStyle='#54d7ff';ctx.font='700 23px DM Sans, sans-serif';ctx.fillText(formatOdds(leg.odds),990,y+69);ctx.textAlign='left';y+=116});canvasRoundRect(ctx,58,y+14,964,146,22);const summary=ctx.createLinearGradient(58,y,1022,y);summary.addColorStop(0,'rgba(26,97,223,.5)');summary.addColorStop(1,'rgba(0,199,234,.18)');ctx.fillStyle=summary;ctx.fill();ctx.strokeStyle='#278fff';ctx.stroke();ctx.fillStyle='#87a0c8';ctx.font='700 18px DM Sans, sans-serif';ctx.fillText('COMBINED ODDS',88,y+57);ctx.fillText('WAGER',430,y+57);ctx.fillText('POTENTIAL PAYOUT',690,y+57);ctx.fillStyle='#ffffff';ctx.font='700 38px Space Grotesk, sans-serif';ctx.fillText(formatOddsPretty(combined),88,y+107);ctx.fillText(`$${wager.toFixed(2)}`,430,y+107);ctx.fillStyle='#5fe0ff';ctx.fillText(formatMoney(wager*decimal),690,y+107);ctx.fillStyle='#758db3';ctx.font='500 17px DM Sans, sans-serif';ctx.fillText('Verify every line at your licensed sportsbook · 21+ where legal · Play responsibly',58,height-40);ctx.textAlign='right';ctx.fillStyle='#4ecfff';ctx.font='700 18px DM Sans, sans-serif';ctx.fillText('BETTHISGUY',1022,height-40);return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(new File([blob],`bet-this-guy-parlay-${Date.now()}.jpg`,{type:'image/jpeg',lastModified:Date.now()})):reject(new Error('Image could not be created.')),'image/jpeg',.92))}
function shareCardTrim(value,max){const text=String(value||'');return text.length>max?`${text.slice(0,max-1)}…`:text}
createParlayShareImage=async function(){
  const decimal=state.slip.reduce((total,leg)=>total*americanToDecimal(leg.odds),1),combined=decimalToAmerican(decimal),wager=Math.max(0,+$('#wager').value||0),width=1080,rowHeight=116,height=520+state.slip.length*rowHeight,canvas=document.createElement('canvas');
  canvas.width=width;canvas.height=height;
  const ctx=canvas.getContext('2d'),background=ctx.createLinearGradient(0,0,width,height);
  background.addColorStop(0,'#061b43');background.addColorStop(.52,'#040d24');background.addColorStop(1,'#071b3b');ctx.fillStyle=background;ctx.fillRect(0,0,width,height);
  ctx.strokeStyle='rgba(48,143,232,.13)';ctx.lineWidth=1;for(let x=0;x<width;x+=54){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,height);ctx.stroke()}for(let y=0;y<height;y+=54){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(width,y);ctx.stroke()}
  const glow=ctx.createRadialGradient(870,35,12,870,35,470);glow.addColorStop(0,'rgba(0,206,255,.3)');glow.addColorStop(1,'rgba(0,91,255,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
  const logo=await canvasImage('/logo.png');if(logo)ctx.drawImage(logo,58,60,72*logo.naturalWidth/logo.naturalHeight,72);
  ctx.textAlign='right';ctx.fillStyle='#6be2ff';ctx.font='800 25px DM Sans, sans-serif';ctx.fillText(`${state.slip.length}-LEG PARLAY`,1022,62);ctx.fillStyle='#a1b7d7';ctx.font='700 18px DM Sans, sans-serif';ctx.fillText('BETTHISGUY.COM',1022,93);
  ctx.textAlign='left';ctx.fillStyle='#f7fbff';ctx.font='800 42px Space Grotesk, sans-serif';ctx.fillText("THIS ONE'S GOING TO BE DIFFERENT...",58,221);
  let y=270;state.slip.forEach((leg,index)=>{canvasRoundRect(ctx,58,y,964,88,18);ctx.fillStyle='rgba(9,28,63,.94)';ctx.fill();ctx.strokeStyle=index%2?'#285e9e':'#1ca6e8';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.arc(99,y+44,25,0,Math.PI*2);ctx.fillStyle='#0d69b5';ctx.fill();ctx.fillStyle='#8eeaff';ctx.font='800 20px Space Grotesk, sans-serif';ctx.textAlign='center';ctx.fillText(String(index+1).padStart(2,'0'),99,y+51);ctx.textAlign='left';ctx.fillStyle='#f4f8ff';ctx.font='800 24px DM Sans, sans-serif';ctx.fillText(shareCardTrim(leg.p.player,43),145,y+37);ctx.fillStyle='#9db4d4';ctx.font='600 18px DM Sans, sans-serif';const detail=`${leg.p.sport} · ${leg.p.market}`;ctx.fillText(shareCardTrim(detail,53),145,y+66);ctx.textAlign='right';ctx.fillStyle='#f8fbff';ctx.font='800 23px DM Sans, sans-serif';ctx.fillText(`${leg.side} ${leg.p.line}`,990,y+37);ctx.fillStyle='#59dcff';ctx.font='800 22px DM Sans, sans-serif';ctx.fillText(formatOdds(leg.odds),990,y+67);ctx.textAlign='left';y+=rowHeight});
  canvasRoundRect(ctx,58,y+12,964,140,22);const summary=ctx.createLinearGradient(58,y,1022,y);summary.addColorStop(0,'rgba(24,91,207,.62)');summary.addColorStop(1,'rgba(0,196,228,.2)');ctx.fillStyle=summary;ctx.fill();ctx.strokeStyle='#2d9bff';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#91a8cc';ctx.font='800 18px DM Sans, sans-serif';ctx.fillText('COMBINED ODDS',88,y+56);ctx.fillText('WAGER',430,y+56);ctx.fillText('POTENTIAL PAYOUT',690,y+56);ctx.fillStyle='#fff';ctx.font='800 39px Space Grotesk, sans-serif';ctx.fillText(formatOddsPretty(combined),88,y+108);ctx.fillText(`$${wager.toFixed(2)}`,430,y+108);ctx.fillStyle='#65e3ff';ctx.fillText(formatMoney(wager*decimal),690,y+108);
  ctx.fillStyle='#8098bd';ctx.font='600 17px DM Sans, sans-serif';ctx.textAlign='left';ctx.fillText('Play responsibly · 21+ where legal',58,height-36);ctx.textAlign='right';ctx.fillStyle='#56d9ff';ctx.font='800 20px DM Sans, sans-serif';ctx.fillText('BETTHISGUY.COM',1022,height-36);ctx.textAlign='left';
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(new File([blob],`bet-this-guy-parlay-${Date.now()}.jpg`,{type:'image/jpeg',lastModified:Date.now()})):reject(new Error('Image could not be created.')),'image/jpeg',.92))
}
let preparedShareFile=null,preparedShareKey='',sharePrepareTimer=0;
const shareCardKey=()=>JSON.stringify({legs:state.slip.map(leg=>[leg.key,leg.odds]),wager:$('#wager').value,theme:preferences.shareTheme});
function setShareButton(state='ready'){const button=$('#shareParlay');if(!button)return;const copy={ready:['Share this parlay','Send a screenshot and link'],preparing:['Building your screenshot…','Almost ready to send.'],error:['Sharing unavailable here','Try again from Safari.']}[state]||['Share this parlay','Send a screenshot and link'];button.dataset.shareState=state;button.disabled=state==='preparing';button.innerHTML=`<span class="share-icon" aria-hidden="true">${state==='preparing'?'◌':state==='error'?'!':icon('share')}</span><span class="share-copy"><strong>${copy[0]}</strong><small>${copy[1]}</small></span><span class="share-typing" aria-hidden="true"><i></i><i></i><i></i></span>`}
async function prepareShareCard(){if(!state.slip.length)return;const key=shareCardKey(),generated=await createParlayShareImage(),bytes=await generated.arrayBuffer(),file=new File([bytes],generated.name,{type:'image/jpeg',lastModified:Date.now()});if(key!==shareCardKey())return scheduleShareCard();preparedShareFile=file;preparedShareKey=key;setShareButton('ready')}
function scheduleShareCard(){if(preparedShareFile&&preparedShareKey===shareCardKey())return;clearTimeout(sharePrepareTimer);preparedShareFile=null;preparedShareKey='';if(!$('#shareParlay')||!state.slip.length)return;setShareButton('preparing');sharePrepareTimer=setTimeout(()=>prepareShareCard().catch(()=>setShareButton('ready')),80)}
$$('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));$('#clearSlip').onclick=()=>{state.slip=[];render()};$('#wager').oninput=calcParlay;$('#shareParlay').onclick=async()=>{if(!state.slip.length||!preparedShareFile||preparedShareKey!==shareCardKey())return scheduleShareCard();const shareData={files:[preparedShareFile],title:'Bet This Guy Parlay',text:'This one’s going to be different…\nBuild More @ BetThisGuy.com'};try{if(!navigator.share||navigator.canShare&&!navigator.canShare({files:[preparedShareFile]}))throw new Error('Sharing unavailable');await navigator.share(shareData)}catch(error){if(error?.name!=='AbortError'){setShareButton('error');setTimeout(()=>setShareButton('ready'),1800)}}};
$$('[data-view]').forEach(b=>b.onclick=()=>{setView(b.dataset.view);$$('.desktop-nav [data-view],.desktop-nav [data-nav-target]').forEach(item=>item.classList.toggle('active',item===b))});
function jumpDesktopPage(page){const target=page==='generator'?'parlayMixer':'parlayLab';$$('.desktop-nav [data-view],.desktop-nav [data-nav-target]').forEach(item=>item.classList.toggle('active',item.dataset.navTarget===page));state.view='board';render();document.getElementById(target)?.scrollIntoView({behavior:'smooth',block:'start'})}
$$('[data-nav-target]').forEach(b=>b.onclick=()=>jumpDesktopPage(b.dataset.navTarget));
$('#clearSlip').onclick=()=>{state.slip=[];preparedShareFile=null;preparedShareKey='';saveAppSession();renderSlip();render()};
const createClassicParlayShareImage=createParlayShareImage;
// Share images use one brand look (the orange and purple themes were retired).
// Settings: one page of grouped rows. Every change saves the moment it's
// made (this device, and the account when signed in); the board refreshes
// when the sheet closes if anything that shapes it changed.
const SETTINGS_BOOKS=[['DraftKings','#53d337'],['FanDuel','#1493ff'],['BetMGM','#c5a562'],['Caesars','#c9a14a'],['Fanatics','#e31b23'],['BetRivers','#1b4fa0'],['theScore Bet','#ff6a13'],['Hard Rock Bet','#a259ff']];
let settingsDirty=false,savedFlash=null;
function updateBookCount(){const picked=[...($('#bookPreferences')?.querySelectorAll('input:checked')||[])].map(i=>i.value),el=$('#bookCount');if(el)el.textContent=picked.length?(picked.length<=2?picked.join(', '):`${picked.slice(0,2).join(', ')} +${picked.length-2} more`):'All books'}
function syncWeeklyLimitControl(){const on=$('#weeklyLimitOn')?.checked,row=$('#weeklyBudgetRow');if(row)row.hidden=!on}
function paintSegments(){const v=window.BTGPriceView?.view?.()||'odds',t=themeMode();$$('#stView [data-st-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.stView===v)));$$('#stTheme [data-st-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.stTheme===t)))}
function paintAccount(){const signed=window.BTGAuth?.isSignedIn?.(),email=window.BTGAuth?.email?.()||'';$('#stAccountLabel').textContent=signed?(email||'Your account'):'Sign in or create a free account';$('#stAccountSub').textContent=signed?'Signed in. Your settings follow you.':'Sync your picks and settings across devices';$('#stEmailSub').textContent=signed?'Set in your account':'No account needed'}
function openSettings(){$('#bookPreferences').innerHTML=SETTINGS_BOOKS.map(([book,color])=>`<label class="st-row st-book"><span class="st-text"><span class="st-label"><i class="st-dot" style="background:${color}" aria-hidden="true"></i>${book}</span></span><input class="st-switch" type="checkbox" role="switch" value="${book}" ${preferences.books.some(saved=>normalizeBookName(saved)===normalizeBookName(book))?'checked':''}/></label>`).join('');$('#riskPreference').value=preferences.risk;$('#typicalWager').value=preferences.typicalWager;if($('#parlayWager')){$('#parlayWager').value=preferences.parlayWager>0?preferences.parlayWager:'';$('#parlayWager').placeholder=String(Math.round(wagerStake()/4*100)/100)}$('#maxParlayLegs').value=String([4,6,8,10].reduce((a,b)=>Math.abs(b-preferences.maxParlayLegs)<Math.abs(a-preferences.maxParlayLegs)?b:a));$('#weeklyBudget').value=preferences.weeklyBudget||100;$('#weeklyLimitOn').checked=!preferences.noWeeklyLimit;$('#bookPings').checked=preferences.bookPings!==false;syncWeeklyLimitControl();updateBookCount();paintSegments();paintAccount();$('#settingsSaveStatus').textContent='Changes save automatically';$('#settingsSaveStatus').classList.remove('st-saved');$('.st-body')?.scrollTo({top:0});$('#settingsDialog').showModal()}
async function commitSettings(){preferences={...preferences,books:[...$('#bookPreferences').querySelectorAll('input:checked')].map(input=>input.value),risk:$('#riskPreference').value,typicalWager:Math.max(0,+$('#typicalWager').value||0),parlayWager:$('#parlayWager')&&+$('#parlayWager').value>0?+$('#parlayWager').value:null,maxParlayLegs:Math.max(2,Math.min(10,+$('#maxParlayLegs').value||8)),weeklyBudget:Math.max(0,+$('#weeklyBudget').value||0),noWeeklyLimit:!$('#weeklyLimitOn').checked,bookPings:$('#bookPings').checked};try{localStorage.setItem('bet-this-guy-preferences',JSON.stringify(preferences))}catch{}settingsDirty=true;window.BTGSyncAlertBooks?.();const status=$('#settingsSaveStatus');status.textContent=window.BTGAuth?.isSignedIn()?'Saved to your account ✓':'Saved on this device ✓';status.classList.add('st-saved');clearTimeout(savedFlash);savedFlash=setTimeout(()=>status.classList.remove('st-saved'),1800);if(window.BTGAuth?.isSignedIn())await savePreferences()?.catch?.(()=>{})}
$('#settingsBtn').onclick=openSettings;
$('#settingsDialog').addEventListener('change',event=>{const t=event.target;if(t.closest('#alertKinds')&&t.id!=='bookPings')return;if(t.closest('[data-pm-state]')||t.matches('[data-pm-state]'))return;if(t.id==='weeklyLimitOn')syncWeeklyLimitControl();if(t.closest('#bookPreferences'))updateBookCount();commitSettings()});
$('#stView')?.addEventListener('click',e=>{const b=e.target.closest('[data-st-view]');if(!b)return;window.BTGPriceView?.set?.(b.dataset.stView);paintSegments()});
$('#stTheme')?.addEventListener('click',e=>{const b=e.target.closest('[data-st-theme]');if(!b)return;setTheme(b.dataset.stTheme);paintSegments()});
$('#stAccount').onclick=()=>{$('#settingsDialog').close();window.BTGAuth?.open?.(window.BTGAuth?.hasAccount?.()?'account':'signup')};
// Email alerts: signed-in people manage them in the account; everyone else signs up with just an address.
$('#stEmail').onclick=()=>{$('#settingsDialog').close();if(window.BTGAuth?.isSignedIn?.()||!window.BTGEmailSub)window.BTGAuth?.open?.(window.BTGAuth?.hasAccount?.()?'account':'signup');else window.BTGEmailSub.open('settings')};

$('#settingsDone').onclick=()=>$('#settingsDialog').close();
$('#settingsDialog').addEventListener('close',async()=>{if(!settingsDirty)return;settingsDirty=false;$('#wager').value=state.slip.length>1&&state.slipMode==='parlay'?parlayStake():preferences.typicalWager;try{window.BTGRefreshStakes?.();document.dispatchEvent(new Event('btg:stake'))}catch{}$('#legsSlider').max=preferences.maxParlayLegs;$('#legsSlider').value=Math.min(+$('#legsSlider').value,preferences.maxParlayLegs);$('#maxLegLabel').textContent=`${preferences.maxParlayLegs} legs`;mixerCandidateCache.clear();parlayFeeds.forEach(feed=>feed.length=0);calcParlay();await loadLiveProps(true);render()});

const parlayUiCacheKey='bet-this-guy-parlay-ui-v3';
function saveParlayUiCache(){try{localStorage.setItem(parlayUiCacheKey,JSON.stringify({at:Date.now(),filters:parlayFilterKey(),feeds:parlayFeeds,mixer:mixerSelection,mixerSize:+$('#legsSlider').value,mixerTarget:targetOddsFromSlider()}))}catch{}}
function restoreParlayUiCache(){try{const cached=JSON.parse(localStorage.getItem(parlayUiCacheKey)||'null');if(!cached?.at||Date.now()-cached.at>600000||cached.filters!==parlayFilterKey())return;if(Array.isArray(cached.feeds))cached.feeds.forEach((feed,index)=>{if(Array.isArray(feed)&&parlayFeeds[index])parlayFeeds[index].push(...feed.filter(parlayMatchesFilters).filter(r=>r.legs.every(premadeEligible)))});if(parlayMatchesFilters(cached.mixer)&&cached.mixerSize===+$('#legsSlider').value&&cached.mixerTarget===targetOddsFromSlider()){mixerSelection=cached.mixer;mixerComboKey=cached.mixer.key||''}}catch{}}
restoreParlayUiCache();
const refreshParlaysCacheBase=refreshParlays;
refreshParlays=function(...args){const result=refreshParlaysCacheBase(...args);saveParlayUiCache();return result};
const generateMixerCacheBase=generateMixer;
generateMixer=function(...args){const result=generateMixerCacheBase(...args);saveParlayUiCache();return result};
const scheduleUiTask=callback=>requestAnimationFrame(()=>setTimeout(callback,0));
function activatePage(page){const first=!initializedPages.has(page);initializedPages.add(page);if(page==='live'){window.BTGLive?.renderCenter();return}if(page==='props'){state.view='board';if(props.length)render();return}if(page==='movement'){state.view='movement';render();return}if(page==='slip'){renderSlip();return}if(page==='generator'){if(!mixerSetup){mixerSetup=true;setupParlayMixer()}else if(!mixerSelection||!parlayMatchesFilters(mixerSelection))generateMixer(false);else renderMixer()}if(page==='parlays'&&(first||!parlayFeeds[activeParlaySection].length))renderParlays();if(first&&(page==='parlays'||page==='generator'))scheduleUiTask(()=>ensureParlayUniverse().catch(()=>{}))}
function showMobilePage(page,push=false){const valid=['props','slip','live'];if(!valid.includes(page))page='props';document.body.dataset.mobilePage=page;renderSportTabs();activatePage(page);scheduleMovementRefresh();$$('[data-page-link]').forEach(link=>link.classList.toggle('active',link.dataset.pageLink===page));window.BTGLive?.renderCenter();if(push){const url=new URL(location.href);url.searchParams.set('page',page);history.pushState({page},'',url)}window.scrollTo({top:0,behavior:'auto'})}
const mobileSwipePages=['props','slip'];
function mobileSwipeDestination(deltaX,deltaY,duration=0){const x=Math.abs(deltaX),y=Math.abs(deltaY),quick=duration<260&&x>=24;if(innerWidth>720||(x<38&&!quick)||x<=y*1.1||duration>1000)return null;const current=mobileSwipePages.indexOf(document.body.dataset.mobilePage),next=current+(deltaX<0?1:-1);return current>=0&&next>=0&&next<mobileSwipePages.length?mobileSwipePages[next]:null}
function mobileSwipeBlocked(target){return !!target?.closest?.('dialog,input,select,textarea,[contenteditable="true"],.game-tabs,.prop-sub-tabs,.parlay-level-tabs,.settings-tabs,.mobile-nav,.hits-row')}
function setupMobileSwipeNavigation(){let start=null,dragging=false;const surface=()=>document.querySelector('main'),clean=()=>{const main=surface();if(main){main.style.transition='';main.style.transform='';main.style.opacity=''}document.body.classList.remove('mobile-swipe-active');dragging=false},snapBack=()=>{const main=surface();if(!main)return clean();main.style.transition='transform 180ms cubic-bezier(.22,.8,.32,1),opacity 180ms ease';main.style.transform='translate3d(0,0,0)';main.style.opacity='1';setTimeout(clean,190)},finish=(page,deltaX)=>{const main=surface();if(!main||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){clean();if(page)showMobilePage(page,true);return}if(!page)return snapBack();const direction=deltaX<0?-1:1;main.style.transition='transform 170ms cubic-bezier(.4,0,1,1),opacity 170ms ease';main.style.transform=`translate3d(${direction*100}vw,0,0)`;main.style.opacity='.66';setTimeout(()=>{showMobilePage(page,true);main.style.transition='none';main.style.transform=`translate3d(${-direction*24}vw,0,0)`;main.style.opacity='.74';requestAnimationFrame(()=>{main.style.transition='transform 230ms cubic-bezier(.16,1,.3,1),opacity 210ms ease';main.style.transform='translate3d(0,0,0)';main.style.opacity='1';setTimeout(clean,240)})},170)};document.addEventListener('touchstart',event=>{if(innerWidth>720||event.touches.length!==1||mobileSwipeBlocked(event.target))return start=null;const touch=event.touches[0];if(touch.clientX<24||touch.clientX>innerWidth-24)return start=null;start={x:touch.clientX,y:touch.clientY,at:Date.now()};dragging=false},{passive:true});document.addEventListener('touchmove',event=>{if(!start||event.touches.length!==1)return;const touch=event.touches[0],deltaX=touch.clientX-start.x,deltaY=touch.clientY-start.y;if(!dragging){if(Math.abs(deltaX)<10&&Math.abs(deltaY)<10)return;if(Math.abs(deltaX)<=Math.abs(deltaY)*1.15){start=null;return}dragging=true;document.body.classList.add('mobile-swipe-active')}event.preventDefault();const current=mobileSwipePages.indexOf(document.body.dataset.mobilePage),atEdge=(deltaX>0&&current===0)||(deltaX<0&&current===mobileSwipePages.length-1),travel=Math.max(-innerWidth*.92,Math.min(innerWidth*.92,deltaX*(atEdge ? .18 : 1))),main=surface();if(main){main.style.transition='none';main.style.transform=`translate3d(${travel}px,0,0)`;main.style.opacity=String(1-Math.min(.22,Math.abs(travel)/innerWidth*.22))}},{passive:false});document.addEventListener('touchcancel',()=>{start=null;if(dragging)snapBack()},{passive:true});document.addEventListener('touchend',event=>{if(!start||event.changedTouches.length!==1){start=null;if(dragging)snapBack();return}const touch=event.changedTouches[0],deltaX=touch.clientX-start.x,deltaY=touch.clientY-start.y,page=mobileSwipeDestination(deltaX,deltaY,Date.now()-start.at);start=null;if(dragging)finish(page,deltaX)},{passive:true})}
function setupMobileSwipeNavigationV2(){let start=null,dragging=false,preview=null,previewPage='',previewDirection=0,originPage='',originScroll=0;const surface=()=>document.querySelector('main'),removePreview=()=>{preview?.remove();preview=null;previewPage='';previewDirection=0},clean=()=>{const main=surface();if(main){main.style.transition='';main.style.transform='';main.style.opacity='';main.style.boxShadow=''}removePreview();document.body.classList.remove('mobile-swipe-active');dragging=false},neighbor=deltaX=>{const current=mobileSwipePages.indexOf(originPage||document.body.dataset.mobilePage),next=current+(deltaX<0?1:-1);return current>=0&&next>=0&&next<mobileSwipePages.length?mobileSwipePages[next]:null},buildPreview=(page,direction)=>{if(!page||previewPage===page)return;removePreview();const main=surface();if(!main?.cloneNode)return;const current=originPage,scroll=originScroll;showMobilePage(page,false);const clone=surface().cloneNode(true);showMobilePage(current,false);window.scrollTo({top:scroll,behavior:'auto'});const host=document.createElement('div');host.className='mobile-swipe-preview';host.dataset.page=page;host.setAttribute('aria-hidden','true');clone.classList.add('mobile-swipe-preview-page');clone.setAttribute('aria-hidden','true');host.append(clone);document.body.append(host);preview=host;previewPage=page;previewDirection=direction;host.style.transform=`translate3d(${-direction*innerWidth}px,0,0)`},snapBack=()=>{const main=surface();if(!main)return clean();main.style.transition='transform 190ms cubic-bezier(.22,.8,.32,1),box-shadow 190ms ease';main.style.transform='translate3d(0,0,0)';main.style.boxShadow='none';if(preview){preview.style.transition='transform 190ms cubic-bezier(.22,.8,.32,1)';preview.style.transform=`translate3d(${-previewDirection*innerWidth}px,0,0)`}setTimeout(clean,200)},finish=(page,deltaX)=>{const main=surface();if(!main||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){clean();if(page)showMobilePage(page,true);return}if(!page)return snapBack();const direction=deltaX<0?-1:1;main.style.transition='transform 180ms cubic-bezier(.4,0,1,1),box-shadow 180ms ease';main.style.transform=`translate3d(${direction*100}vw,0,0)`;main.style.boxShadow='none';if(preview){preview.style.transition='transform 180ms cubic-bezier(.4,0,1,1)';preview.style.transform='translate3d(0,0,0)'}setTimeout(()=>{showMobilePage(page,true);main.style.transition='none';main.style.transform='translate3d(0,0,0)';main.style.boxShadow='none';clean()},185)};document.addEventListener('touchstart',event=>{if(innerWidth>720||event.touches.length!==1||mobileSwipeBlocked(event.target))return start=null;const touch=event.touches[0];if(touch.clientX<24||touch.clientX>innerWidth-24)return start=null;originPage=document.body.dataset.mobilePage;originScroll=window.scrollY;start={x:touch.clientX,y:touch.clientY,at:Date.now()};dragging=false},{passive:true});document.addEventListener('touchmove',event=>{if(!start||event.touches.length!==1)return;const touch=event.touches[0],deltaX=touch.clientX-start.x,deltaY=touch.clientY-start.y;if(!dragging){if(Math.abs(deltaX)<8&&Math.abs(deltaY)<8)return;if(Math.abs(deltaX)<=Math.abs(deltaY)*1.08){start=null;return}dragging=true;document.body.classList.add('mobile-swipe-active')}event.preventDefault();const direction=deltaX<0?-1:1,page=neighbor(deltaX);buildPreview(page,direction);const atEdge=!page,gain=atEdge ? .2 : 1.12,travel=Math.max(-innerWidth*.96,Math.min(innerWidth*.96,deltaX*gain)),main=surface();if(main){main.style.transition='none';main.style.transform=`translate3d(${travel}px,0,0)`;main.style.boxShadow=direction<0?'14px 0 28px rgba(0,0,0,.3)':'-14px 0 28px rgba(0,0,0,.3)'}if(preview)preview.style.transform=`translate3d(${travel-direction*innerWidth}px,0,0)`},{passive:false});document.addEventListener('touchcancel',()=>{start=null;if(dragging)snapBack()},{passive:true});document.addEventListener('touchend',event=>{if(!start||event.changedTouches.length!==1){start=null;if(dragging)snapBack();return}const touch=event.changedTouches[0],deltaX=touch.clientX-start.x,deltaY=touch.clientY-start.y,page=mobileSwipeDestination(deltaX,deltaY,Date.now()-start.at);start=null;if(dragging)finish(page,deltaX)},{passive:true})}
$$('[data-page-link]').forEach(link=>link.onclick=e=>{e.preventDefault();showMobilePage(link.dataset.pageLink,true)});addEventListener('popstate',()=>{if(innerWidth<=720)showMobilePage(new URLSearchParams(location.search).get('page')||'props')});showMobilePage(new URLSearchParams(location.search).get('page')||resumeSession?.mobilePage||'props');$('#themeBtn').onclick=()=>setTheme(document.body.classList.contains('light')?'dark':'light');$$('.dialog-close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
// Page swiping is off: a sideways swipe scrolls rows like Worth a look instead of switching tabs.
$('#feedBtn').onclick=()=>$('#feedDialog').showModal();$('#resetFeed').onclick=()=>{baseLiveProps=demoProps.filter(p=>p.sport==='NFL').map(p=>({...p,time:'Sample · no live game date',bookCount:4,oneSided:false,fairChance:+(Math.min(.99,americanProbability(recommendedOdds(p))+p.edge/100)*100).toFixed(1),bestBook:'Demo market'}));futurePropBoards.clear();rebuildPropBoard();setFeedStatus('demo','NFL demo feed');$('#feedDescription').textContent='You are viewing a sample NFL board. Refresh live lines whenever you are ready.';$('#feedMessage').textContent='NFL demo board restored.';refreshFilterCatalog();filtersChanged()};$('#saveFeed').onclick=async()=>{await Promise.all([loadLiveProps(true),loadFutureSchedule(true)])};
function isFirstTouchdownMarket(p){return /first\s+(?:team\s+)?touchdown|first\s+(?:team\s+)?td/i.test(p.market)}
const propMetricFromBoxScore=propMetric;
propMetric=function(p,row){return isFirstTouchdownMarket(p)?{label:'First TD',value:null}:propMetricFromBoxScore(p,row)};
const playerFactFromBoxScore=playerFact;
playerFact=async function(p){if(isFirstTouchdownMarket(p))return`First-touchdown history requires play-by-play scoring order, which the connected box-score feed does not verify. ${p.player} is currently priced at ${formatOdds(recommendedOdds(p))}.`;return playerFactFromBoxScore(p)};
const hydrateHitProfileFromBoxScore=hydrateHitProfile;
hydrateHitProfile=async function(host,p){if(isFirstTouchdownMarket(p)){host.querySelector('strong').textContent='First TD history';host.querySelector('span').textContent='Scoring order is not available from the connected stats feed.';host.querySelector('i').className='';return}return hydrateHitProfileFromBoxScore(host,p)};
const renderPlayerProfileFromBoxScore=renderPlayerProfile;
renderPlayerProfile=function(p,payload){if(!isFirstTouchdownMarket(p))return renderPlayerProfileFromBoxScore(p,payload);const player=payload.player||{},team=player.team?.full_name||player.team?.name||player.team?.abbreviation||p.team.split(' · ')[0];$('#playerProfile').innerHTML=`<div class="player-profile-head"><div class="avatar">${htmlEscape(p.player.split(' ').map(part=>part[0]).join(''))}</div><div><p class="eyebrow">NFL · PLAYER INTELLIGENCE</p><h2>${htmlEscape(p.player)}</h2><span>${htmlEscape(team)}</span></div></div><div class="profile-line"><span>Current market</span><strong>${htmlEscape(p.market)} · ${formatOdds(recommendedOdds(p))}</strong><small data-game-time="${htmlEscape(gameName(p))}" data-kickoff="${htmlEscape(p.startsAt||'')}" data-default-time="${htmlEscape(p.time)}">${htmlEscape(p.time)}</small></div><div class="profile-empty"><strong>First-touchdown results are not graded from box scores.</strong><span>The connected feed reports total rushing and receiving touchdowns, but not the order in which touchdowns were scored. Showing anytime-touchdown results here would be misleading.</span></div><div class="profile-actions"><button class="primary" id="profileAdd">Add this first-touchdown bet to parlay</button><button class="profile-analysis" id="profileAnalysis">View price analysis</button></div><p class="profile-source">The displayed betting price is live. A play-by-play scoring feed is required for verified First TD history.</p>`;$('#profileAdd').onclick=()=>{toggleLeg(p,p.side);$('#playerDialog').close()};$('#profileAnalysis').onclick=()=>{$('#playerDialog').close();openDetail(p)}};
const alternateMarketBases={player_assists_alternate:'player_assists',player_field_goals_alternate:'player_field_goals',player_kicking_points_alternate:'player_kicking_points',player_pass_attempts_alternate:'player_pass_attempts',player_pass_completions_alternate:'player_pass_completions',player_pass_interceptions_alternate:'player_pass_interceptions',player_pass_longest_completion_alternate:'player_pass_longest_completion',player_pass_rush_yds_alternate:'player_pass_rush_yds',player_pass_rush_reception_tds_alternate:'player_pass_rush_reception_tds',player_pass_rush_reception_yds_alternate:'player_pass_rush_reception_yds',player_pass_tds_alternate:'player_pass_tds',player_pass_yds_alternate:'player_pass_yds',player_pats_alternate:'player_pats',player_receptions_alternate:'player_receptions',player_reception_longest_alternate:'player_reception_longest',player_reception_tds_alternate:'player_reception_tds',player_reception_yds_alternate:'player_reception_yds',player_rush_attempts_alternate:'player_rush_attempts',player_rush_longest_alternate:'player_rush_longest',player_rush_reception_tds_alternate:'player_rush_reception_tds',player_rush_reception_yds_alternate:'player_rush_reception_yds',player_rush_tds_alternate:'player_rush_tds',player_rush_yds_alternate:'player_rush_yds',player_sacks_alternate:'player_sacks',player_solo_tackles_alternate:'player_solo_tackles',player_tackles_assists_alternate:'player_tackles_assists'};
const renderPlayerProfileWithMatchup=renderPlayerProfile;
renderPlayerProfile=function(p,payload){renderPlayerProfileWithMatchup(p,payload);const host=$('#playerProfile');if(!host)return;const player=payload.player||{},target=((p.team.match(/(?:vs|@)\s+(.+)$/)||[])[1]||'').trim(),rows=(payload.stats||[]).map(row=>({row,date:statDate(row)})).sort((a,b)=>(b.date?.getTime()||0)-(a.date?.getTime()||0)),meetings=rows.filter(item=>target&&opponentLabel(item.row,player).toLowerCase().includes(target.toLowerCase())).slice(0,3);if(!meetings.length)return;const value=(row,...keys)=>{for(const key of keys){const n=BTGStats.number(row?.[key]);if(n!==null)return n}return null};const statLine=row=>{const parts=[],pass=value(row,'passing_yards','pass_yards'),rush=value(row,'rushing_yards','rush_yards'),rec=value(row,'receiving_yards','reception_yards'),receptions=value(row,'receptions','receiving_receptions'),touchdowns=value(row,'total_touchdowns','touchdowns','passing_touchdowns','rushing_touchdowns','receiving_touchdowns');if(pass!==null)parts.push(`Pass ${pass}`);if(rush!==null)parts.push(`Rush ${rush}`);if(rec!==null)parts.push(`Rec ${rec}${receptions!==null?` (${receptions})`:''}`);if(touchdowns!==null)parts.push(`TD ${touchdowns}`);return parts.join(' · ')||'Box-score detail unavailable'};const section=document.createElement('section');section.className='profile-matchup';section.innerHTML=`<div class="profile-matchup-head"><div><p class="eyebrow">MATCHUP HISTORY</p><h3>Last 3 vs ${htmlEscape(target)}</h3><span>Full box-score snapshot against this opponent</span></div><b>${meetings.length}/3 games found</b></div><div class="profile-matchup-list">${meetings.map(item=>`<div class="profile-matchup-row"><span><strong>${item.date?item.date.toLocaleDateString([],{month:'short',day:'numeric',year:'numeric'}):'Game'}</strong><small>${htmlEscape(opponentLabel(item.row,player))}${item.row?.game?.week?` · Week ${htmlEscape(item.row.game.week)}`:''}</small></span><b>${htmlEscape(statLine(item.row))}</b></div>`).join('')}</div>`;const anchor=host.querySelector('.profile-actions')||host.querySelector('.profile-source');if(anchor)anchor.before(section)};
Object.entries(alternateMarketBases).forEach(([alternate,base])=>marketLabels[alternate]=`Alternate ${marketLabels[base]||titleCase(base)}`);
Object.assign(marketLabels,{totals:'Game Total',alternate_totals:'Alternate Game Total',team_totals:'Team Total',alternate_team_totals:'Alternate Team Total'});
// Bet This Guy is player-prop-only for this release. Keep the labels available for a future Game Lines expansion, but never surface team/game totals in the current board or parlay pool.
delete marketLabels.totals;delete marketLabels.alternate_totals;delete marketLabels.team_totals;delete marketLabels.alternate_team_totals;
function normalizeExpandedMilestones(events){const supported=new Set(['player_tds_over']),out=[];for(const event of events){const groups=new Map();for(const bookmaker of event.bookmakers||[])for(const market of bookmaker.markets||[]){if(!supported.has(market.key))continue;for(const outcome of market.outcomes||[]){const raw=String(outcome.name||'').trim(),description=String(outcome.description||'').trim(),player=description||(!/^over$/i.test(raw)?raw:''),price=Number(outcome.price),line=Number.isFinite(Number(outcome.point))?Number(outcome.point):1.5;if(!player||!Number.isFinite(price))continue;const key=`${player}|${market.key}|${line}`,group=groups.get(key)||{player,marketKey:market.key,line,offers:[]};group.offers.push({price,book:bookmaker.title||titleCase(bookmaker.key)});groups.set(key,group)}}for(const group of groups.values()){const best=[...group.offers].sort((a,b)=>b.price-a.price)[0],fair=group.offers.reduce((sum,offer)=>sum+americanProbability(offer.price),0)/group.offers.length,edge=Math.max(.2,(fair-americanProbability(best.price))*100),startsAt=new Date(event.commence_time),live=startsAt.getTime()<=Date.now();out.push({sport:event.sport_label||'NFL',player:group.player,team:`${event.away_team||'Away'} · @ ${event.home_team||'Home'}`,market:group.line>=1.5?'Multiple Touchdowns':'Touchdowns',line:group.line,open:group.line,side:'Over',over:best.price,under:null,edge:+Math.min(edge,12).toFixed(1),conf:Math.round(Math.min(78,52+edge*3)),time:formatGameTime(startsAt,live),startsAt:Number.isNaN(startsAt.getTime())?null:startsAt.toISOString(),note:`Best multi-touchdown price at ${best.book}`,trend:[group.line,group.line,group.line,group.line],eventID:event.eventID||event.id,live,oneSided:true,bookCount:new Set(group.offers.map(offer=>offer.book)).size,fairChance:+(fair*100).toFixed(1),bestBook:best.book})}}return out}
function normalizeExpandedTotals(events){const supported=new Set(['totals','alternate_totals','team_totals','alternate_team_totals']),out=[];for(const event of events){const groups=new Map();for(const bookmaker of event.bookmakers||[])for(const market of bookmaker.markets||[]){if(!supported.has(market.key))continue;for(const outcome of market.outcomes||[]){const side=String(outcome.name||'').toLowerCase(),line=Number(outcome.point),price=Number(outcome.price);if(!['over','under'].includes(side)||!Number.isFinite(line)||!Number.isFinite(price))continue;const description=String(outcome.description||'').trim(),player=description||`${event.away_team||'Away'} @ ${event.home_team||'Home'}`,key=`${player}|${market.key}|${line}`,group=groups.get(key)||{player,marketKey:market.key,line,over:[],under:[],byBook:new Map()};const offer={price,book:bookmaker.title||titleCase(bookmaker.key)};group[side].push(offer);const pair=group.byBook.get(bookmaker.key)||{};pair[side]=price;group.byBook.set(bookmaker.key,pair);groups.set(key,group)}}for(const group of groups.values()){const paired=[...group.byBook.values()].filter(pair=>Number.isFinite(pair.over)&&Number.isFinite(pair.under));if(!paired.length||!group.over.length||!group.under.length)continue;const fair=paired.map(pair=>{const over=americanProbability(pair.over),under=americanProbability(pair.under),total=over+under;return{over:over/total,under:under/total}}),fairOver=fair.reduce((sum,p)=>sum+p.over,0)/fair.length,fairUnder=fair.reduce((sum,p)=>sum+p.under,0)/fair.length,bestOver=[...group.over].sort((a,b)=>b.price-a.price)[0],bestUnder=[...group.under].sort((a,b)=>b.price-a.price)[0],overEdge=(fairOver-americanProbability(bestOver.price))*100,underEdge=(fairUnder-americanProbability(bestUnder.price))*100,side=overEdge>=underEdge?'Over':'Under',edge=Math.max(.2,overEdge,underEdge),chosen=side==='Over'?bestOver:bestUnder,startsAt=new Date(event.commence_time),live=startsAt.getTime()<=Date.now();if(edge>20)continue;out.push({sport:event.sport_label||'NFL',player:group.player,team:`${event.away_team||'Away'} · @ ${event.home_team||'Home'}`,market:marketLabels[group.marketKey],line:group.line,open:group.line,side,over:bestOver.price,under:bestUnder.price,edge:+edge.toFixed(1),conf:Math.round(Math.min(84,52+edge*3)),time:formatGameTime(startsAt,live),startsAt:Number.isNaN(startsAt.getTime())?null:startsAt.toISOString(),note:`Best total at ${chosen.book} vs no-vig consensus`,trend:[group.line,group.line,group.line,group.line],eventID:event.eventID||event.id,live,teamMarket:true,bookCount:paired.length,oneSided:false,fairChance:+((side==='Over'?fairOver:fairUnder)*100).toFixed(1),bestBook:chosen.book})}}return out}
normalizeExpandedTotals=()=>[];
const normalizeExpandedBase=normalizeLiveProps;
normalizeLiveProps=function(payload){const base=normalizeExpandedBase(payload),events=Array.isArray(payload?.data)?payload.data:[],expanded=[...normalizeExpandedMilestones(events),...normalizeExpandedTotals(events)],seen=new Set(base.map(p=>`${p.eventID}|${p.player}|${p.market}|${p.line}|${p.side}`));return [...base,...expanded.filter(p=>!seen.has(`${p.eventID}|${p.player}|${p.market}|${p.line}|${p.side}`))].sort((a,b)=>b.edge-a.edge)};
const hydrateExpandedBase=hydrateHitProfile;
hydrateHitProfile=async function(host,p){if(p.teamMarket){host.querySelector('strong').textContent='Game market';host.querySelector('span').textContent='Live multi-book total—player history does not apply.';host.querySelector('i').className='';return}return hydrateExpandedBase(host,p)};
const bindExpandedBase=bindCards;
bindCards=function(){bindExpandedBase();$$('.prop-card').forEach(card=>{const prop=props.find(item=>item.id===+card.dataset.id);if(!prop)return;const pick=card.querySelector('.mockup-pick'),odds=pick?.querySelector('b');if(pick){const selected=state.slip.some(leg=>savedPropKey(leg.p)===savedPropKey(prop)&&leg.side===prop.side);odds?.classList.toggle('selected-odds',selected);pick.setAttribute('role','button');pick.setAttribute('tabindex','0');pick.setAttribute('aria-label',`${selected?'Remove':'Add'} ${prop.side} ${prop.line} ${prop.market} for ${prop.player}`);pick.onclick=event=>{event.stopPropagation();toggleLeg(prop,prop.side)};pick.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();event.stopPropagation();toggleLeg(prop,prop.side)}}}if(!prop.teamMarket)return;const player=card.querySelector('.player');player.onclick=()=>openDetail(prop);player.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openDetail(prop)}}})};
const openParlayLegExpandedBase=openParlayLegPlayer;
openParlayLegPlayer=function(p,r){if(!p.teamMarket)return openParlayLegExpandedBase(p,r);$('#parlayDetailDialog').close();openDetail(p)};
let parlayWarmupScheduled=false;
// Nov 5 (Tim): every game's full prop list (about 180KB) loads only once someone
// opens the board, searches, filters or builds a parlay, not on every visit.
let parlayWarmupWanted=false;
function wantParlayWarmup(){if(parlayWarmupWanted)return;parlayWarmupWanted=true;scheduleParlayWarmup()}
if(typeof document.addEventListener==='function'){
  const needAll=e=>{if(!parlayWarmupWanted&&e.target?.closest?.('#boardBrowse,#propsSection,#playerSearch,#searchBtn,#searchPanel,[data-board-game],[data-page-link="generator"],[data-page-link="slip"],[data-slip-price],#slipBar,#officialNow,#pmPicksNow,#parlaysList,#heroBanner'))wantParlayWarmup()};
  document.addEventListener('click',needAll,true);document.addEventListener('focusin',needAll,true);
}
function scheduleParlayWarmup(){if(!parlayWarmupWanted&&document.body?.classList?.contains('board-collapsed'))return;if(parlayWarmupScheduled||parlayUniverseReady)return;parlayWarmupScheduled=true;const start=()=>ensureParlayUniverse().catch(()=>{});if('requestIdleCallback'in window)requestIdleCallback(start,{timeout:1600});else setTimeout(start,500)}
ensureParlayUniverse=async function(){if(parlayUniverseReady)return;if(parlayUniversePromise)return parlayUniversePromise;parlayUniversePromise=(async()=>{if(livePropsPromise)await livePropsPromise;if(!scheduleGames.length)await loadFutureSchedule();const now=Date.now(),horizon=now+7*86400000,loadedEvents=new Set([...baseLiveProps,...futurePropBoards.values()].flat().map(prop=>prop.eventID)),games=[...scheduleGames].filter(game=>{const starts=new Date(game.status?.startsAt).getTime();return game.leagueID===LEAGUE&&Number.isFinite(starts)&&starts>=now-14400000&&starts<=horizon&&!loadedEvents.has(game.eventID)&&!futurePropBoards.has(game.eventID)}).sort((a,b)=>new Date(a.status?.startsAt)-new Date(b.status?.startsAt));if(games.length){$('#feedMessage').textContent=`Warming ${games.length} remaining NFL game boards in the background…`;for(let index=0;index<games.length;index+=2){await Promise.all(games.slice(index,index+2).map(game=>loadBoardGame(game,false)));await new Promise(resolve=>setTimeout(resolve,0));rebuildPropBoard();$('#feedMessage').textContent=`NFL pool ${Math.min(index+2,games.length)} of ${games.length} background boards checked…`}}rebuildPropBoard();mixerCandidateCache.clear();parlayFeeds.forEach(feed=>feed.length=0);parlaySignatures.forEach(set=>set.clear());refreshFilterCatalog();parlayUniverseReady=true;const covered=new Set(props.map(prop=>prop.eventID)).size,scheduled=scheduleGames.filter(game=>{const starts=new Date(game.status?.startsAt).getTime();return game.leagueID===LEAGUE&&Number.isFinite(starts)&&starts>=now-14400000&&starts<=horizon}).length;$('#feedMessage').textContent=`${LEAGUE} board: ${props.length} props across ${covered} games${scheduled?` · ${Math.max(0,scheduled-covered)} scheduled games do not have odds posted yet`:''}.`;scheduleUiTask(()=>{filtersChanged();saveParlayUiCache()})})().finally(()=>{parlayUniversePromise=null});return parlayUniversePromise};
localStorage.removeItem('propedge-api');
$('#parlayMixer').before($('#advancedFilters'));
const compactCardBase=card;
const lineHistoryKey='btg-line-history-v1';
function propFreshnessLabel(){
  if(!feedUpdatedAt)return 'refresh pending';
  const age=Math.max(0,Date.now()-feedUpdatedAt.getTime()),minutes=Math.floor(age/60000);
  if(minutes<1)return 'just now';
  if(minutes<60)return `${minutes}m ago`;
  const hours=Math.floor(minutes/60);
  return `${hours}h ago`;
}
function propTrust(p){
  const age=feedUpdatedAt?Date.now()-feedUpdatedAt.getTime():Infinity;
  const books=Number(p.bookCount)||0;
  let key='cached',label='Cached market';
  if(feedMode==='demo'){key='demo';label='Demo data'}
  else if(feedMode==='live'&&age<15*60*1000&&books>=3){key='verified';label='Verified market'}
  else if(feedMode==='live'&&age<30*60*1000){key='limited';label='Limited market'}
  const market=String(p.market||'');
  const stats=/first touchdown|last touchdown/i.test(market)?'Order not verified':'Stats on tap';
  return {key,label,books:books?`${books} books`:'Coverage limited',freshness:propFreshnessLabel(),stats};
}
// Plain-language version of the card's market check, for visitors who don't bet.
function plainTrust(trust){
  const count=parseInt(trust.books,10),books=Number.isFinite(count)?`${count} sportsbook${count===1?'':'s'}`:'a few sportsbooks';
  const base=trust.key==='demo'?'Demo prices':trust.key==='verified'?`Checked ${books}`:trust.key==='limited'?`Only ${books} so far`:'Saved prices';
  return `${base} · ${trust.freshness}${trust.stats==='Order not verified'?' · Touchdown order isn’t verified':''}`;
}
function readLineHistory(){try{return JSON.parse(localStorage.getItem(lineHistoryKey)||'{}')||{}}catch{return{}}}
function saveLineHistory(history){try{localStorage.setItem(lineHistoryKey,JSON.stringify(history))}catch{}}
// Keep line changes and price changes together for the same player/game/market
// so the movement page can show how the market evolved over the week.
function lineSnapshotKey(p){return `${p.eventID||'demo'}|${p.player}|${p.market}|${p.side}`}
function attachLineSnapshots(list){return list.map(p=>({...p,lineMove:0,priceMove:0,lineHistory:[]}))}
const availabilityLabel=p=>{const value=String(p.availability||p.status||p.injuryStatus||'').trim();return value?value.replace(/_/g,' '):''};
card=function(p,rank=-1,featured=false){const movement=Math.abs(p.lineMove||0)>=.5?`<span class="line-move ${p.lineMove>0?'up':'down'}">${p.lineMove>0?'▲':'▼'} ${Math.abs(p.lineMove)} since last check</span>`:'',availability=availabilityLabel(p)?`<span class="availability-badge">${htmlEscape(availabilityLabel(p))}</span>`:'',trust=propTrust(p),evidence=`<div class="card-evidence"><div class="card-stats-link">Tap the odds to add to slip</div><div class="prop-trust ${trust.key}" title="${htmlEscape(trust.key==='verified'?'Fresh market supported by multiple books; this is not a guarantee.':'Market coverage or freshness is limited.')}" aria-label="${htmlEscape(trust.label)}"><span>${trust.label}</span><small>${trust.books} · ${trust.freshness}</small><small>${trust.stats}</small></div>${availability}${movement}</div>`;return compactCardBase(p,rank,featured).replace(/<div class="mockup-proof">[\s\S]*?<\/div><\/div><div class="bet-actions">[\s\S]*?<\/div><\/article>/,evidence+'</article>')};

const renderSlipBase=renderSlip;
function slipMarketKey(p){return [p.eventID,p.player,p.market].join('|')}
function selectedOdds(p,side){const value=side==='Under'?p?.under:p?.over;return BTGStats.number(value)}
renderSlip=function(){
  state.slip.forEach(leg=>{
    leg.key=slipSelectionKey(leg.p,leg.side);
    const exact=props.find(p=>p.eventID===leg.p.eventID&&p.player===leg.p.player&&p.market===leg.p.market&&p.line===leg.p.line);
    const alternatives=props.filter(p=>slipMarketKey(p)===slipMarketKey(leg.p));
    const current=exact||(alternatives.length===1?alternatives[0]:null),odds=selectedOdds(current,leg.side);
    leg.current=current;leg.unavailable=!current||odds===null||odds===0;
    leg.changed=!leg.unavailable&&!leg.pm&&(current.line!==leg.p.line||odds!==leg.odds);
    if(leg.pm)leg.unavailable=!current;
  });
  renderSlipBase();
  if(!state.slip.length)for(const id of ['#shareParlay','#trackParlay']){const button=$(id);if(button)button.disabled=false}
  $$('.slip-leg').forEach(el=>{
    const index=Number(el.querySelector('[data-remove-slip]')?.dataset.removeSlip),leg=Number.isInteger(index)?state.slip[index]:null;
    // In-game legs (Nov 4, Tim): the stat against the line and bars, like every other live pick.
    const live=leg?(()=>{try{return window.BTGLive?.legStatus?.({...leg.p,side:leg.side})}catch{return null}})():null;
    if(live){const p={...leg.p,side:leg.side},need=window.BTGLive.need?.(p,live)||{big:'',small:''},key=live.key==='hit'?'hit':live.key==='miss'?'miss':'live';
      const box=document.createElement('div');box.className=`slip-live ${key}`;
      box.innerHTML=`<div><strong>${live.value==null?'–':htmlEscape(String(live.value))}<span>/ ${htmlEscape(String(leg.p.line))}</span></strong><em>${htmlEscape(need.big)}${need.small?` · ${htmlEscape(need.small)}`:''}</em><small>${htmlEscape(live.final?'Final':String(live.clock||'').replace(' · ',' '))}</small></div>${window.BTGLive.pips?window.BTGLive.pips(p,live,true):''}`;
      el.append(box);el.classList.add('slip-leg-live');return}
    if(!leg||(!leg.changed&&!leg.unavailable))return;
    const notice=document.createElement('div');notice.className='slip-price-change';
    if(leg.unavailable)notice.textContent='Market unavailable or suspended — remove this leg or wait for fresh odds.';
    else{notice.innerHTML=`<span>Price changed to ${htmlEscape(leg.side)} ${htmlEscape(leg.current.line)} · ${formatOdds(selectedOdds(leg.current,leg.side))}</span><button type="button">Accept</button>`;
      notice.querySelector('button').onclick=()=>{leg.p=leg.current;leg.odds=selectedOdds(leg.current,leg.side);leg.changed=false;render()};}
    el.append(notice);el.classList.add('has-price-change');
  });
};
const calcParlayBase=calcParlay;
calcParlay=function(){
  const blocked=state.slip.some(leg=>leg.changed||leg.unavailable);
  for(const id of ['#shareParlay','#trackParlay']){const button=$(id);if(button)button.disabled=blocked}
  if(blocked){$('#combinedOdds').textContent='—';$('#payout').textContent=state.slip.some(leg=>leg.unavailable)?(state.slip.some(leg=>{try{return window.BTGLive?.legStatus?.({...leg.p,side:leg.side})}catch{return false}})?'Game started':'Market unavailable'):'Accept price changes';return}
  return calcParlayBase();
};
const openDetailBase=openDetail;
openDetail=function(p){
  openDetailBase(p);
  const availability=availabilityLabel(p)?`<div class="detail-evidence"><strong>Availability</strong><span>${htmlEscape(availabilityLabel(p))} · supplied by the connected odds feed.</span></div>`:'';
  const host=$('#detailContent');if(host&&availability){const boundary=host.querySelector('.data-boundary');(boundary||host.querySelector('.thesis'))?.insertAdjacentHTML('afterend',availability)}
};
const refreshLivePropsWithHistory=refreshLiveProps;
refreshLiveProps=async function(force=false){
  const result=await refreshLivePropsWithHistory(force);
  if(baseLiveProps.length){baseLiveProps=attachLineSnapshots(baseLiveProps);rebuildPropBoard();render()}
  return result;
};
observeHitProfiles=function(){};
const fullVisibleProps=visibleProps;
visibleProps=function(){let list;if(selectedPlayer){list=props.filter(prop=>prop.player===selectedPlayer).sort((a,b)=>a.market.localeCompare(b.market)||a.line-b.line||b.edge-a.edge)}else list=fullVisibleProps();visiblePropTotal=list.length;const defaultBest=state.view==='board'&&state.boardMarket==='All'&&state.boardGame==='All';return selectedPlayer||defaultBest?list:list.slice(0,propRenderLimit)};
const publicRecordRequests=new Map();
function recordClientId(kind,legs){let hash=2166136261;for(const ch of JSON.stringify(legs.map(p=>[p.eventID||p.gameId,p.player,p.market,p.line,p.side]))){hash=Math.imul(hash^ch.charCodeAt(0),16777619)}return kind+'|snapshot|'+(hash>>>0).toString(16)}
function recordPostingNotice(failed){
  let notice=document.querySelector('#recordPostingNotice');
  if(!notice){notice=document.createElement('p');notice.id='recordPostingNotice';notice.className='record-posting-notice';notice.setAttribute('role','status');document.querySelector('main')?.prepend(notice)}
  notice.textContent=failed?'Some selections were not saved to the verified public record. Prices may have changed or a game may have started. Refresh to retry. Your personal tracking is separate.':'';
  notice.hidden=!failed;
}
async function postVerifiedRecords(records){
  records=records.filter(r=>(r.kind==='parlay'?r.legs:[r]).every(leg=>!(Date.parse(leg.gameTime)>=Date.parse('2026-09-22T12:00:00Z'))));
  if(!records.length)return true;
  const key=JSON.stringify(records),previous=publicRecordRequests.get(key);
  if(previous&&Date.now()-previous.at<(previous.ok?86400000:60000))return previous.ok;
  publicRecordRequests.set(key,{at:Date.now(),ok:false});
  try{
    const response=await fetch('/api/record',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({records})});
    const result=await response.json();
    if(response.status===409&&records.length>1){const outcomes=await Promise.all(records.map(record=>postVerifiedRecords([record])));const ok=outcomes.every(Boolean);publicRecordRequests.set(key,{at:Date.now(),ok});return ok}
    if(!response.ok||!result.success||result.accepted!==records.length)throw new Error('Not recorded');
    publicRecordRequests.set(key,{at:Date.now(),ok:true});return true;
  }catch{recordPostingNotice(true);return false}
}
function publicLeg(p){return{player:p.player,market:p.market,side:p.side,line:p.line,odds:recommendedOdds(p),gameId:p.eventID,gameTime:p.startsAt}}
function logPublicRecommendations(list){
  if(state.view==='movement')return Promise.resolve(true);
  const records=list.filter(p=>p.eventID&&Date.parse(p.startsAt)>Date.now()).slice(0,12).map(p=>({kind:'prop',...publicLeg(p)}));
  return postVerifiedRecords(records);
}
function logPublicParlay(parlay,source='premade'){
  if(source!=='premade'||!parlay?.legs?.length||parlay.legs.some(p=>Date.parse(p.startsAt)<=Date.now()))return Promise.resolve(false);
  return postVerifiedRecords([{id:recordClientId('parlay',parlay.legs),kind:'parlay',legs:parlay.legs.map(publicLeg)}]);
}
const originalRenderParlays=renderParlays;
renderParlays=function(){originalRenderParlays();parlaySections.forEach((_,index)=>{if(!parlayFeeds[index].length)refreshParlays(index,false)});const records=parlayFeeds.flat().filter(p=>p.legs.length&&p.legs.every(leg=>Date.parse(leg.startsAt)>Date.now())).map(p=>({id:recordClientId('parlay',p.legs),kind:'parlay',legs:p.legs.map(publicLeg)}));for(let index=0;index<records.length;index+=6)postVerifiedRecords(records.slice(index,index+6))};
const originalRenderMixer=renderMixer;
// Generator outputs are exploratory and should not inflate the public record.
// Only parlays intentionally published in the featured Parlays feed are official.
renderMixer=function(){originalRenderMixer()};
const fastRenderBase=render;
render=function(){fastRenderBase();if(innerWidth<=720&&document.body.dataset.mobilePage!=='props')return;if(selectedPlayer){$('#viewTitle').textContent=selectedPlayer;$('#resultCount').textContent=`${visiblePropTotal} available prop${visiblePropTotal===1?'':'s'} across the current NFL board`;$('#clearPlayerSearch').hidden=false;$('#playerSearch').value=selectedPlayer}else if(visiblePropTotal>propRenderLimit){$('#propList').insertAdjacentHTML('beforeend',`<button class="load-more-props" id="loadMoreProps">Show more props <span>${propRenderLimit} of ${visiblePropTotal}</span></button>`);$('#loadMoreProps').onclick=()=>{propRenderLimit+=24;render()}}if(selectedPlayer||document.body.dataset.mobilePage==='props')logPublicRecommendations(visibleProps())};
function playerChoices(query=''){const value=query.trim().toLowerCase(),counts=new Map();props.forEach(prop=>{if(!value||prop.player.toLowerCase().includes(value))counts.set(prop.player,(counts.get(prop.player)||0)+1)});return [...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,8)}
function closePlayerResults(){const results=$('#playerSearchResults');results.hidden=true;results.innerHTML='';$('#playerSearch').setAttribute('aria-expanded','false')}
function choosePlayer(name){selectedPlayer=name;closePlayerResults();state.boardMarket='All';state.boardGame='All';propRenderLimit=24;render();$('#propsSection').scrollIntoView({behavior:'smooth',block:'start'})}
function showPlayerChoices(){const input=$('#playerSearch'),results=$('#playerSearchResults'),query=input.value,choices=playerChoices(query);if(!query.trim()){closePlayerResults();return}results.innerHTML=choices.length?choices.map(([name,count])=>`<button type="button" role="option" data-player-choice="${htmlEscape(name)}" aria-selected="false"><i>${htmlEscape(name.split(' ').map(part=>part[0]).slice(0,2).join(''))}</i><span><strong>${htmlEscape(name)}</strong><small>${count} available prop${count===1?'':'s'}</small></span><b>View all</b></button>`).join(''):'<div class="player-search-empty">No player with posted props matches that name.</div>';results.hidden=false;results.querySelectorAll('[data-player-choice]').forEach(button=>button.onclick=()=>choosePlayer(button.dataset.playerChoice));input.setAttribute('aria-expanded','true')}
$('#playerSearch').addEventListener('input',event=>{if(selectedPlayer&&event.target.value!==selectedPlayer)selectedPlayer='';showPlayerChoices()});
$('#playerSearch').addEventListener('focus',()=>{if($('#playerSearch').value.trim()&&!selectedPlayer)showPlayerChoices()});
$('#playerSearch').addEventListener('keydown',event=>{const buttons=[...$('#playerSearchResults').querySelectorAll('[data-player-choice]')];if(event.key==='ArrowDown'&&buttons.length){event.preventDefault();buttons[0].focus()}else if(event.key==='Escape'){closePlayerResults();event.currentTarget.blur()}});
$('#playerSearchResults').addEventListener('keydown',event=>{const buttons=[...event.currentTarget.querySelectorAll('[data-player-choice]')],index=buttons.indexOf(document.activeElement);if(event.key==='ArrowDown'){event.preventDefault();buttons[Math.min(buttons.length-1,index+1)]?.focus()}if(event.key==='ArrowUp'){event.preventDefault();index<=0?$('#playerSearch').focus():buttons[index-1]?.focus()}if(event.key==='Escape'){closePlayerResults();$('#playerSearch').focus()}});
$('#clearPlayerSearch').onclick=()=>{selectedPlayer='';$('#playerSearch').value='';$('#clearPlayerSearch').hidden=true;closePlayerResults();render();$('#playerSearch').focus()};
document.addEventListener('pointerdown',event=>{if(!$('#playerFinder').contains(event.target))closePlayerResults()});
setupAdvancedFilters();$('#wager').value=resumeSession?.wager??preferences.typicalWager;render();if(resumeSession?.scrollY)requestAnimationFrame(()=>window.scrollTo({top:resumeSession.scrollY,behavior:'auto'}));localStorage.setItem('btg-last-active',String(Date.now()));document.addEventListener('visibilitychange',()=>{if(document.hidden)saveAppSession();else localStorage.setItem('btg-last-active',String(Date.now()))});addEventListener('pagehide',saveAppSession);
// No loading screen: the page shows straight away and live lines fill in as they arrive.
async function initializeApp(){const coreReady=loadLiveProps(false).catch(()=>{});if(!props.length)await Promise.race([coreReady,new Promise(resolve=>setTimeout(resolve,1800))]);if(!scheduleGames.length)setTimeout(()=>loadFutureSchedule(false).then(scheduleParlayWarmup).catch(()=>{}),250);else scheduleParlayWarmup()}
// Full player intelligence profile: overview, weekly log, matchup history, and every posted market.
renderPlayerProfile=function(p,payload){const host=$('#playerProfile'),player=payload.player||{},rows=(payload.stats||[]).map(row=>({row,date:statDate(row)})).sort((a,b)=>(b.date?.getTime()||0)-(a.date?.getTime()||0)),num=(row,...keys)=>{for(const key of keys){const value=Number(row?.[key]);if(Number.isFinite(value))return value}return null},team=player.team?.full_name||player.team?.name||player.team?.abbreviation||p.team.split(' · ')[0],position=player.position||player.position_abbreviation||'',jersey=player.jersey_number||player.jersey||'',target=((p.team.match(/(?:vs|@)\s+(.+)$/)||[])[1]||'').trim(),lineFor=row=>{const parts=[],pass=num(row,'passing_yards','pass_yards'),rush=num(row,'rushing_yards','rush_yards'),rec=num(row,'receiving_yards','reception_yards'),receptions=num(row,'receptions','receiving_receptions'),td=num(row,'total_touchdowns','touchdowns','passing_touchdowns','rushing_touchdowns','receiving_touchdowns');if(pass!==null)parts.push(`Pass ${pass}`);if(rush!==null)parts.push(`Rush ${rush}`);if(rec!==null)parts.push(`Rec ${rec}${receptions!==null?` (${receptions})`:''}`);if(td!==null)parts.push(`TD ${td}`);return parts.join(' · ')||'Box-score detail unavailable'},metricRows=rows.map(item=>({...item,metric:propMetric(p,item.row)})),measured=metricRows.filter(item=>item.metric.value!==null),recent=measured.slice(0,10),last5=recent.slice(0,5),average=list=>list.length?list.reduce((sum,item)=>sum+item.metric.value,0)/list.length:null,hits=list=>list.filter(item=>hitAgainstLine(p,item.metric.value)===true).length,meetings=rows.filter(item=>target&&opponentLabel(item.row,player).toLowerCase().includes(target.toLowerCase())).slice(0,3),playerProps=props.filter(q=>q.player===p.player).sort((a,b)=>a.market.localeCompare(b.market)||a.line-b.line),seasonRows=rows.slice(0,17),seasonTotal=(...keys)=>seasonRows.reduce((sum,item)=>sum+(num(item.row,...keys)||0),0),cards=[['Games',seasonRows.length],['Pass Yds',seasonTotal('passing_yards','pass_yards')],['Rush Yds',seasonTotal('rushing_yards','rush_yards')],['Rec Yds',seasonTotal('receiving_yards','reception_yards')],['Receptions',seasonTotal('receptions','receiving_receptions')],['TDs',seasonTotal('total_touchdowns','touchdowns','passing_touchdowns','rushing_touchdowns','receiving_touchdowns')]];host.innerHTML=`<div class="player-profile-head"><div class="avatar">${htmlEscape(p.player.split(' ').map(x=>x[0]).join(''))}</div><div><p class="eyebrow">NFL · PLAYER INTELLIGENCE</p><h2>${htmlEscape(p.player)}</h2><span>${htmlEscape([team,position,jersey?`#${jersey}`:''].filter(Boolean).join(' · '))}</span></div></div><div class="profile-line"><span>Current market</span><strong>${htmlEscape(p.side)} ${htmlEscape(p.line)} ${htmlEscape(p.market)} · ${formatOdds(recommendedOdds(p))}</strong><small data-game-time="${htmlEscape(gameName(p))}" data-kickoff="${htmlEscape(p.startsAt||'')}" data-default-time="${htmlEscape(p.time)}">${htmlEscape(p.time)}</small></div><nav class="profile-tabs" role="tablist" aria-label="Player profile sections"><button class="active" role="tab" aria-selected="true" data-profile-tab="overview">Overview</button><button role="tab" aria-selected="false" data-profile-tab="gamelog">Game Log</button><button role="tab" aria-selected="false" data-profile-tab="matchup">Matchup History</button><button role="tab" aria-selected="false" data-profile-tab="props">Available Props <b>${playerProps.length}</b></button></nav><section class="profile-panel active" data-profile-panel="overview"><div class="profile-panel-title"><div><p class="eyebrow">SEASON SNAPSHOT</p><h3>Traditional stats</h3></div><span>Regular and postseason only</span></div><div class="profile-season-grid">${cards.map(([label,value])=>`<div><span>${label}</span><strong>${value}</strong></div>`).join('')}</div><div class="profile-form-grid"><div><span>L5 ${htmlEscape(p.market)} avg</span><strong>${average(last5)?.toFixed(1)??'—'}</strong></div><div><span>L10 ${htmlEscape(p.market)} avg</span><strong>${average(recent)?.toFixed(1)??'—'}</strong></div><div><span>L10 hit rate</span><strong>${recent.length?Math.round(hits(recent)/recent.length*100)+'%':'—'}</strong></div></div></section><section class="profile-panel" data-profile-panel="gamelog"><div class="profile-panel-title"><div><p class="eyebrow">WEEK BY WEEK</p><h3>Game log</h3></div><span>${rows.length} games loaded</span></div><div class="profile-game-log">${rows.length?rows.slice(0,16).map(item=>{const metric=propMetric(p,item.row),graded=metric.value!==null,hit=graded&&hitAgainstLine(p,metric.value),week=item.row?.game?.week?`Week ${item.row.game.week}`:'Game';return`<div class="profile-game-row"><span><strong>${item.date?item.date.toLocaleDateString([],{month:'short',day:'numeric'}):'Game'}</strong><small>${htmlEscape(week)} · ${htmlEscape(opponentLabel(item.row,player))}</small></span><b>${htmlEscape(lineFor(item.row))}</b><em class="${graded?(hit?'hit':'miss'):'neutral'}">${graded?(hit?'HIT':'MISS'):'—'}</em></div>`}).join(''):'<div class="profile-empty"><strong>No game logs available.</strong><span>Regular and postseason stats will appear when supplied by the connected feed.</span></div>'}</div></section><section class="profile-panel" data-profile-panel="matchup"><div class="profile-panel-title"><div><p class="eyebrow">MATCHUP HISTORY</p><h3>Last 3 vs ${htmlEscape(target||'this opponent')}</h3></div><span>${meetings.length}/3 games found</span></div><div class="profile-game-log">${meetings.length?meetings.map(item=>`<div class="profile-game-row matchup"><span><strong>${item.date?item.date.toLocaleDateString([],{month:'short',day:'numeric',year:'numeric'}):'Game'}</strong><small>${htmlEscape(opponentLabel(item.row,player))}${item.row?.game?.week?` · Week ${htmlEscape(item.row.game.week)}`:''}</small></span><b>${htmlEscape(lineFor(item.row))}</b><em class="neutral">FULL LINE</em></div>`).join(''):'<div class="profile-empty"><strong>No matchup history found yet.</strong><span>This will populate when the feed includes previous meetings against this opponent.</span></div>'}</div></section><section class="profile-panel" data-profile-panel="props"><div class="profile-panel-title"><div><p class="eyebrow">MARKET EXPLORER</p><h3>All available props</h3></div><span>Tap a market to view its details</span></div><div class="profile-props-list">${playerProps.length?playerProps.map(q=>`<button class="profile-prop-row" type="button" data-profile-prop-id="${q.id}"><span><strong>${htmlEscape(q.market)}</strong><small>${htmlEscape(q.team)} · ${htmlEscape(q.time)}</small></span><b><i>O ${formatOdds(q.over)}</i><i>U ${q.under==null?'—':formatOdds(q.under)}</i></b></button>`).join(''):'<div class="profile-empty"><strong>No other posted markets for this player.</strong><span>Additional props appear here as sportsbooks post them.</span></div>'}</div></section><div class="profile-actions"><button class="primary" id="profileAdd">Add ${htmlEscape(p.side)} ${htmlEscape(p.line)} to parlay</button><button class="profile-analysis" id="profileAnalysis">View price analysis</button></div><p class="profile-source">Regular/postseason stats: BALLDONTLIE · Live prices: multi-book odds feed.</p>`;host.querySelectorAll('[data-profile-tab]').forEach(tab=>tab.onclick=()=>{host.querySelectorAll('[data-profile-tab]').forEach(button=>{const active=button===tab;button.classList.toggle('active',active);button.setAttribute('aria-selected',String(active))});host.querySelectorAll('[data-profile-panel]').forEach(panel=>panel.classList.toggle('active',panel.dataset.profilePanel===tab.dataset.profileTab))});host.querySelectorAll('[data-profile-prop-id]').forEach(row=>row.onclick=()=>{const q=props.find(item=>item.id===+row.dataset.profilePropId);if(q){$('#playerDialog').close();requestAnimationFrame(()=>openDetail(q))}});$('#profileAdd').onclick=()=>{toggleLeg(p,p.side);$('#playerDialog').close()};$('#profileAnalysis').onclick=()=>{$('#playerDialog').close();openDetail(p)};window.BTGLive?.attachProfile(p,payload)};
const finalPlayerProfile=renderPlayerProfile;
renderPlayerProfile=function(p,payload){
  finalPlayerProfile(p,payload);
  const panel=$('#playerProfile [data-profile-panel="matchup"]'),player=payload.player||{};if(!panel)return;
  const rows=(payload.stats||[]).map(row=>({row,date:statDate(row)})).sort((a,b)=>(b.date?.getTime()||0)-(a.date?.getTime()||0)),historyTeam=player?.team||player?.team_data||player?.team_name||rows.find(item=>matchupRowPlayerTeam(item.row,player))?.row?.team||'',historyPlayer=historyTeam?{...player,team:historyTeam}:player,meetings=rows.filter(item=>matchupOpponentMatches(item.row,p,historyPlayer)).slice(0,3),target=profileOpponentName(p,historyPlayer)||'this opponent';
  const value=(row,...keys)=>{for(const key of keys){const n=BTGStats.number(row?.[key]);if(n!==null)return n}return null};
  const statLine=row=>{const parts=[],pass=value(row,'passing_yards','pass_yards'),rush=value(row,'rushing_yards','rush_yds'),rec=value(row,'receiving_yards','rec_yds'),receptions=value(row,'receptions','rec'),td=value(row,'total_touchdowns','touchdowns','rushing_touchdowns','receiving_touchdowns');if(pass!==null)parts.push(`Pass ${pass}`);if(rush!==null)parts.push(`Rush ${rush}`);if(rec!==null)parts.push(`Rec ${rec}${receptions!==null?` (${receptions})`:''}`);if(td!==null)parts.push(`TD ${td}`);return parts.join(' · ')||'Box-score detail unavailable'};
  panel.innerHTML=`<div class="profile-panel-title"><div><p class="eyebrow">MATCHUP HISTORY</p><h3>Last 3 vs ${htmlEscape(target)}</h3></div><span>${meetings.length}/3 games found</span></div><div class="profile-game-log matchup-log">${meetings.length?meetings.map(item=>`<div class="profile-game-row matchup"><span><strong>${item.date?item.date.toLocaleDateString([],{month:'short',day:'numeric',year:'numeric'}):'Game'}</strong><small>${htmlEscape(opponentLabel(item.row,player))}${item.row?.game?.week?` · Week ${htmlEscape(item.row.game.week)}`:''}</small></span><b>${htmlEscape(statLine(item.row))}</b><em class="neutral">FULL LINE</em></div>`).join(''):'<div class="profile-empty"><strong>No verified meetings found.</strong><span>The connected feed may not include prior regular/postseason meetings for this player and opponent.</span></div>'}</div>`;
};
// Keep available markets inline in the player profile. Odds are direct slip controls,
// matching the board interaction instead of opening a separate detail page.
const renderPlayerProfileWithInlineMarkets=renderPlayerProfile;
renderPlayerProfile=function(p,payload){
  renderPlayerProfileWithInlineMarkets(p,payload);
  const host=$('#playerProfile'),panel=host?.querySelector('[data-profile-panel="props"]');
  if(!panel)return;
  const playerProps=props.filter(q=>q.player===p.player).sort((a,b)=>a.market.localeCompare(b.market)||a.line-b.line||a.id-b.id);
  const gameMeta=q=>[q.team, q.time].filter(Boolean).join(' · ');
  const marketText=q=>`${q.side||'Over'} ${q.line==null?'—':q.line} ${q.market}`;
  panel.innerHTML=`<div class="profile-panel-title"><div><p class="eyebrow">MARKET EXPLORER</p><h3>All available props</h3></div><span>Tap the odds to add to your slip</span></div><div class="profile-props-list">${playerProps.length?playerProps.map(q=>`<div class="profile-prop-row" data-profile-prop-id="${q.id}"><div class="profile-prop-copy"><strong>${htmlEscape(marketText(q))}</strong><small>${htmlEscape(gameMeta(q))}</small></div><div class="profile-prop-odds" role="group" aria-label="${htmlEscape(q.market)} odds"><button type="button" class="profile-prop-odd" data-profile-side="Over" aria-label="Add Over ${htmlEscape(String(q.line))} ${htmlEscape(q.market)}">O <b>${formatOdds(q.over)}</b></button><button type="button" class="profile-prop-odd" data-profile-side="Under" aria-label="Add Under ${htmlEscape(String(q.line))} ${htmlEscape(q.market)}">U <b>${q.under==null?'—':formatOdds(q.under)}</b></button></div></div>`).join(''):'<div class="profile-empty"><strong>No other posted markets for this player.</strong><span>Additional props appear here as sportsbooks post them.</span></div>'}</div>`;
  const sync=()=>panel.querySelectorAll('.profile-prop-row').forEach(row=>{const q=props.find(item=>item.id===+row.dataset.profilePropId);row.querySelectorAll('.profile-prop-odd').forEach(button=>{const side=button.dataset.profileSide;button.classList.toggle('selected-odds',!!q&&state.slip.some(leg=>savedPropKey(leg.p)===savedPropKey(q)&&leg.side===side))})});
  panel.querySelectorAll('.profile-prop-odd').forEach(button=>button.onclick=event=>{event.stopPropagation();const row=button.closest('.profile-prop-row'),q=props.find(item=>item.id===+row.dataset.profilePropId);if(!q)return;toggleLeg(q,button.dataset.profileSide);sync()});
  sync();
};
function gameResult(row,player){
  const game=row?.game||{},home=game.home_team||game.home,away=game.visitor_team||game.away_team||game.away;
  const scoreValue=(...keys)=>{for(const key of keys){const value=BTGStats.number(game?.[key]??row?.[key]);if(value!==null)return value}return null};
  const homeScore=scoreValue('home_team_score','home_score','homeScore'),awayScore=scoreValue('visitor_team_score','away_team_score','away_score','awayScore');
  if(!home||!away||homeScore===null||awayScore===null||homeScore===awayScore)return null;
  const own=row?.team||row?.player?.team||player?.team;
  const isHome=own&&(home?.id!==undefined&&own?.id!==undefined?String(home.id)===String(own.id):matchupTeamsEqual(home,own));
  const isAway=own&&(away?.id!==undefined&&own?.id!==undefined?String(away.id)===String(own.id):matchupTeamsEqual(away,own));
  if(!isHome&&!isAway)return null;
  const won=isHome?homeScore>awayScore:awayScore>homeScore;
  return {label:won?'W':'L',teamScore:isHome?homeScore:awayScore,opponentScore:isHome?awayScore:homeScore};
}
// Reformat player history into familiar box-score tables after the profile
// renderer finishes wiring tabs and actions.
function renderTraditionalPlayerStats(p,payload){
  const host=$('#playerProfile');if(!host)return;
  const player=payload.player||{},rows=(payload.stats||[]).map(row=>({row,date:statDate(row)})).sort((a,b)=>(b.date?.getTime()||0)-(a.date?.getTime()||0));
  const value=(row,...keys)=>{for(const key of keys){const n=BTGStats.number(row?.[key]);if(n!==null)return n}return null};
  const position=String(player.position_abbreviation||player.position||'').toUpperCase(),isQB=position==='QB'||position.includes('QUARTERBACK'),isRB=position==='RB'||position.includes('RUNNING BACK'),isWR=position==='WR'||position.includes('WIDE RECEIVER'),isTE=position==='TE'||position.includes('TIGHT END'),isK=position==='K'||position.includes('KICKER'),isDef=!isQB&&!isRB&&!isWR&&!isTE&&!isK&&/LB|LINEBACK|DEFENS|CORNER|CORNERBACK|SAFETY|DB|DL|EDGE/.test(position);
  const box=row=>({pass:value(row,'passing_yards','pass_yards'),completions:value(row,'passing_completions','completions','cmp'),attempts:value(row,'passing_attempts','attempts','pass_att'),passTd:value(row,'passing_touchdowns','passing_tds','pass_td'),interceptions:value(row,'passing_interceptions','interceptions','int'),longPass:value(row,'long_passing','longest_pass','longest_completion','passing_longest_completion','pass_long'),rush:value(row,'rushing_yards','rush_yds'),carries:value(row,'rushing_attempts','rush_attempts','carries'),rushTd:value(row,'rushing_touchdowns','rushing_tds','rush_td'),longRush:value(row,'long_rushing','longest_rush','long_rush'),rec:value(row,'receiving_yards','rec_yds','reception_yards'),receptions:value(row,'receptions','rec'),targets:value(row,'targets','receiving_targets','target'),longRec:value(row,'longest_reception','long_reception','receiving_longest'),recTd:value(row,'receiving_touchdowns','receiving_tds','rec_td'),td:value(row,'total_touchdowns','touchdowns'),tackles:value(row,'tackles','total_tackles','combined_tackles'),sacks:value(row,'sacks','defensive_sacks'),defInt:value(row,'defensive_interceptions','interceptions','interception'),forcedFumbles:value(row,'forced_fumbles','fumbles_forced','ff'),passesDefended:value(row,'passes_defended','pass_defended','pd'),fieldGoals:value(row,'field_goals_made','field_goals','fg_made'),extraPoints:value(row,'extra_points_made','extra_points','pat_made'),points:value(row,'kicking_points','total_points')});
  const sum=(items,key)=>{const vals=items.map(item=>box(item.row)[key]).filter(Number.isFinite);return vals.length?(key.startsWith('long')?Math.max(...vals):vals.reduce((a,b)=>a+b,0)):'—'};
  const seasonNumbers=rows.map(item=>Number(item.row?.game?.season||item.row?.season)).filter(Number.isFinite),currentSeason=seasonNumbers.length?Math.max(...seasonNumbers):null,season=currentSeason?rows.filter(item=>Number(item.row?.game?.season||item.row?.season)===currentSeason):rows,recent=rows.filter(item=>Object.values(box(item.row)).some(Number.isFinite)).slice(0,10),historyTeam=player?.team||player?.team_data||player?.team_name||rows.find(item=>matchupRowPlayerTeam(item.row,player))?.row?.team||'',historyPlayer=historyTeam?{...player,team:historyTeam}:player,meetings=rows.filter(item=>matchupOpponentMatches(item.row,p,historyPlayer)).slice(0,3),date=item=>item.date?item.date.toLocaleDateString([],{month:'short',day:'numeric',year:'numeric'}):'—',opponent=item=>opponentLabel(item.row,historyPlayer).replace(/^vs\s+/,'').replace(/^@\s+/,'');
  const statFields=isQB?[['PASS YDS','pass'],['COMP','completions'],['ATT','attempts'],['PASS TD','passTd'],['INT','interceptions'],['LONG PASS','longPass'],['RUSH YDS','rush'],['RUSH ATT','carries'],['RUSH TD','rushTd'],['LONG RUSH','longRush']]:isRB?[['RUSH YDS','rush'],['CARRIES','carries'],['RUSH TD','rushTd'],['LONG RUSH','longRush'],['REC YDS','rec'],['REC','receptions']]:isWR||isTE?[['REC YDS','rec'],['REC','receptions'],['TARGETS','targets'],['LONG REC','longRec'],['RUSH YDS','rush'],['TD','td']]:isK?[['FG','fieldGoals'],['XP','extraPoints'],['PTS','points'],['TD','td'],['FG ATT','attempts']]:isDef?[['TACKLES','tackles'],['SACKS','sacks'],['INT','defInt'],['FF','forcedFumbles'],['PD','passesDefended']]:[['PASS YDS','pass'],['RUSH YDS','rush'],['REC YDS','rec'],['REC','receptions'],['TD','td']];
  const hitRate=items=>{const results=items.map(item=>hitAgainstLine(p,propMetric(p,item.row).value)).filter(value=>value!==null);return results.length?Math.round(results.filter(Boolean).length/results.length*100)+'%':'—'};
  const summary=items=>items.length?`<div class="boxscore-cards">${statFields.map(([label,key])=>`<div><span>${label}</span><strong>${sum(items,key)}</strong></div>`).join('')}</div>`:'';
  const gameCards=items=>items.length?`<div class="boxscore-game-list">${items.map(item=>{const stat=box(item.row),metric=propMetric(p,item.row),graded=metric.value!==null,hit=graded?hitAgainstLine(p,metric.value):null;return`<article class="boxscore-game-card"><header><div><strong>${date(item)}</strong><span>vs ${htmlEscape(opponent(item))}</span></div><em class="boxscore-result ${hit===null?'neutral':hit?'hit':'miss'}">${graded?(hit===null?'PUSH':hit?'HIT':'MISS'):'—'}</em></header><div class="boxscore-game-stats">${statFields.map(([label,key])=>`<span><b>${stat[key]??'—'}</b>${label}</span>`).join('')}</div></article>`}).join('')}</div>`:'<div class="profile-empty"><strong>No verified games available.</strong><span>Regular and postseason box-score data will appear when supplied by the connected feed.</span></div>';
  const overview=host.querySelector('[data-profile-panel="overview"]');if(overview)overview.innerHTML=`<div class="profile-panel-title"><div><p class="eyebrow">SEASON SNAPSHOT</p><h3>Traditional box score</h3></div><span>${currentSeason||'Current'} season · regular + playoffs · ${season.length} games</span></div>${summary(season)}<p class="boxscore-caption">Current season totals only. Regular-season and postseason games are included; preseason and exhibition games are excluded.</p><div class="boxscore-split"><div><span>Last 5 ${htmlEscape(p.market)} hit rate</span><strong>${hitRate(recent.slice(0,5))}</strong></div><div><span>Last 10 ${htmlEscape(p.market)} hit rate</span><strong>${hitRate(recent)}</strong></div></div>`;
  const log=host.querySelector('[data-profile-panel="gamelog"]');if(log)log.innerHTML=`<div class="profile-panel-title"><div><p class="eyebrow">WEEK BY WEEK</p><h3>Game log</h3></div><span>Last ${recent.length} games</span></div>${gameCards(recent)}`;
  const matchup=host.querySelector('[data-profile-panel="matchup"]');if(matchup)matchup.innerHTML=`<div class="profile-panel-title"><div><p class="eyebrow">MATCHUP HISTORY</p><h3>Last 3 vs ${htmlEscape(profileOpponentName(p,historyPlayer)||'opponent')}</h3></div><span>${meetings.length}/3 games found</span></div>${gameCards(meetings)}`;
}
const profileBeforeTraditional=renderPlayerProfile;
renderPlayerProfile=function(p,payload){profileBeforeTraditional(p,payload);renderTraditionalPlayerStats(p,payload)};
const traditionalBeforeResults=renderTraditionalPlayerStats;
renderTraditionalPlayerStats=function(p,payload){
  traditionalBeforeResults(p,payload);
  const player=payload.player||{},rows=(payload.stats||[]).map(row=>({row,date:statDate(row)})).sort((a,b)=>(b.date?.getTime()||0)-(a.date?.getTime()||0)),recent=rows.filter(item=>Object.values(item.row||{}).some(value=>Number.isFinite(Number(value))||typeof value==='object')).slice(0,10),decorate=(selector,items)=>host=>{const cards=host.querySelectorAll(selector);cards.forEach((card,index)=>{const result=gameResult(items[index]?.row,player);if(!result)return;const meta=card.querySelector('header>div');if(!meta||meta.querySelector('.game-outcome'))return;meta.insertAdjacentHTML('beforeend',`<b class="game-outcome ${result.label==='W'?'win':'loss'}"><span>${result.label}</span>${result.teamScore}–${result.opponentScore}</b>`)});
  };
  const host=$('#playerProfile');if(!host)return;
  decorate('[data-profile-panel="gamelog"] .boxscore-game-card',recent)(host);
  decorate('[data-profile-panel="matchup"] .boxscore-game-card',rows.filter(item=>matchupOpponentMatches(item.row,p,player)).slice(0,3))(host);
};
// Final navigation and movement pass: desktop tabs are true page states, while
// mobile keeps the existing routed bottom navigation. Movement cards expose the
// opening/current price and a drill-in chart built from saved odds snapshots.
function movementValueSignal(p){return window.BTGMovement?.seriesFor(p,bookAllowed)[0]||null}
function movementDisplaySignal(p){return movementValueSignal(p)||window.BTGMovement?.trackedFor(p,bookAllowed)[0]||null}
function movementRows(p){return movementValueSignal(p)?.rows||[]}
function movementOpenLine(p){return movementRows(p)[0]?.line??p.line}
function movementOpenPrice(p){return movementRows(p)[0]?.price??null}
function movementMagnitude(p){return Boolean(movementValueSignal(p))}
function movementPhaseLabel(signal){return signal.phase==='pregame'?'Pregame':'After kickoff'}
function movementDescription(signal){
  if(signal.type==='baseline')return 'Monitoring this main prop. No qualifying change is available in the shared observations yet.';
  if(signal.type==='primary-line')return 'Main line changed. Both thresholds and prices are shown; these are different bets, not a same-line price comparison.';
  return signal.probabilityDelta>0?'Same line, shorter odds: the payout is lower than when first observed.':'Same line, longer odds: the payout is higher than when first observed.';
}
function movementCard(p){
  const signal=movementDisplaySignal(p);if(!signal)return '';
  if(signal.type==='baseline')return `<article class="prop-card movement-clean-card" data-id="${p.id}"><button class="bookmark ${state.saved.has(savedPropKey(p))?'saved':''}" aria-label="Save ${htmlEscape(p.player)}">${icon('star')}</button><header class="player" role="button" tabindex="0"><div><strong>${htmlEscape(p.player)}</strong><span>${htmlEscape(p.market)} · ${htmlEscape(p.team)}</span></div></header><p class="movement-source">${htmlEscape(signal.book)} · ${movementPhaseLabel(signal)} · Monitoring</p><p><strong>${htmlEscape(p.side)} ${signal.to.line} · ${formatOdds(signal.to.price)}</strong></p><p class="movement-explanation">${movementDescription(signal)}</p><small>Feed update ${new Date(signal.at).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}</small></article>`;
  const from=signal.from,to=signal.to,mainMove=signal.type==='primary-line';
  const selection=line=>p.binary?'To score':`${p.side} ${line}`;
  return `<article class="prop-card movement-clean-card" data-id="${p.id}"><button class="bookmark ${state.saved.has(savedPropKey(p))?'saved':''}" aria-label="Save ${htmlEscape(p.player)}">${icon('star')}</button><header class="player" role="button" tabindex="0" aria-label="View ${htmlEscape(p.player)} stats"><div><strong>${htmlEscape(p.player)}</strong><span>${htmlEscape(p.market)} · ${htmlEscape(p.team)}</span></div></header><p class="movement-source">${htmlEscape(signal.book)} · ${movementPhaseLabel(signal)} · ${mainMove?'Main line change':'Same-line price change'}</p><div class="movement-comparison"><div><small>First observed</small><span>${htmlEscape(selection(from.line))}</span><s>${formatOdds(from.price)}</s></div><span aria-hidden="true">→</span><div><small>Latest quote</small><span>${htmlEscape(selection(to.line))}</span><strong>${formatOdds(to.price)}</strong></div></div><p class="movement-explanation">${htmlEscape(movementDescription(signal))}</p><small class="movement-updated">Feed update ${new Date(signal.at).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}</small><button class="movement-link" type="button" data-movement-detail="${p.id}">View observed history</button></article>`;
}
// Keep the main Props page focused on the props themselves. Movement controls
// and explanations belong only to the dedicated Line Movement page.
function stripLast10(markup){return markup.replace(/<div class="mockup-proof">[\s\S]*?<\/div><\/div>/,'')}
function featuredSnapshotLabel(){
  const value=feedUpdatedAt instanceof Date&&!Number.isNaN(feedUpdatedAt.getTime())?feedUpdatedAt:new Date();
  return value.toLocaleString([],{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'});
}
function featuredMovementSummary(p){
  const signal=movementDisplaySignal(p);
  if(!signal||signal.type==='baseline')return null;
  if(signal.type==='primary-line')return{headline:`The line moved from ${signal.from.line} to ${signal.to.line}`,detail:`This is the regular line at ${signal.book}, not a different alternate bet.`};
  const gotPricier=americanProbability(signal.to.price)>americanProbability(signal.from.price);
  return{headline:`Odds moved ${formatOdds(signal.from.price)} → ${formatOdds(signal.to.price)}`,detail:`The line stayed at ${p.side} ${signal.to.line}. This bet ${gotPricier?'costs more now than it did earlier':'now pays better than it did earlier'} at ${signal.book}.`};
}
function featuredMarketValue(p){
  const price=recommendedOdds(p),implied=americanProbability(price)*100,fair=Number.isFinite(+p.fairChance)?+p.fairChance:implied+(Number(p.edge)||0),gap=fair-implied;
  const usualOdds=fair>=50?-Math.round(100*fair/(100-fair)):Math.round(100*(100-fair)/fair),book=p.bestBook||'the best available sportsbook';
  return{headline:`Best odds: ${formatOdds(price)} at ${book}`,detail:`Sportsbooks as a group price this bet closer to ${formatOdds(usualOdds)}. The better price means a better payout if it wins.`,gap};
}
function featuredWhyMarkup(p,rank){
  const value=featuredMarketValue(p),movement=featuredMovementSummary(p),coverage=Number(p.bookCount)||0,availability=availabilityLabel(p),rankLabel=rank>=0?`#${rank+1} on this board`:'Featured on this board';
  return `<div class="featured-why"><button class="why-pick-toggle" type="button" data-why-pick="${p.id}" aria-expanded="false" aria-controls="why-pick-${p.id}"><span>Why this guy?</span><b aria-hidden="true">＋</b></button><section class="why-pick-panel" id="why-pick-${p.id}" data-why-panel="${p.id}" hidden><div class="why-pick-grid"><div class="why-stat-card"><small>LAST 10 GAMES</small><strong data-why-recent>Open to see his results</strong><span data-why-recent-detail>We’ll compare every game with today’s line</span></div><div class="why-stat-card"><small>HOW HE'S BEEN DOING</small><strong data-why-average>Loading his average</strong><span data-why-trend>Checking his last five games too</span></div><div class="why-stat-card why-value-card"><small>BEST ODDS WE FOUND</small><strong>${htmlEscape(value.headline)}</strong><span>${htmlEscape(value.detail)}</span></div><div class="why-stat-card"><small>${movement?'ODDS CHANGE':'BOOKS CHECKED'}</small><strong>${htmlEscape(movement?.headline||`Checked ${coverage||'the available'} sportsbook${coverage===1?'':'s'}`)}</strong><span>${htmlEscape(movement?.detail||'We compare several sportsbooks so one unusual price does not decide the pick.')}</span></div></div><div class="why-verdict"><small>OUR TAKE</small><strong data-why-verdict>Loading his recent games…</strong><span>${htmlEscape(rankLabel)} after comparing the odds and how many sportsbooks offer the same bet.</span></div>${availability?`<div class="why-warning"><strong>Player status:</strong> ${htmlEscape(availability)} · Make sure he is active before betting.</div>`:''}<div class="why-timestamp"><span>Odds checked: ${htmlEscape(featuredSnapshotLabel())}</span><span>Past results help explain the pick, but they cannot predict the next game.</span></div></section></div>`;
}
async function hydrateFeaturedWhy(panel,p){
  if(panel.dataset.statsLoaded==='true'||panel.dataset.statsLoading==='true')return;
  panel.dataset.statsLoading='true';
  const recentHost=panel.querySelector('[data-why-recent]'),recentDetail=panel.querySelector('[data-why-recent-detail]'),averageHost=panel.querySelector('[data-why-average]'),trendHost=panel.querySelector('[data-why-trend]'),verdictHost=panel.querySelector('[data-why-verdict]');
  recentHost.textContent='Loading recent games…';recentDetail.textContent='Checking the matching statistic';
  try{
    const payload=await playerStatsFor(p),recent=(payload.stats||[]).map(row=>({date:statDate(row),metric:propMetric(p,row)})).filter(item=>item.metric.value!==null).sort((a,b)=>(b.date?.getTime()||0)-(a.date?.getTime()||0)).slice(0,10);
    if(!panel.isConnected)return;
    if(!recent.length){recentHost.textContent='Recent games are not available';recentDetail.textContent='We cannot match this bet with the stats we receive';averageHost.textContent='No average available';trendHost.textContent='We will not guess or make one up';verdictHost.textContent=`${verdictPriceSentence(p)} We don’t have enough recent games to judge his form.`;return}
    const last5=recent.slice(0,5),hitsFor=list=>list.filter(item=>hitAgainstLine(p,item.metric.value)===true).length,average=list=>list.reduce((sum,item)=>sum+item.metric.value,0)/list.length,hits=hitsFor(recent),hits5=hitsFor(last5),avg=average(recent),avg5=average(last5),sideWord=p.side==='Over'?'above':'below',margin=p.side==='Over'?avg-p.line:p.line-avg,label=recent[0].metric.label||p.market,rate=Math.round(hits/recent.length*100);
    recentHost.textContent=`${hits} of ${recent.length} hit · ${rate}%`;
    recentDetail.textContent=`Last 5: ${hits5} of ${last5.length} · ${label}`;
    averageHost.textContent=`Last 10 average: ${avg.toFixed(1)} · Today’s line: ${p.line}`;
    trendHost.textContent=`Last 5 average: ${avg5.toFixed(1)} · His 10-game average is ${Math.abs(margin).toFixed(1)} ${margin>=0?sideWord:(p.side==='Over'?'below':'above')} today’s line`;
    const form=hits>=7&&margin>0?`He has hit this in ${hits} of his last ${recent.length}, and his average is on the right side of today’s line.`:hits>=6?`He has hit this in ${hits} of his last ${recent.length}. His recent games give us some support, but it is not a slam dunk.`:hits<=4?`He has only hit this in ${hits} of his last ${recent.length}, so recent form doesn’t help this one.`:`He has hit this in ${hits} of his last ${recent.length}, so his recent results are mixed.`;
    verdictHost.textContent=`${form} ${verdictPriceSentence(p)}`;
  }catch(error){
    if(panel.isConnected){recentHost.textContent='Recent games are unavailable';recentDetail.textContent=error.message||'Try again shortly';averageHost.textContent='No average available';trendHost.textContent='We will not guess or make one up';verdictHost.textContent=`${verdictPriceSentence(p)} Recent form isn’t available right now.`}
  }finally{panel.dataset.statsLoading='false';panel.dataset.statsLoaded='true'}
}
function verifiedCard(p,rank=-1,featured=false){
  const trust=propTrust(p),availability=availabilityLabel(p)?`<span class="availability-badge">${htmlEscape(availabilityLabel(p))}</span>`:'';
  const evidence=`<div class="card-evidence"><div class="card-stats-link">Tap the price to add it to your bet slip</div><div class="prop-trust ${trust.key}" title="${htmlEscape(trust.key==='verified'?'Fresh prices from several sportsbooks; this is not a guarantee.':'Fewer sportsbooks or older prices.')}"><small>${htmlEscape(plainTrust(trust))}</small><small>Double-check the price before you bet</small></div>${availability}</div>`;
  const base=stripLast10(compactCardBase(p,rank,featured));
  return base.replace(/<div class="bet-actions">[\s\S]*?<\/div><\/article>/,`${evidence}${featured?featuredWhyMarkup(p,rank):''}</article>`);
}
card=function(p,rank=-1,featured=false){if(state.view==='movement'||document.body.dataset.desktopPage==='movement')return movementCard(p);return verifiedCard(p,rank,featured).replace('</article>',`<div data-board-progress="${p.id}">${window.BTGLive?.boardProgress(p)||''}</div></article>`)};
const bindFeaturedWhyBase=bindCards;
bindCards=function(){bindFeaturedWhyBase();$$('[data-why-pick]').forEach(button=>{button.onclick=event=>{event.stopPropagation();const panel=document.getElementById(button.getAttribute('aria-controls')),opening=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(opening));button.querySelector('b').textContent=opening?'−':'＋';panel.hidden=!opening;if(opening){hydrateFeaturedWhy(panel,props.find(item=>item.id===+button.dataset.whyPick));panel.scrollIntoView?.({behavior:'smooth',block:'nearest'})}}})};
function movementChart(p){
  const signal=movementValueSignal(p);
  if(!signal)return '<div class="movement-empty"><strong>No comparable movement yet.</strong><span>Two fresh observations at the same sportsbook are required. Alternate lines and legacy history are excluded.</span></div>';
  const rows=signal.rows,mainMove=signal.type==='primary-line',values=rows.map(row=>mainMove?row.line:BTGMovement.probability(row.price)*100),min=Math.min(...values),max=Math.max(...values),range=Math.max(mainMove?1:2,max-min),firstAt=rows[0].at,lastAt=rows.at(-1).at;
  const points=rows.map((row,index)=>({row,x:50+(row.at-firstAt)/Math.max(1,lastAt-firstAt)*550,y:175-(values[index]-min)/range*145}));
  const polyline=points.map(point=>`${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' ');
  const axis=value=>mainMove?String(+value.toFixed(1)):`${value.toFixed(1)}%`;
  const history=rows.slice().reverse().map(row=>`<tr><td>${new Date(row.at).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}</td><td>${p.binary?'To score':htmlEscape(p.side)+' '+row.line}</td><td>${formatOdds(row.price)}</td></tr>`).join('');
  return `<div class="movement-head"><div><p class="eyebrow">OBSERVED HISTORY · ${htmlEscape(signal.book)}</p><h2>${htmlEscape(p.player)}</h2><p>${htmlEscape(p.market)} · ${movementPhaseLabel(signal)} · ${htmlEscape(p.team)}</p></div></div><p class="movement-summary">${htmlEscape(movementDescription(signal))} Movement alone does not establish a profitable bet.</p><p class="movement-axis-label">${mainMove?'Primary threshold over time':'Price-implied probability (includes the book’s margin; not a win forecast)'}</p><div class="movement-chart"><svg viewBox="0 0 654 220" role="img" aria-label="${mainMove?'Primary line':'Price-implied probability'} history at ${htmlEscape(signal.book)}"><line class="movement-chart-grid" x1="50" y1="30" x2="600" y2="30"/><line class="movement-chart-grid" x1="50" y1="175" x2="600" y2="175"/><text class="movement-chart-label" x="0" y="34">${axis(min+range)}</text><text class="movement-chart-label" x="0" y="179">${axis(min)}</text><polyline class="movement-chart-line" points="${polyline}"/>${points.map(point=>`<circle class="movement-chart-dot" cx="${point.x}" cy="${point.y}" r="3"><title>${new Date(point.row.at).toLocaleString()}: ${point.row.line} at ${formatOdds(point.row.price)}</title></circle>`).join('')}<text class="movement-chart-label" x="50" y="207">${new Date(firstAt).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}</text><text class="movement-chart-label" x="600" y="207" text-anchor="end">${new Date(lastAt).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}</text></svg></div><table class="movement-observations"><thead><tr><th>Feed timestamp</th><th>Selection</th><th>Odds</th></tr></thead><tbody>${history}</tbody></table><div class="movement-baseline">Same player, game, market, side and sportsbook. Pregame and after-kickoff observations are separate. Shared history combines available provider snapshots and observations collected when the site refreshes odds, retaining up to seven days—not a complete opening-to-current market history. First observed is not the sportsbook’s opening price. Gaps between available snapshots are not inferred.</div>`;
}
function openMovementDetail(id){const p=props.find(item=>item.id===Number(id)),dialog=$('#movementDialog');if(!p||!dialog)return;$('#movementDetail').innerHTML=movementChart(p);if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','')}
function bindMovementLinks(){
  $$('[data-movement-detail]').forEach(button=>button.onclick=event=>{event.stopPropagation();openMovementDetail(button.dataset.movementDetail)});
  $('#propList').onclick=event=>{const button=event.target.closest('[data-movement-detail]');if(!button)return;event.preventDefault();event.stopPropagation();openMovementDetail(button.dataset.movementDetail)};
}
function movementPageActive(){return innerWidth<=720?document.body.dataset.mobilePage==='movement':document.body.dataset.desktopPage==='movement'}
function scheduleMovementRefresh(){
  if(!movementPageActive()||document.hidden){clearTimeout(movementRefreshTimer);movementRefreshTimer=null;return}
  if(movementRefreshTimer||movementRefreshPending)return;
  movementRefreshTimer=setTimeout(async()=>{
    movementRefreshTimer=null;if(!movementPageActive()||document.hidden)return;movementRefreshPending=true;movementLastCheck=Date.now();movementRefreshFailed=false;
    const events=[...new Set([...props.filter(p=>p.sport===LEAGUE&&p.eventID).map(p=>p.eventID),...scheduleGames.filter(g=>g.leagueID===LEAGUE&&Date.parse(g.status?.startsAt)<=Date.now()+7*86400000).map(g=>g.eventID)])].slice(0,16);
    for(let index=0;index<events.length;index+=3)await Promise.all(events.slice(index,index+3).map(async eventID=>{
      try{const response=await fetch(`/api/movement?eventID=${encodeURIComponent(eventID)}`,{cache:'no-store',signal:AbortSignal.timeout(12000)}),payload=await response.json();if(!response.ok||!payload.success)throw new Error('unavailable');BTGMovement.importShared(payload);if(!props.some(p=>p.eventID===eventID)){futurePropBoards.set(eventID,normalizeLiveProps(payload));rebuildPropBoard()}}
      catch{BTGMovement.invalidate(eventID);movementRefreshFailed=true}
    }));
    movementRefreshPending=false;
    if(movementPageActive()&&!document.hidden){render();scheduleMovementRefresh()}
  },Math.max(0,60000-(Date.now()-movementLastCheck)));
}
document.addEventListener('visibilitychange',scheduleMovementRefresh);
const renderBeforeRoutes=render;
render=function(){renderBeforeRoutes();bindMovementLinks();scheduleMovementRefresh();window.BTGLive?.updateLabels();if(state.view==='movement'){$('#viewTitle').textContent='Main prop movement';$('#resultCount').textContent=`${visibleProps().filter(p=>movementValueSignal(p)).length} verified moves · ${visibleProps().length} props shown · yards, receptions & TDs · ${movementRefreshFailed?'Some feeds unavailable':'same sportsbook · checks about every minute'}`;const empty=$('#emptyState');if(!visibleProps().length){empty.hidden=false;empty.innerHTML='<strong>No verified main-line moves yet.</strong><span>Alternate ladders are excluded. We need two fresh observations from the same sportsbook. Shared history is loading or no comparable change is available yet. Refresh to retry; old mixed-line history is not used.</span>'}}}
const visibleBeforeMovementOnly=visibleProps;
visibleProps=function(){const list=visibleBeforeMovementOnly();if(state.view!=='movement')return list;const moved=props.filter(p=>movementValueSignal(p)),pool=moved.length?moved:props,seen=new Set();return pool.filter(p=>{const signal=movementDisplaySignal(p);if(!signal||seen.has(signal.id))return false;seen.add(signal.id);return true}).sort((a,b)=>(movementValueSignal(b)?.to.at||0)-(movementValueSignal(a)?.to.at||0)).slice(0,moved.length?100:24)};
function showDesktopPage(page,push=true){
  const valid=['props','live'];if(!valid.includes(page))page='props';
  document.body.dataset.desktopPage=page==='saved'?'props':page;
  if(['props','movement','saved'].includes(page))state.view=page==='props'?'board':page;
  initializedPages.add(page==='generator'?'generator':page);
  $$('.desktop-nav [data-view],.desktop-nav [data-nav-target]').forEach(item=>item.classList.toggle('active',(page==='props'&&item.dataset.view==='board')||(page==='movement'&&item.dataset.view==='movement')||item.dataset.navTarget===page));
  if(page==='parlays')renderParlays();
  if(page==='generator'){if(!mixerSetup){mixerSetup=true;setupParlayMixer()}else renderMixer()}
  render();window.BTGLive?.renderCenter();window.scrollTo({top:0,behavior:'auto'});
  if(push){const url=new URL(location.href);url.searchParams.set('desktop',page);history.pushState({desktop:page},'',url)}
}
$$('.desktop-nav [data-nav-target]').forEach(button=>button.onclick=()=>showDesktopPage(button.dataset.navTarget));
$$('.desktop-nav [data-view]').forEach(button=>button.onclick=()=>showDesktopPage(button.dataset.view==='board'?'props':button.dataset.view));
addEventListener('popstate',()=>{if(innerWidth>720)showDesktopPage(new URL(location.href).searchParams.get('desktop')||'props',false)});
if(innerWidth>720)showDesktopPage(new URL(location.href).searchParams.get('desktop')||'props',false);
const normalizeForMovement=normalizeLiveProps;
normalizeLiveProps=function(payload){
  window.BTGMovement?.observe(Array.isArray(payload?.data)?payload.data:[]);
  return normalizeForMovement(payload);
};
addEventListener('btg:preferences-loaded',event=>{preferences=upgradePreferences({...preferenceDefaults,...preferences,...event.detail});preferences.avoidSameGame=Boolean(preferences.avoidSameGame);preferences.maxParlayLegs=Math.max(2,Math.min(10,Number(preferences.maxParlayLegs)||8));preferences.books=Array.isArray(preferences.books)?preferences.books:[];localStorage.setItem('bet-this-guy-preferences',JSON.stringify(preferences));$('#wager').value=preferences.typicalWager;render()});
addEventListener('btg:saved-loaded',event=>{const merged=new Set([...state.saved,...(Array.isArray(event.detail)?event.detail:[])]);state.saved=merged;localStorage.setItem('propedge-saved',JSON.stringify([...merged]));render()});
initializeApp();

// Row-number bookmarks cannot identify a pick after a board refresh. Retain a
// separate reminder so the first new save does not silently erase migration UI.
const bookmarkRecoveryKey='btg-bookmark-recovery-v1';
let bookmarkRecovery=readStored(bookmarkRecoveryKey,{});
const legacyBookmarkCount=readStored('propedge-saved',[]).filter(value=>typeof value==='number').length;
if(legacyBookmarkCount&&!bookmarkRecovery.count){
  bookmarkRecovery={count:legacyBookmarkCount,dismissed:false};
  try{localStorage.setItem(bookmarkRecoveryKey,JSON.stringify(bookmarkRecovery))}catch{}
}
function renderBookmarkRecovery(){
  $('#bookmarkRecovery').hidden=!(bookmarkRecovery.count&&!bookmarkRecovery.dismissed);
  $('#legacyBookmarkCount').textContent=`${bookmarkRecovery.count||0} older bookmark${bookmarkRecovery.count===1?'':'s'}`;
}
function openBookmarkBoard(saved=false){
  selectedPlayer='';state.search='';state.boardMarket='All';state.boardGame='All';
  state.game='All';state.team='All';state.day='All';state.timeSlot='All';state.market='All';state.side='All';state.move='All';state.minEdge=0;state.minConf=0;state.oddsType='All';state.high=false;state.heat=null;
  $('#playerSearch').value='';
  if(innerWidth<=720){showMobilePage('props',true);setView(saved?'saved':'board')}
  else showDesktopPage(saved?'saved':'props');
  if(!saved)$('#playerSearch').focus();
}
if($('#openSavedProps'))$('#openSavedProps').onclick=()=>openBookmarkBoard(true);
$('#findBookmarkPicks').onclick=()=>openBookmarkBoard(false);
$('#dismissBookmarkRecovery').onclick=()=>{
  bookmarkRecovery.dismissed=true;
  try{localStorage.setItem(bookmarkRecoveryKey,JSON.stringify(bookmarkRecovery))}catch{}
  renderBookmarkRecovery();
};
renderBookmarkRecovery();

// Verdicts: a plain answer to "is this a good bet?" on every player-prop card.
// Uses the real edge against the no-vig consensus (p.rawEdge, never floored)
// and the number of books pricing both sides (p.pairedBooks), with the same
// 1% / three-book bar as official picks. Nearly every line sits between about
// -1% and -3.5% (the books' normal cut), so "Overpriced" starts at -3.5%.
const VERDICTS={
  send:{key:'send',icon:'✅',svg:icon('check','ico ico-send'),label:'Good value',line:'The best price beats the market’s fair price.'},
  flip:{key:'flip',icon:'⚖️',svg:icon('fair','ico ico-flip'),label:'Fair price',line:'Priced about right. No edge either way.'},
  read:{key:'read',icon:'⛔',svg:icon('over','ico ico-read'),label:'Overpriced',line:'The sportsbooks are charging more than usual here. Pass.'}
};
function propVerdict(p){
  const edge=Number(p?.rawEdge);
  if(!p||p.teamMarket||!Number.isFinite(edge))return null;
  // Lines rated on the cross-line curve (an estimate) need a bigger edge.
  if(edge>=(p.curve?1.5:1)&&(Number(p.pairedBooks)||0)>=3)return VERDICTS.send;
  if(edge<=-3.5)return VERDICTS.read;
  return VERDICTS.flip;
}
function plainOutcome(p){
  const market=String(p.market||'').toLowerCase(),line=Number(p.line);
  if(p.binary){
    const yes=p.side==='Over';
    if(/first/.test(market))return yes?'scores the first touchdown':'does not score the first touchdown';
    if(/last/.test(market))return yes?'scores the last touchdown':'does not score the last touchdown';
    if(/touchdown|\btd\b/.test(market))return yes?'scores a touchdown':'does not score a touchdown';
    return null;
  }
  if(!market||!Number.isFinite(line))return null;
  if(p.side==='Over')return Number.isInteger(line)?`has more than ${line} ${market}`:`has ${Math.ceil(line)}+ ${market}`;
  if(Number.isInteger(line))return `has fewer than ${line} ${market}`;
  const most=Math.floor(line);
  return most<=0?`has no ${market}`:`has ${most} or fewer ${market}`;
}
function plainBet(p){
  const odds=Number(recommendedOdds(p)),stake=Math.max(1,Number(preferences.typicalWager)||100),outcome=plainOutcome(p);
  const payout=odds>=100?odds/100:odds<=-100?100/Math.abs(odds):null;
  if(!payout||!outcome)return '';
  const dollars=value=>`$${Number.isInteger(value)?value:value.toFixed(2)}`;
  return `Bet ${dollars(stake)} → win ${dollars(Math.round(stake*payout*100)/100)} if ${p.player} ${outcome}.`;
}
function verdictPriceSentence(p){
  const verdict=propVerdict(p),price=`${formatOdds(recommendedOdds(p))} at ${p.bestBook||'the best available sportsbook'}`;
  if(verdict?.key==='send')return `The best price we found (${price}) pays better than the market’s fair price, so it is rated Good value.`;
  if(verdict?.key==='read')return `Even the best price we found (${price}) is worse than usual, so we rate it Overpriced.`;
  return `The best price we found (${price}) is about what the market thinks is fair, so it is rated Fair price, with no edge either way.`;
}
function verdictMarkup(p){
  const verdict=propVerdict(p);if(!verdict)return '';
  const bet=plainBet(p);
  return `<div class="verdict verdict-${verdict.key}" data-verdict="${verdict.key}"><div class="verdict-badge"><span class="verdict-icon" aria-hidden="true">${verdict.svg}</span><strong>${verdict.label}</strong></div><p class="verdict-line">${htmlEscape(verdict.line)}</p>${bet?`<p class="verdict-bet">${htmlEscape(bet)}</p>`:''}<p class="verdict-trend" data-verdict-trend="${p.id}" hidden></p><button type="button" class="verdict-share" data-share-prop="${p.id}">Share</button></div>`;
}
// Share: a ready-to-paste message through the phone's share sheet,
// or the clipboard where sharing isn't available. Fair price and Overpriced
// ratings say so honestly.
function shareText(p){
  const verdict=propVerdict(p),bet=plainBet(p),pick=`${p.player} ${p.binary?'':`${p.side} ${p.line} `}${p.market}`.replace(/\s+/g,' ').trim();
  const price=`${formatOdds(recommendedOdds(p))}${p.bestBook&&p.bestBook!=='Best available'?` at ${p.bestBook}`:''}`;
  if(verdict?.key==='send')return `✅ Good value: ${pick} (${price}). ${bet}`.trim();
  if(verdict?.key==='read')return `⛔ Overpriced: ${pick} (${price}). The sportsbooks are charging more than usual, so we pass.`;
  return `⚖️ Fair price: ${pick} (${price}). Priced about right, no edge either way. ${bet}`.trim();
}
async function shareProp(p,button){window.btgCount?.('share');
  const text=shareText(p),url=`${location.origin}/app`,label=button.textContent;
  const flash=message=>{button.textContent=message;setTimeout(()=>{if(button.isConnected)button.textContent=label},2200)};
  try{if(navigator.share){await navigator.share({text,url});return}}catch(error){if(error?.name==='AbortError')return}
  try{await navigator.clipboard.writeText(`${text} ${url}`);flash('Copied to clipboard')}catch{flash('Couldn’t copy on this device')}
}
const cardBeforeVerdict=card;
card=function(p,rank=-1,featured=false){
  let html=cardBeforeVerdict(p,rank,featured);
  if(state.view==='movement'||document.body.dataset.desktopPage==='movement')return html;
  // Rank badges ("#1 TOP PLAY") are only earned by bets the numbers back.
  if(propVerdict(p)?.key!=='send')html=html.replace(/<span class="top-play-badge">[\s\S]*?<\/span>/,'').replace(' top-play"','"');
  return html.replace(/<section class="mockup-pick">[\s\S]*?<\/section>/,section=>section+verdictMarkup(p));
};
// Trend notes: recent form as context only. The books already price it in,
// so it never changes the verdict.
const verdictTrends=new Map();
async function hydrateVerdictTrend(host,p){
  if(host.dataset.loaded)return;host.dataset.loaded='true';
  try{
    const key=savedPropKey(p);let text=verdictTrends.get(key);
    if(text===undefined){
      const payload=await playerStatsFor(p),recent=(payload.stats||[]).map(row=>({date:statDate(row),metric:propMetric(p,row)})).filter(item=>item.metric.value!==null).sort((a,b)=>(b.date?.getTime()||0)-(a.date?.getTime()||0)).slice(0,10);
      const hits=recent.filter(item=>hitAgainstLine(p,item.metric.value)===true).length;
      text=recent.length>=3?`Recent form: hit this in ${hits} of his last ${recent.length} games. Context only — the odds already account for it.`:'';
      verdictTrends.set(key,text);
    }
    if(text&&host.isConnected){host.textContent=text;host.hidden=false}
    const tag=document.querySelector(`[data-trend-tag="${p.id}"]`),short=String(text||'').match(/^(\S+) Trend: hit this in (\d+) of his last (\d+)/);
    if(tag&&short)tag.textContent=` · ${short[1]} ${short[2]} of last ${short[3]}`;
  }catch{}
}
const bindCardsBeforeVerdict=bindCards;let verdictObserver=null;
bindCards=function(){
  bindCardsBeforeVerdict();
  $$('[data-share-prop]').forEach(button=>button.onclick=event=>{event.stopPropagation();const p=props.find(item=>item.id===+button.dataset.shareProp);if(p)shareProp(p,button)});
  verdictObserver?.disconnect();
  const hosts=$$('[data-verdict-trend]'),start=host=>{const p=props.find(item=>item.id===+host.dataset.verdictTrend);if(p)hydrateVerdictTrend(host,p)};
  if(!hosts.length)return;
  if(typeof IntersectionObserver!=='function'){hosts.slice(0,12).forEach(start);return}
  // The note starts hidden (no size), so watch its visible verdict box instead.
  const observer=verdictObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){observer.unobserve(entry.target);const host=entry.target.querySelector('[data-verdict-trend]');if(host)start(host)}}),{rootMargin:'200px'});
  hosts.forEach(host=>observer.observe(host.closest('.prop-card')||host.closest('.verdict')||host));
};
// Honest headline: "Top props this week" only when at least one bet earned it.
const verdictGuideKey='btg-verdict-guide-dismissed';
const verdictGuideDismissed=()=>{try{return localStorage.getItem(verdictGuideKey)==='1'}catch{return false}};
$('#verdictGuideClose')&&($('#verdictGuideClose').onclick=()=>{try{localStorage.setItem(verdictGuideKey,'1')}catch{}$('#verdictGuide').hidden=true});
const renderBeforeVerdict=render;
render=function(){
  renderBeforeVerdict();
  const guide=$('#verdictGuide');
  if(guide&&guide.id)guide.hidden=verdictGuideDismissed()||state.view!=='board'||!$$('#propList .verdict').length;
  const title=$('#viewTitle'),count=$('#resultCount');
  if(!title||!count||title.textContent!=='Top props this week'||!$$('#propList .prop-card').length)return;
  const earned=$$('#propList .verdict-send').length,updated=count.textContent.split(' · ').pop();
  if(earned){count.textContent=`${earned} earned a Bet This Guy · ${count.textContent}`;return}
  title.textContent='No one’s earned a Bet This Guy yet';
  count.textContent=`We only stamp it when the numbers back it. Here are today’s closest calls · ${updated}`;
};

// Simpler menu: Bets · Parlays · Slip · More on phones, Bets · Live · Parlays ·
// More on desktop. The pages are unchanged; less-used ones live under More.
(function(){
  const sheet=$('#moreSheet'),mobileMore=$('#mobileMoreBtn'),desktopMore=$('#desktopMoreBtn'),panel=$('#desktopMorePanel');
  const morePages=[];
  // Settings sits in the desktop More panel (the header gear is phone-hidden).
  $$('[data-desktop-settings]').forEach(b=>b.onclick=()=>{panel&&(panel.hidden=true);desktopMore?.setAttribute('aria-expanded','false');$('#settingsBtn')?.click()});
  const syncMoreActive=()=>{
    const mobilePage=document.body.dataset.mobilePage,desktopPage=document.body.dataset.desktopPage;
    mobileMore?.classList.toggle('active',morePages.includes(mobilePage));
    desktopMore?.classList.toggle('active',morePages.includes(desktopPage)||desktopPage==='saved'||!!panel?.querySelector('.nav-link.active'));
  };
  if(sheet&&mobileMore){
    mobileMore.onclick=event=>{event.preventDefault();if(!sheet.open)sheet.showModal()};
    $('#moreSheetClose').onclick=()=>sheet.close();
    sheet.addEventListener('click',event=>{if(event.target===sheet)sheet.close()});
    sheet.querySelectorAll('[data-page-link]').forEach(link=>link.addEventListener('click',()=>{sheet.close();syncMoreActive()}));
    sheet.querySelector('[data-more-action="settings"]').onclick=()=>{sheet.close();$('#settingsBtn')?.click()};
    // On phones the theme and feed buttons live here instead of the header.
    const themeAction=sheet.querySelector('[data-more-action="theme"]'),feedAction=sheet.querySelector('[data-more-action="feed"]');
    if(themeAction)themeAction.onclick=()=>{sheet.close();$('#themeBtn')?.click()};
    if(feedAction)feedAction.onclick=()=>{sheet.close();$('#feedBtn')?.click()};
  }
  if(desktopMore&&panel){
    const close=()=>{panel.hidden=true;desktopMore.setAttribute('aria-expanded','false')};
    desktopMore.onclick=event=>{
      event.stopPropagation();
      if(!panel.hidden)return close();
      // The nav can scroll sideways, so place the panel on the page, not inside it.
      const box=desktopMore.getBoundingClientRect();panel.style.top=`${box.bottom+8}px`;panel.style.left=`${Math.max(12,Math.min(box.left,innerWidth-292))}px`;
      panel.hidden=false;desktopMore.setAttribute('aria-expanded','true');
    };
    panel.addEventListener('click',()=>{close();setTimeout(syncMoreActive,0)});
    document.addEventListener('click',event=>{if(!panel.hidden&&!panel.contains(event.target))close()});
    addEventListener('keydown',event=>{if(event.key==='Escape')close()});
    addEventListener('resize',close);
  }
  if(typeof MutationObserver==='function')new MutationObserver(syncMoreActive).observe(document.body,{attributes:true,attributeFilter:['data-mobile-page','data-desktop-page']});
  syncMoreActive();
})();

// Anonymous usage counts: batched metric names only (no cookies or IDs). A
// "seen before" flag stays in this browser to tell new from returning visits.
// Visiting /?me=1 marks this device as the owner's: nothing from it is counted
// (/?me=0 undoes it). The cookie lets the server skip pages it counts itself.
const btgOwner=(()=>{try{const q=new URLSearchParams(location.search).get('me');
  if(q==='1'||q==='0'){const on=q==='1';if(on)localStorage.setItem('btg-owner','1');else localStorage.removeItem('btg-owner');document.cookie=`btg_owner=${on?1:0}; Path=/; Max-Age=${on?315360000:0}; SameSite=Lax; Secure`;
    history.replaceState(null,'',location.pathname+location.hash);
    setTimeout(()=>{const n=document.createElement('div');n.className='owner-toast';n.setAttribute('role','status');n.textContent=on?'This device won’t be counted in site stats.':'This device is counted in site stats again.';document.body.append(n);setTimeout(()=>n.remove(),4000)},300)}
  return localStorage.getItem('btg-owner')==='1'}catch{return false}})();
// Where a visit came from, counted once per visit.
// utm_source=xbio is the link in our X bio (X's in-app browser sends no
// referrer, so bio taps used to count as direct). Other sites also count
// their own host (ref:<host>) so "other" can be broken down.
function btgSource(){try{const utm=new URLSearchParams(location.search).get('utm_source')||'',ref=document.referrer?new URL(document.referrer).hostname:'',v=(utm||ref).toLowerCase();
  if(ref&&!utm&&(ref===location.hostname||/(^|\.)betthisguy\.com$/.test(ref)))return null;if(!v)return 'src:direct';
  if(v==='xbio')return 'src:xbio';if(v==='xpost')return 'src:xpost';
  if(/reddit|redd\.it/.test(v))return 'src:reddit';if(/(^|\.)(x|twitter)\.com$|^t\.co$|^x$|twitter/.test(v))return 'src:x';if(/google\./.test(v)||v==='google')return 'src:google';
  if(/facebook|instagram|threads|tiktok|discord|t\.me|telegram|whatsapp|snapchat|linkedin/.test(v))return 'src:social';
  if(/bing\.|duckduckgo|yahoo\.|brave\.|ecosia|baidu|yandex/.test(v))return 'src:search';
  if(/mail|outlook|com\.google\.android\.gm/.test(v))return 'src:email';
  return 'src:other'}catch{return null}}
function btgRefHost(){try{const h=document.referrer?new URL(document.referrer).hostname.toLowerCase().replace(/^www\./,''):'';return /^[a-z0-9.-]{3,40}$/.test(h)&&!/(^|\.)betthisguy\.com$/.test(h)?`ref:${h}`:null}catch{return null}}
(function(){
  const queue=new Set();let timer=null;
  const flush=()=>{timer=null;if(!queue.size)return;const items=[...queue].slice(0,4);items.forEach(m=>queue.delete(m));if(queue.size)timer=setTimeout(flush,300);const body=JSON.stringify({m:items});try{if(navigator.sendBeacon?.('/api/hit',new Blob([body],{type:'application/json'})))return}catch{}try{fetch('/api/hit',{method:'POST',body,keepalive:true,headers:{'content-type':'application/json'}}).catch(()=>{})}catch{}};
  window.btgCount=metric=>{if(btgOwner)return;queue.add(metric);if(queue.size>=4)flush();else if(!timer)timer=setTimeout(flush,1500)};
  addEventListener('pagehide',flush);
  window.btgCountVisit=view=>{
    window.btgCount(view);
    try{if(!sessionStorage.getItem('btg-visit')){sessionStorage.setItem('btg-visit','1');window.btgCount(localStorage.getItem('btg-seen')?'visit:return':'visit:new');const src=btgSource();if(src)window.btgCount(src);if(src==='src:other'){const h=btgRefHost();if(h)window.btgCount(h)}localStorage.setItem('btg-seen','1')}}catch{}
  };
})();

// Market moved against us (Nov 25, Tim: the Edey Under went +105 to +120 after we posted). An open
// pick whose current price says its chance dropped 3+ points since we locked it: the market moved
// against this one, so we'd pass at today's price. App picks: the app's latest price; sportsbook
// picks: the last price on the trail. Display only: a posted pick stays on the record either way.
function btgMovedAgainst(r){try{
  if(!r||r.kind==='parlay'||['won','lost','push'].includes(r.result)||!(Date.parse(r.game_time||'')>Date.now()))return null;
  const pct=o=>{o=Number(o);if(!Number.isFinite(o)||Math.abs(o)<100)return null;return 100/(o>0?1+o/100:1+100/-o)};
  let from=null,to=null;
  if(r.pm){from=Number(r.pm.pct);to=r.pm.now==null?null:Number(r.pm.now)}
  else{const legs=JSON.parse(r.legs_json||'[]'),last=(Array.isArray(legs[0]?.priceTrail)?legs[0].priceTrail:[]).filter(p=>p&&p.o!=null&&Number(p.l??r.line)===Number(r.line)).at(-1);from=pct(r.odds);to=last?pct(last.o):null}
  return Number.isFinite(from)&&Number.isFinite(to)&&from-to>=3?{from:Math.round(from),to:Math.round(to)}:null}catch{return null}}
// First impression: a banner with last week's official record, a strip of
// last week's hits, a positive headline, verdict-first cards and a desktop
// board that uses the space an empty bet slip would take.
(function(){
  const oddsDecimal=o=>{o=Number(o);return o>=100?1+o/100:o<=-100?1+100/Math.abs(o):null};
  const money=v=>`${v<0?'−':'+'}$${Math.abs(Math.round(v)).toLocaleString('en-US')}`;
  // A bet the live box score has already decided (decidedEarly on a leg) shows
  // as won or lost right away, not "Provisional".
  const graded=r=>['won','lost','push'].includes(r.result)&&(r.status!=='provisional'||recordLegs(r).some(l=>l.decidedEarly));
  // A single voided because the player was ruled out before kickoff: why, or null.
  const voidOf=r=>{const l=recordLegs(r)[0];return r.kind!=='parlay'&&r.result==='push'&&l?.voided?(l.voidReason||'Ruled out'):null};
  // NBA picks are grouped by night (nba|<night>|...), NFL picks by week.
  const NBA=LEAGUE==='NBA';
  const weekOf=r=>(String(r.id||'').match(/^(?:official|nba)\|(\d{4}-\d{2}-\d{2})\|/)||[])[1]||(r.pm&&r.game_time?currentWeek(Date.parse(r.game_time)):null);
  // Mirrors the server: official weeks run Tuesday noon UTC to Tuesday noon UTC;
  // an NBA night is its Eastern date (6 hours back keeps late tips on it).
  const currentWeek=(now=Date.now())=>{if(NBA)return new Date(now-6*3600000).toISOString().slice(0,10);const d=new Date(now-12*3600000);d.setUTCHours(0,0,0,0);d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+5)%7);return d.toISOString().slice(0,10)};
  // A later NBA night as a heading: "Fri, Oct 23 · tomorrow".
  const nightLabel=n=>{const d=new Date(`${n}T12:00:00Z`),next=new Date(Date.parse(`${currentWeek()}T12:00:00Z`)+86400000).toISOString().slice(0,10);return `${d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'})}${n===next?' · tomorrow':''}`};
  const recordLegs=r=>{try{const legs=JSON.parse(r.legs_json||'[]');return Array.isArray(legs)?legs:[]}catch{return []}};
  // The record is always at $100 a single and $25 a parlay; open picks show
  // what the viewer's own bet (Settings) wins.
  let heroStake=100,heroParlay=25,heroOpen=[100,25];
  const viewerStake=()=>100;
  const myStake=r=>r.kind==='parlay'?parlayStake():wagerStake();
  const stakeText=()=>`$${heroStake.toLocaleString('en-US',{maximumFractionDigits:2})}`;
  // Parlays posted from Oct 12, 2026 on are a quarter unit; earlier ones a full unit.
  const share=r=>r.kind==='parlay'?(String(r.posted_at||'')>='2026-10-12T18:00:00Z'?1:4)*heroParlay/heroStake:1;
  // Same rule as the server's recordPay: a pushed parlay leg drops out of the
  // price; the same-game cut stays only while two remaining legs share a game.
  // Prediction parlays keep their after-fee price (the app's parlay fee isn't in the legs).
  const parlayDec=r=>{if(r.pm)return oddsDecimal(r.combined_odds);let legs=[];try{legs=JSON.parse(r.legs_json||'[]')}catch{}if(!legs.length||!legs.every(l=>['won','push'].includes(l.result)))return oddsDecimal(r.combined_odds);const live=legs.filter(l=>l.result==='won');if(!live.length)return 1;const d=live.reduce((t,l)=>t*(oddsDecimal(l.odds)||1),1);return new Set(live.map(l=>l.gameId||l.team||l.player)).size<live.length?1+(d-1)*.8:d};
  const payout=r=>{const d=r.kind==='parlay'?parlayDec(r):oddsDecimal(r.odds),k=heroStake*share(r);return r.result==='won'&&d?k*(d-1):r.result==='lost'?-k:0};
  // Same comparison as the results page: same line only, 0.05% tolerance.
  const beatClose=r=>{
    if(r.kind!=='prop'||!r.closing_captured_at||r.closing_odds==null)return null;
    if(r.closing_line!=null&&r.line!=null&&Math.abs(Number(r.closing_line)-Number(r.line))>0.01)return null;
    const posted=oddsDecimal(r.odds),close=oddsDecimal(r.closing_odds);
    return posted&&close?(posted/close-1)*100>0.05:null;
  };
  const pickName=r=>{
    if(r.kind==='parlay'){const legs=recordLegs(r);return {title:`${legs.length}-leg parlay`,detail:legs.map(l=>l.player).join(' + ')}}
    const binary=/touchdown/i.test(r.market||'')&&Number(r.line)===0.5;
    return {title:r.player,detail:binary?`${r.side==='Under'?'No ':''}${r.market}`:`${r.side} ${r.line} ${r.market}`};
  };
  const weekLabel=(week,current)=>{
    if(NBA){const yesterday=new Date(Date.parse(current+'T00:00:00Z')-86400000).toISOString().slice(0,10);
      if(week===current)return 'TONIGHT SO FAR';if(week===yesterday)return 'LAST NIGHT';
      return `NIGHT OF ${new Date(week+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}).toUpperCase()}`}
    const last=new Date(Date.parse(current+'T00:00:00Z')-7*86400000).toISOString().slice(0,10);
    if(week===current)return 'THIS WEEK SO FAR';
    if(week===last)return 'LAST WEEK';
    return `WEEK OF ${new Date(week+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}).toUpperCase()}`;
  };
  function summarise(rows,now=Date.now(),stake=100){
    heroStake=stake;
    const current=currentWeek(now),weeks=new Map();
    for(const r of rows){const w=weekOf(r);if(w)(weeks.get(w)||weeks.set(w,[]).get(w)).push(r)}
    const ordered=[...weeks.keys()].sort().reverse();
    // A finished earlier week first; the current week only once it has real volume.
    const week=ordered.find(w=>w<current&&weeks.get(w).some(r=>r.kind==='prop'&&graded(r)))||ordered.find(w=>weeks.get(w).filter(r=>r.kind==='prop'&&graded(r)).length>=5);
    if(!week)return null;
    const list=weeks.get(week),props=list.filter(r=>r.kind==='prop'&&graded(r)),parlays=list.filter(r=>r.kind==='parlay'&&graded(r));
    const count=(items,res)=>items.filter(r=>r.result===res).length;
    const closes=props.map(beatClose).filter(v=>v!==null);
    return {
      week,label:weekLabel(week,current),
      wins:count(props,'won'),losses:count(props,'lost'),pushes:props.filter(r=>r.result==='push'&&!voidOf(r)).length,profit:props.reduce((s,r)=>s+payout(r),0),
      parlayWins:count(parlays,'won'),parlayLosses:count(parlays,'lost'),parlayProfit:parlays.reduce((s,r)=>s+payout(r),0),
      beat:closes.filter(Boolean).length,tracked:closes.length,
      // Singles and parlays alternate, biggest payouts first in each.
      picks:list.filter(r=>(r.kind==='prop'||r.kind==='parlay')&&graded(r)).sort((a,b)=>({won:0,push:1,lost:2}[a.result]??3)-({won:0,push:1,lost:2}[b.result]??3)||payout(b)-payout(a)),
      hits:(()=>{const won=kind=>list.filter(r=>r.kind===kind&&graded(r)&&r.result==='won').sort((a,b)=>payout(b)-payout(a)),a=won('prop'),b=won('parlay'),out=[];for(let i=0;out.length<12&&(i<a.length||i<b.length);i++){if(a[i])out.push(a[i]);if(b[i]&&out.length<12)out.push(b[i])}return out})()
    };
  }
  window.BTGFirstImpression={summarise,currentWeek,hitDetails:r=>hitDetails(r),pickDetails:r=>pickDetails(r),officialNow:(rows,now)=>officialNow(rows,now)};
  // Details sheet for a finished pick: the exact bet, the result, and how the
  // price moved from posting to kickoff.
  const when=iso=>{const d=new Date(iso);return Number.isFinite(d.getTime())?d.toLocaleString([],{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):''};
  const legText=l=>{const binary=/touchdown/i.test(l.market||'')&&Number(l.line)===0.5;return binary?`${l.side==='Under'?'No ':''}${l.market}`:`${l.side} ${l.line} ${l.market}`};
  const moveOf=(line,close,side)=>{const a=Number(line),b=Number(close);if(line==null||close==null||!Number.isFinite(a)||!Number.isFinite(b)||Math.abs(a-b)<=.01)return null;return {line:b,ourWay:String(side).toLowerCase()==='under'?b<a:b>a}};
  function sparkline(points,endLabel='Final'){
    const pts=points.filter(p=>Number.isFinite(p.t)&&oddsDecimal(p.o));if(pts.length<3)return '';
    const w=280,h=64,t0=pts[0].t,t1=pts.at(-1).t||t0+1,ds=pts.map(p=>oddsDecimal(p.o)),lo=Math.min(...ds),hi=Math.max(...ds),span=hi-lo||1;
    const xy=pts.map((p,i)=>[8+(w-16)*((p.t-t0)/((t1-t0)||1)),8+(h-16)*(1-(ds[i]-lo)/span)]);
    return `<svg class="hit-spark" viewBox="0 0 ${w} ${h}" role="img" aria-label="Price from ${formatOdds(pts[0].o)} to ${formatOdds(pts.at(-1).o)}"><polyline points="${xy.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}"/>${xy.map((p,i)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i===0||i===xy.length-1?3.5:2}"/>`).join('')}</svg><div class="hit-spark-labels"><span>Posted ${htmlEscape(formatOdds(pts[0].o))}</span><span>Higher = pays more</span><span>${endLabel} ${htmlEscape(formatOdds(pts.at(-1).o))}</span></div>`;
  }
  function legMovement(leg,postedAt,closeOdds,closeLine,closeAt){
    const rows=[];
    const trail=(Array.isArray(leg.priceTrail)?leg.priceTrail:[]).filter(p=>p.o!=null).map(p=>({t:p.t,o:p.o}));
    const points=[{t:Date.parse(postedAt),o:leg.odds},...trail,...(closeOdds!=null&&!moveOf(leg.line,closeLine,leg.side)?[{t:Date.parse(closeAt)||Date.parse(leg.gameTime),o:closeOdds}]:[])];
    const chart=sparkline(points);
    const move=moveOf(leg.line,closeLine,leg.side);
    if(move)rows.push(`<p class="hit-move ${move.ourWay?'up':'down'}">Line moved to ${htmlEscape(move.line)} before kickoff (${move.ourWay?'in your favour':'against you'})</p>`);
    else if(closeOdds!=null){
      const a=oddsDecimal(leg.odds),b=oddsDecimal(closeOdds),edge=a&&b?(a/b-1)*100:0,label=edge>.05?'Better than the final price':edge<-.05?'Worse than the final price':'Same as the final price';
      rows.push(`<p class="hit-move ${edge>.05?'up':edge<-.05?'down':''}">Posted ${htmlEscape(formatOdds(leg.odds))} → final ${htmlEscape(formatOdds(closeOdds))} · ${label}${Math.abs(edge)>.05?` (${edge>0?'+':'−'}${Math.abs(edge).toFixed(1)}% payout)`:''}</p>`);
    }else rows.push('<p class="hit-move">Final price before kickoff wasn’t recorded for this one.</p>');
    return chart+rows.join('');
  }
  // One sheet for every official pick (locked, hit, lost, push), built by the
  // shared BTGSheet renderer so board props, picks and parlays all look alike.
  // "Bet at BetMGM": opens the book the pick was locked at (one book for every
  // leg on a parlay), and copies the bet so it's quick to find there.
  function bookAction(r,legs,done){
    const start=Date.parse(r.game_time||legs[0]?.gameTime||''),books=[...new Set(legs.map(l=>l.book).filter(Boolean))];
    if(done||!(start>Date.now())||books.length!==1)return [];
    const url=sportsbookDestination(books[0]);if(!url)return [];
    const text=r.kind==='parlay'?legs.map(l=>`${l.player} ${legText(l)}`).join(' + '):`${r.player} ${legText({side:r.side,line:r.line,market:String(r.market||'')})}`;
    return [{label:`Bet at ${books[0]}`,icon:"external",wide:true,onClick:()=>{window.btgCount?.('book:'+normalizeBookName(books[0]));try{navigator.clipboard?.writeText(text)?.catch?.(()=>{})}catch{}window.open(url,'_blank','noopener')}}];
  }
  // Bet tracking is gone (people track bets in their own apps), so no "I bet this".
  function betAction(){return []}
  function recordModel(r){
    const legs=recordLegs(r),isParlay=r.kind==='parlay',odds=isParlay?r.combined_odds:r.odds,done=graded(r),d=oddsDecimal(odds),first=legs[0]||{};
    const chip=done?{won:{cls:'g',icon:'check',text:'Hit'},lost:{cls:'r',icon:'over',text:'Lost'},push:{cls:'n',icon:'fair',text:voidOf(r)?'Void':'Push'}}[r.result]:r.status==='provisional'?{cls:'n',icon:'fair',text:'Provisional'}:{cls:'n',icon:'lock',text:r.pm?'Prediction pick · Locked':'Official pick · Locked'};
    const bet=isParlay?legs.map(l=>l.player).join(' + '):(t=>t.charAt(0).toUpperCase()+t.slice(1))(legText({side:r.side,line:r.line,market:String(r.market||'').toLowerCase()}));
    const team=String(first.team||'').replace(' · ',' '),game=[isParlay?`${new Set(legs.map(l=>l.gameId||l.team)).size} game${new Set(legs.map(l=>l.gameId||l.team)).size===1?'':'s'}`:team,when(r.game_time||first.gameTime),done?(r.status==='provisional'?'Decided in game':'Final'):''].filter(Boolean).join(' · ');
    // How far ahead it posted: "26 hours before tip-off".
    const ahead=(()=>{const m=(Date.parse(r.game_time||first.gameTime||'')-Date.parse(r.posted_at||''))/60000;if(!(m>0))return '';const start=r.sport==='NBA'||String(r.id||'').startsWith('nba|')||String(r.eventId||r.event_id||'').startsWith('NBA--')?'tip-off':'kickoff';return `${m>=120?`${Math.round(m/60)} hours`:m>=60?'1 hour':`${Math.round(m)} min`} before ${start}`})();
    const posted=[first.book&&!isParlay?first.book:'',when(r.posted_at),ahead].filter(Boolean).join(' · ');
    const rows=[];
    if(!isParlay){
      if(done&&voidOf(r)){rows.push(['Result',`${voidOf(r)} before kickoff · bet voided, stake back`,'']);rows.push(['Posted at',posted,''])}
      else if(done){const unit=String(r.market||'').toLowerCase(),v=first.actualValue!=null?`${first.minimumOnly?'At least ':''}${first.actualValue} ${Number(first.actualValue)===1?unit.replace(/s$/,''):unit}${first.noStats?' · played, no stats recorded':''}`:'—';rows.push(['Result',v,r.result==='won'?'pos':r.result==='lost'?'neg':'']);
        if(first.originalValue!=null&&Number(first.originalValue)!==Number(first.actualValue))rows.push(['Stat correction',`Regraded: the early box score said ${first.originalValue}, the official stat is ${first.actualValue}${first.originalResult&&first.originalResult!==r.result?` (first graded ${first.originalResult==='won'?'a win':first.originalResult==='lost'?'a loss':'a push'})`:''}. Our record uses the official stat.`,'']);rows.push(['Posted at',posted,'']);
        const move=moveOf(r.line,r.closing_line,r.side);
        if(move)rows.push(['Closing line',`${move.line} · ${move.ourWay?'moved our way':'moved against us'}`,move.ourWay?'pos':'']);
        else if(r.closing_odds!=null){const a=oddsDecimal(r.odds),c=oddsDecimal(r.closing_odds),e=a&&c?(a/c-1)*100:0;rows.push(['Closing price',`${formatOdds(r.closing_odds)} · ${e>.05?'we beat the close':e<-.05?'close was better':'same as the close'}`,e>.05?'pos':''])}
        else rows.push(['Closing price','Not recorded',''])}
      else{rows.push(['Locked at',posted,'']);
        const last=(Array.isArray(first.priceTrail)?first.priceTrail:[]).filter(p=>p&&p.o!=null).at(-1);if(last){const a=oddsDecimal(r.odds),b=oddsDecimal(last.o),mv=btgMovedAgainst(r);rows.push(['Price now',`${formatOdds(last.o)}${mv?' · the market moved against this one since we posted. We’d pass at today’s price.':a&&b&&b<a-1e-9?' · you got the better price':a&&b&&b>a+1e-9?' · better now':''}`,mv?'neg':a&&b&&b<a-1e-9?'pos':''])}}
    }else{rows.push(['Posted',when(r.posted_at),''])}
    // Prediction picks: the app and its chance, the fair chance, and the price.
    if(r.pm){if(isParlay)rows.unshift(['App',`${r.pm.exchange} · ${r.pm.pct}% chance`,'']);
      if(!done&&r.pm.now!=null){const fair=r.pm.fair,gone=fair&&r.pm.now>=fair-1,mv=btgMovedAgainst(r);rows.push(['App price now',`${r.pm.now}% on ${r.pm.exchange}${mv?` · the market moved against this one since we posted (${mv.from}% to ${mv.to}%). We’d pass at today’s price.`:gone?' · past our price, skip':r.pm.now<=r.pm.pct?' · same or better than we locked':' · still under fair'}`,mv||gone?'neg':'pos'])}
      for(let i=rows.length-1;i>=0;i--)if(/^(vs fair price|Price now)$/.test(rows[i][0]))rows.splice(i,1)}
    const legRows=isParlay?legs.map(l=>({title:l.player,text:`${legText(l)}${l.voided?` · ${l.voidReason||'Ruled out'}, leg voided`:''}`,odds:r.pm?(l.odds!=null?`${Math.round(100/oddsDecimal(l.odds))}%`:''):formatOdds(l.odds),result:done||l.result?l.result:null,onClick:()=>openLegSheet(l,r)})):null;
    const trail=isParlay?[]:(Array.isArray(first.priceTrail)?first.priceTrail:[]).filter(p=>p&&p.o!=null).map(p=>p.o);
    const close=done&&!isParlay&&r.closing_odds!=null&&!moveOf(r.line,r.closing_line,r.side)?[r.closing_odds]:[];
    const points=[odds,...trail,...close].filter(o=>o!=null);
    // Share card (Nov 25, Tim): the server's ready-to-share image (lock time, last 5 vs the line),
    // square for the share sheet, plus Wide / Square buttons that open the PNG to save or post.
    const cardUrl=size=>`/api/share-card.png?id=${encodeURIComponent(r.id)}&size=${size}`;
    const cardFile=async()=>{try{const res=await fetch(cardUrl('square'));if(!res.ok)return null;const b=await res.blob();return new File([b],`bet-this-guy-${String(r.player||'pick').toLowerCase().replace(/[^a-z0-9]+/g,'-')}.png`,{type:'image/png'})}catch{return null}};
    const cardActs=isParlay?[]:[{label:'Wide graphic',icon:'layers',onClick:()=>{window.btgCount?.('funnel:card-wide');window.open(cardUrl('wide'),'_blank','noopener')}},{label:'Square graphic',icon:'layers',onClick:()=>{window.btgCount?.('funnel:card-square');window.open(cardUrl('square'),'_blank','noopener')}}];
    const pmShare={text:'Share',icon:'share',primary:false,wide:true,...(isParlay?{}:{image:cardFile}),share:`Bet This Guy prediction pick: ${isParlay?`${legs.length}-leg parlay`:`${r.player} ${bet}`} (${r.pm?.pct}% on ${r.pm?.exchange}) · ${location.origin}`};
    const pmOffer=r.pm&&!done?window.BTGApps?.offer?.(r.pm.exchange):null;
    // The case for the pick, the player's last 10 and Add to slip (singles).
    const sp=isParlay?null:statsProp({...first,player:r.player,market:r.market,line:r.line,side:r.side,odds:r.odds,gameTime:r.game_time||first.gameTime,sport:recSport(r)});
    let why=isParlay?null:r.pm?betWhy({done,need:r.pm.pct,fair:r.pm.fair,where:r.pm.exchange,pm:true,afterFee:r.netOdds!=null&&Number(r.netOdds)!==Number(r.odds)}):(()=>{const d0=oddsDecimal(r.odds),e=Number(first.edge);return d0&&Number.isFinite(e)?betWhy({done,need:100/d0,fair:100/d0+e,where:first.book||'The book',price:formatOdds(r.odds)}):null})();
    const now=!isParlay&&!done?boardPropNow(r):null,boardP=now&&(!now.moved||now.moved.ourWay)?now.p:null;
    if(now?.moved)rows.push(['Line now',now.moved.ourWay?`${r.side} ${now.moved.line}: moved from ${now.moved.from} in your favor. Add to slip uses ${now.moved.line}.`:`${r.side} ${now.moved.line}: moved from ${now.moved.from} against this pick. We'd pass at the new number.`,now.moved.ourWay?'pos':'']);
    return {chip,live:done?null:()=>sheetLive(r),title:isParlay?`${legs.length}-leg ${legs.some(l=>l.sameGame)?'same-game ':''}parlay`:r.player,photo:isParlay?null:r.player,sport:sp?.sport,why,statsProp:sp,
      slip:boardP?{inSlip:()=>state.slip.some(x=>x.key===slipSelectionKey(boardP,r.side==='Under'?'Under':'Over')),toggle:()=>toggleLeg(boardP,r.side==='Under'?'Under':'Over',slipPmOf(r))}:isParlay&&!done&&parlayLegsFor(r)?{inSlip:()=>Boolean(parlayLegsFor(r)?.every(l=>state.slip.some(x=>x.key===slipSelectionKey(l.p,l.side)))),toggle:()=>addParlayToSlip(r)}:null,bet,game,price:r.pm?`${r.pm.pct}%`:formatOdds(odds),
      // Alerts prompt for anyone without alerts or pick emails: right after a hit, or on an open pick.
      alert:document.documentElement.classList.contains('alerts-on')||(()=>{try{return localStorage.getItem('btg-email-sub')==='1'}catch{return false}})()?null:done&&r.result==='won'?{title:'This one hit. Get the next one first.',text:'Picks lock at a price, and the price moves. Alerts get you the next pick the second it posts.'}:!done?{title:'Get the next pick the second it locks',text:'Prices move fast after we post. Free alerts by phone or email, with the price and the sportsbook.'}:null,
      note:pmOffer?`Partner offer: new to ${r.pm.exchange}? Use code ${pmOffer.code}${pmOffer.offer?`: ${pmOffer.offer}`:''}. Open ${r.pm.exchange} copies the code for you. Age limits and terms apply. We earn a commission on sign-ups; it never changes our picks.`:'',stake:`$${(done?heroStake*share(r):myStake(r)).toLocaleString('en-US',{maximumFractionDigits:2})}`,
      money:done?money(payout(r)):d?(r.pm?pmPays(myStake(r),d):bookPays(myStake(r),d)):'—',moneyCls:done?(r.result==='won'?'pos':r.result==='lost'?'neg':''):'pos',
      rows,legs:legRows,chart:points.length>=2?{label:done?'Price posted → kickoff':'Price since posted',points}:null,
      actions:r.pm?[...betAction(r,legs,done),...(!done&&window.BTGApps?.link(r.pm.exchange)?[{label:`Bet on ${r.pm.exchange}`,icon:'external',wide:true,onClick:()=>{const app=String(r.pm.exchange).toLowerCase();window.btgCount?.(`app:${app}`);
        // With a partner code, the tap also copies the code for the app's sign-up screen.
        if(pmOffer){try{navigator.clipboard?.writeText(pmOffer.code).then(()=>window.btgCount?.(`partner:${app}:copy`)).catch(()=>{})}catch{}}
        window.open(window.BTGApps.link(r.pm.exchange),'_blank','noopener')}}]:[]),{...pmShare,label:'Share'},...cardActs]:[...betAction(r,legs,done),...bookAction(r,legs,done),{label:done&&r.result==='won'?'Share this hit':'Share',icon:'share',primary:false,wide:true,image:isParlay?()=>window.BTGShareCard?.official?.(r):cardFile,share:`${done&&r.result==='won'?'✅ Hit':'Bet This Guy pick'}: ${isParlay?`${legs.length}-leg parlay (${formatOdds(odds)})`:`${r.player} ${bet} (${formatOdds(odds)})`} · ${location.origin}`},...cardActs],
      // Timestamp proof: the pick's own X post (NBA: the night's card), posted before the game.
      links:[...(/^\d{5,25}$/.test(String(r.x_id||''))&&!r.pm?[{text:`Posted on X before ${r.sport==='NBA'||String(r.id||'').startsWith('nba|')?'tip-off':'kickoff'} ›`,href:`https://x.com/i/web/status/${r.x_id}`,external:true,onClick:()=>window.btgCount?.('sheet:xproof')}]:[]),...(isParlay?[]:[{text:`${String(r.player||'').split(' ').slice(-1)[0]}’s stats & game log ›`,onClick:()=>openPlayerProfile(statsProp({...first,player:r.player,market:r.market,line:r.line,side:r.side,odds:r.odds,gameTime:r.game_time||first.gameTime}))},{text:`Every pick we’ve made on ${String(r.player||'').split(' ').slice(-1)[0]} ›`,href:`/player/${String(r.player||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/['’.]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}`,onClick:()=>window.btgCount?.('sheet:player-page')}]),{text:'See every pick on Results ›',href:'/trust#official'}]};
  }
  // One parlay leg on the same bet screen: its own price, case and last 10.
  function openLegSheet(l,r){
    const pm=!!r.pm,o=pm?(l.netOdds??l.odds):l.odds,d0=oddsDecimal(o),need=d0?100/d0:null,e=Number(l.edge);
    const fair=pm&&Number.isFinite(Number(l.fair))?Number(l.fair):need!=null&&Number.isFinite(e)?need+e:null;
    const sp=statsProp({...l,sport:recSport(r)}),bp=graded(r)?null:boardPropFor(l),side=l.side==='Under'?'Under':'Over';
    window.BTGSheet.open({chip:{cls:'n',icon:'layers',text:`Leg of a ${recordLegs(r).length}-leg parlay`},title:l.player,photo:l.player,sport:sp.sport,
      bet:(t=>t.charAt(0).toUpperCase()+t.slice(1))(legText({...l,market:String(l.market||'').toLowerCase()})),game:[String(l.team||'').replace(' · ',' '),when(l.gameTime||r.game_time)].filter(Boolean).join(' · '),
      price:pm?(need?`${Math.round(need)}%`:'—'):formatOdds(o),stake:stakeText(wagerStake()),moneyLabel:`As a single, ${stakeText(wagerStake())}`,money:d0?(pm?pmPays(wagerStake(),d0):bookPays(wagerStake(),d0)):'—',moneyCls:'pos',
      why:(betWhy({need,fair,where:pm?r.pm.exchange:(l.book||'The book'),price:formatOdds(o),pm})),statsProp:sp,
      slip:bp?{inSlip:()=>state.slip.some(x=>x.key===slipSelectionKey(bp,side)),toggle:()=>toggleLeg(bp,side)}:null,
      rows:l.result?[['Result',l.result==='won'?'Hit':l.result==='lost'?'Missed':l.result,l.result==='won'?'pos':l.result==='lost'?'neg':'']]:[],
      actions:[{label:'Back to the parlay',wide:true,onClick:()=>openPick(r)}],
      links:[{text:`${String(l.player||'').split(' ').slice(-1)[0]}’s stats & game log ›`,onClick:()=>openPlayerProfile(sp)}]});
  }
  window.BTGOpenLeg=openLegSheet;
  const hitDetails=r=>window.BTGSheet.render(recordModel(r)),pickDetails=hitDetails;
  function openPick(r){if(!r)return;window.btgCount?.('hit:open');window.BTGSheet.open(recordModel(r))}
  const openHit=openPick;
  // Swipe down to close a bottom sheet (when its content is scrolled to the top).
  const swipeClose=dialog=>{if(!dialog||dialog.dataset.swipe)return;dialog.dataset.swipe='1';let y0=null,dy=0;
    dialog.addEventListener('touchstart',e=>{if(dialog.scrollTop>0||e.touches.length!==1){y0=null;return}y0=e.touches[0].clientY;dy=0;dialog.style.transition='none'},{passive:true});
    dialog.addEventListener('touchmove',e=>{if(y0===null)return;dy=e.touches[0].clientY-y0;if(dy>0)dialog.style.transform=`translateY(${dy}px)`},{passive:true});
    const end=()=>{if(y0===null)return;y0=null;dialog.style.transition='transform .2s ease';if(dy>90){dialog.style.transform='translateY(100%)';setTimeout(()=>{dialog.close?.();dialog.style.transform='';dialog.style.transition=''},190)}else dialog.style.transform=''};
    dialog.addEventListener('touchend',end);dialog.addEventListener('touchcancel',end)};
  ['#hitDialog','#parlayDetailDialog'].forEach(sel=>swipeClose($(sel)));
  if($('#hitDialog')){const dialog=$('#hitDialog');$('#hitDialogClose').onclick=()=>dialog.close?.();dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close?.()})}
  // A period label in sentence case: Last week, This week so far, Week of Oct 6, Last night, Night of Oct 27.
  const periodText=label=>{const m=String(label).match(/^(WEEK|NIGHT) OF (\w)(\w*) (.*)$/);return m?`${m[1].charAt(0)+m[1].slice(1).toLowerCase()} of ${m[2]}${m[3].toLowerCase()} ${m[4]}`:label.charAt(0)+label.slice(1).toLowerCase()};
  const periodOwner=label=>({'LAST WEEK':'last week’s','THIS WEEK SO FAR':'this week’s','LAST NIGHT':'last night’s','TONIGHT SO FAR':'tonight’s'})[label]||(NBA?'that night’s':'that week’s');
  function renderHero(s){
    const hero=$('#heroBanner'),strip=$('#hitsStrip');if(!hero)return;
    if(!s){hero.hidden=false;return}
    $('#heroEyebrow').textContent='OFFICIAL RECORD';
    $('#heroTitle').innerHTML=`${htmlEscape(periodText(s.label))} <b>${s.wins}–${s.losses}${s.pushes?`–${s.pushes}`:''}</b> <span class="hero-profit ${s.profit>=0?'up':'down'}">${htmlEscape(money(s.profit))}</span>`;
    // Lead with the season once it has real volume; last week opens below.
    const season=heroSeason&&heroSeason.wins+heroSeason.losses>=5?heroSeason:null,weekTitle=$('#heroTitle').innerHTML;
    if(season){const net=season.profit,pn=season.parlayProfit||0,pl=(season.parlayWins||0)+(season.parlayLosses||0);
      // One record, singles and parlays together, like the prediction view; the split opens below (Oct 31).
      const all=net+pn;$('#heroTitle').innerHTML=`${NBA?'NBA record':'NFL record'} <span class="hero-profit ${all>=0?'up':'down'}">${htmlEscape(money(all))}</span> <b>${season.wins+(season.parlayWins||0)}–${season.losses+(season.parlayLosses||0)}${season.pushes?`–${season.pushes}`:''}</b>`}
    const stats=[[money(s.profit),`betting ${stakeText()} a pick`,s.profit>=0?'up':'down']];
    if(s.tracked)stats.push([`${s.beat} of ${s.tracked}`,'beat the kickoff price','']);
    if(s.parlayWins+s.parlayLosses)stats.push([`${s.parlayWins}–${s.parlayLosses}`,`parlays · ${money(s.parlayProfit)}`,s.parlayProfit>=0?'up':'down']);
    $('#heroStats').innerHTML=stats.map(([value,label,tone])=>`<div class="hero-stat ${tone}"><strong>${htmlEscape(value)}</strong><span>${htmlEscape(label)}</span></div>`).join('');
    $('#heroNote').textContent=`Singles at ${stakeText()} a pick and parlays at $25, at the posted price. Past results don’t guarantee future ones.`;
    hero.hidden=false;document.body.classList.add('has-hero');
    // Tap the record to see every graded pick from that week, hits first.
    if(s.picks?.length||season){
      const label=periodOwner(s.label);
      $('#heroTitle').innerHTML=`<button type="button" class="hero-toggle" id="heroToggle" aria-expanded="false" aria-controls="heroPicks" aria-label="${htmlEscape(`Show ${label} picks`)}">${$('#heroTitle').innerHTML}<i aria-hidden="true"><svg class="ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></i></button>`;
      let panel=$('#heroPicks');if(!panel){panel=document.createElement('div');panel.id='heroPicks';panel.className='hero-picks';hero.append(panel)}
      panel.hidden=true;
      const tag={won:['g','check','Hit'],lost:['r','over','Lost'],push:['n','fair','Push']};
      const sstat=(value,label,tone='')=>`<div><strong class="${tone}">${htmlEscape(value)}</strong><span>${htmlEscape(label)}</span></div>`;
      const split=season?`<div class="pm-hero-stats">${sstat(`${season.wins}–${season.losses}${season.pushes?`–${season.pushes}`:''}`,`singles · ${money(season.profit)}`,season.profit>=0?'up':'down')}${sstat(`${season.parlayWins||0}–${season.parlayLosses||0}`,`parlays · ${money(season.parlayProfit||0)}`,(season.parlayProfit||0)>=0?'up':'down')}${season.tracked?sstat(`${season.beat} of ${season.tracked}`,`beat the ${NBA?'tip-off':'kickoff'} price`):''}</div><p class="pm-hero-note">Singles at ${htmlEscape(stakeText())} a pick, parlays at $25, at the posted price. <a href="/trust#methodology">Why beating the ${NBA?'tip-off':'kickoff'} price matters</a></p>`:'';
      panel.innerHTML=`${split}${season&&s.picks?.length?`<p class="hp-week">${weekTitle}</p>`:''}<ul>${s.picks.map((r,i)=>{const n=pickName(r),odds=r.kind==='parlay'?r.combined_odds:r.odds,[cls,ic,txt]=voidOf(r)?['n','fair','Void']:tag[r.result]||tag.push,net=payout(r);return `<li><button type="button" data-hero-pick="${i}" aria-label="${htmlEscape(`${txt}: ${n.title}, ${n.detail}`)}"><span class="hp-tag ${cls}">${icon(ic)}${txt}</span><span class="hp-name"><strong>${htmlEscape(n.title)}</strong><small>${htmlEscape(n.detail)}</small></span><span class="hp-num"><b>${htmlEscape(formatOdds(odds))}</b><small class="${net>0?'up':net<0?'down':''}">${htmlEscape(money(net))}</small></span></button></li>`}).join('')}</ul><a class="hp-all" href="/trust#official">Every pick on Results →</a>`;
      panel.querySelectorAll('[data-hero-pick]').forEach(b=>b.onclick=()=>openHit(s.picks[+b.dataset.heroPick]));
      const toggle=$('#heroToggle');toggle.onclick=()=>{const open=panel.hidden;panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));hero.classList.toggle('open',open);if(open)window.btgCount?.('hero:picks')};
    }
    // Our strongest proof, on the first screen: how often we beat the kickoff price.
    // With 5+ tracked it leads as a big share, with why it matters and why we post early.
    {let pf=$('#heroProof');const sea=heroSeason,start=NBA?'tip-off':'kickoff';if(sea?.tracked){if(!pf){pf=document.createElement('div');pf.id='heroProof';pf.className='hero-proof'}$('#heroTitle').after(pf);
      pf.innerHTML=sea.tracked>=5?`<div class="hp-big"><strong>${Math.round(100*sea.beat/sea.tracked)}%</strong><span><b>of our picks beat the ${start} price</b><small>${sea.beat} of ${sea.tracked}: the market moved our way after we posted</small></span></div><p class="hp-why">We post the moment a price qualifies, often a day early, before the market catches up. A hot streak can be luck; beating the final price, pick after pick, is the steadiest sign of a real edge.</p>`:`Beat the ${start} price on <b>${sea.beat} of ${sea.tracked}</b> picks`}else pf?.remove()}
    // (The beat-the-kickoff line now sits in the record's dropdown, like the prediction view.)
    $('#heroClose')?.remove();
    // Record card (Nov 3 redesign): the season in dollars, its curve, the last six
    // weeks and the proof, in one tap-through card to Results.
    {const sea=heroSeason;let rc=$('#recCard');
      if(sea&&sea.wins+sea.losses>=5){
        if(!rc){rc=document.createElement('a');rc.id='recCard';rc.className='rc'}
        rc.href=NBA?'/trust#nba':'/trust';hero.prepend(rc);hero.classList.add('has-rc');
        const all=window.btgAll(sea);
        rc.innerHTML=recordCardHtml({lede:'We only bet when the sportsbook <em>gets the price wrong.</em>',eye:`${NBA?'NBA':'NFL'} sportsbook · every official pick`,profit:all.profit,wins:all.wins,losses:all.losses,pushes:all.pushes,sub:'singles at $100, parlays at $25',curve:sea.curve,beat:sea.beat,tracked:sea.tracked,chips:[`On X before ${NBA?'tip-off':'kickoff'}`,'Losses included','Free']});
      }else{rc?.remove();hero.classList.remove('has-rc')}}
    // Running profit, every graded pick in order, and the latest results (wins and losses).
    {let box=$('#heroCurve');const pts=heroSeason?.curve||[];if(pts.length>=3){if(!box){box=document.createElement('div');box.id='heroCurve';box.className='hero-curve'}$('#heroStats').after(box);box.innerHTML=heroCurveSvg(pts)}else box?.remove()}
    {let tk=$('#heroTicker');const list=heroSeason?.latest||[];if(list.length){if(!tk){tk=document.createElement('div');tk.id='heroTicker';tk.className='hero-ticker'}hero.after(tk);
      const day=iso=>{const d=new Date(iso);return Number.isFinite(d.getTime())?d.toLocaleDateString([],{month:'short',day:'numeric'}):''};
      tk.innerHTML=`<span class="tk-label">Latest results</span><div class="tk-row">${list.map(r=>{const w=r.result==='won',l=r.result==='lost';return `<span class="tk-item ${w?'won':l?'lost':'push'}"><i aria-hidden="true">${w?'✓':l?'✗':'–'}</i><em>${htmlEscape(day(r.day))}</em><b>${htmlEscape(r.player||'')}</b> ${htmlEscape(r.bet||'')} <small>${htmlEscape(formatOdds(r.odds))}</small><strong>${htmlEscape(r.result==='push'?'push':money(r.pay))}</strong></span>`}).join('')}</div><a class="tk-all" href="/trust#official">Every pick ›</a>`}else tk?.remove()}
    // Last night (Nov 12, Tim: make the proof the first thing people see): every graded pick
    // from the latest night, sportsbook and prediction apps, as faces with a check or a cross,
    // the night's record and the last three nights. Taps through to Results.
    // One email field right under the record: the simplest way to get picks (hidden once on email or push).
    {let em=$('#heroEmail');const on=/\b(email-on|alerts-on)\b/.test(document.documentElement.className);if(on){em?.remove()}else if(!em){em=document.createElement('section');em.id='heroEmail';em.className='hero-email';
      // Nov 10 (Tim): one version, the hook first, right under the record card (version c;
      // a and b converted about 1% from below the picks).
      const ev='c';
      // Thanksgiving week (Nov 24, Tim): 5 NFL games Wed to Fri; the NFL box says so through Friday night.
      const tday=!NBA&&Date.now()>=Date.parse('2026-11-25T08:00:00Z')&&Date.now()<Date.parse('2026-11-28T08:00:00Z');
      em.innerHTML=ev==='c'?`<div class="he-copy"><b>${tday?'5 NFL games in 48 hours. Get every pick the second it locks':`Get ${NBA?'tonight’s picks before tip-off':'this week’s picks before kickoff'}`}</b><span><i class="he-top"></i>Free by email. No account, one-tap unsubscribe. Or <button type="button" class="he-alerts">turn on phone alerts</button>.</span></div>`:ev==='b'?'<div class="he-copy"><b>Get tonight’s top pick by email</b><span>One short email when our best pick locks. Free, no account, one-tap unsubscribe. Or <button type="button" class="he-alerts">turn on phone alerts</button>.</span></div>':'<div class="he-copy"><b>Get each pick the moment it locks</b><span>Free, by email. No account, one-tap unsubscribe. Or <button type="button" class="he-alerts">turn on phone alerts</button>.</span></div>';
      // The record bar keeps the real alerts button (hidden); this link presses it.
      em.querySelector('.he-alerts').onclick=()=>document.querySelector('#heroBanner [data-alerts-toggle]')?.click();
      // Right under the record card (Nov 10); the desktop rail keeps it beside the picks.
      const rcEl=document.getElementById('recCard'),board=document.getElementById('propsSection'),rail=document.querySelector('.board.has-rail>.desk-rail');if(rail)rail.appendChild(em);else if(rcEl)(document.getElementById('lastNight')||hero).after(em);else if(board)board.before(em);else hero.after(em);
      let tries=0;const mount=()=>{if(window.BTGEmailSub?.inline){window.BTGEmailSub.inline(em,'homec');window.btgCount?.('email:home-shown-c')}else if(tries++<40)setTimeout(mount,50)};mount()}
      // Lead with the best pick still to play, so the sign-up shows what you'd get.
      if(em){const now=Date.now(),top=(heroRows||[]).filter(r=>r.kind==='prop'&&!r.result&&Date.parse(r.game_time||'')>now).map(r=>({r,edge:window.BTGPickRank?window.BTGPickRank(r):Number(recordLegs(r)[0]?.edge)||0})).sort((a,b)=>b.edge-a.edge)[0]?.r;
        // The hook stays the headline; the top pick still to play shows what you'd get.
        const t=em.querySelector('.he-top');if(t){if(top){const f=recordLegs(top)[0]||{};t.textContent=`Like ${NBA?'tonight’s':'this week’s'} top pick: ${top.player} ${top.side} ${top.line} ${String(top.market||'').toLowerCase()} ${formatOdds(top.odds)}${f.book?` at ${f.book}`:''}. `}else t.textContent=''}}}
    placeTop();
    if(!strip||!s.hits.length)return;
    $('#hitsTitle').textContent=['LAST WEEK','THIS WEEK SO FAR','LAST NIGHT','TONIGHT SO FAR'].includes(s.label)?`${periodOwner(s.label).replace(/^./,c=>c.toUpperCase())} hits`:'Recent hits';
    $('#hitsRow').innerHTML=s.hits.map((r,i)=>{const n=pickName(r),odds=r.kind==='parlay'?r.combined_odds:r.odds;return `<button type="button" class="hit-card-mini" data-hit="${i}" aria-label="Details for ${htmlEscape(n.title)}"><span class="hit-tag">${icon('check')} HIT</span><strong>${htmlEscape(n.title)}</strong><small>${htmlEscape(n.detail)}</small><div class="hit-foot"><b>${htmlEscape(formatOdds(odds))}</b><span>${htmlEscape(stakeText())} → ${htmlEscape(money(payout(r)))}</span></div><em class="hit-more">Tap for details ›</em></button>`}).join('');
    $$('#hitsRow [data-hit]').forEach(button=>button.onclick=()=>openHit(s.hits[+button.dataset.hit]));
    strip.hidden=false;
    // Arrows for mouse users; phones swipe the row directly.
    const row=$('#hitsRow'),prev=$('#hitsPrev'),next=$('#hitsNext'),sync=()=>{if(!prev||!next)return;prev.disabled=row.scrollLeft<=4;next.disabled=row.scrollLeft+row.clientWidth>=row.scrollWidth-4};
    if(prev&&next){prev.onclick=()=>row.scrollBy({left:-row.clientWidth*.85,behavior:'smooth'});next.onclick=()=>row.scrollBy({left:row.clientWidth*.85,behavior:'smooth'});row.addEventListener('scroll',sync,{passive:true});sync()}
  }
  // This week's official picks, first thing on the home page: every pick in the
  // current official week, locked with its posted price, then graded.
  const officialDone=r=>['won','lost','push','void'].includes(r.result);
  function officialNow(rows,now=Date.now()){
    const current=currentWeek(now);
    // Still to play, newest posted first (the pick an alert just sent is on
    // top); then games in play; graded picks go last (newest first) under a
    // "Final" label, still in the list and in the record.
    const group=r=>officialDone(r)?2:Date.parse(r.game_time||'')<=now?1:0,t=r=>String(r.game_time||'');
    // NBA: tonight plus any later night already posted (picks can lock a day early).
    return rows.filter(r=>(NBA?weekOf(r)>=current:weekOf(r)===current)&&(r.kind==='prop'||r.kind==='parlay')).sort((a,b)=>group(a)-group(b)||(group(a)===0?String(b.posted_at||'').localeCompare(String(a.posted_at||'')):group(a)===2?t(b).localeCompare(t(a)):t(a).localeCompare(t(b)))||String(a.posted_at||'').localeCompare(String(b.posted_at||'')));
  }
  const kickoff=iso=>{const d=new Date(iso);return Number.isFinite(d.getTime())?d.toLocaleString([],{weekday:'short',hour:'numeric',minute:'2-digit'}):''};
  // Under each pick: what the stake wins ($100 singles, $25 parlays, or the
  // bet amount set in Settings), and once graded what it did (same rule as the record).
  // Graded singles (Nov 5, Tim): did we beat the closing price? Same line: our
  // price against the close; a line that moved our way counts too.
  function closeNote(r){
    if(r.closing_odds==null&&r.closing_line==null)return '';
    const moved=r.closing_line!=null&&r.line!=null&&Math.abs(Number(r.closing_line)-Number(r.line))>0.01;
    if(moved)return (r.side==='Under'?Number(r.closing_line)<Number(r.line):Number(r.closing_line)>Number(r.line))?`✓ Beat the close · line moved to ${r.closing_line}`:'';
    const a=oddsDecimal(r.odds),c=oddsDecimal(r.closing_odds);const f=o=>r.pm?pctOdds(o):formatOdds(o);return a&&c&&(a/c-1)*100>0.05?`✓ Beat the close · ${f(r.odds)} → ${f(r.closing_odds)}`:'';
  }
  function winLine(r,isParlay,odds,done){
    const vo=voidOf(r);if(vo)return `<i class="on-win push">${htmlEscape(`${vo} · bet voided · stake back`)}</i>`;
    const stake=done?heroStake*share(r):myStake(r),d=isParlay?parlayDec(r):oddsDecimal(r.pm?.net??odds);if(!d)return '';
    const money=n=>`$${Number.isInteger(n)?n:n.toFixed(2).replace(/\.00$/,'')}`;
    // Open singles say why it's a pick in dollars, the same as the pick sheet:
    // "$100 wins $99 · $5 more than it should" (fair from the locked edge).
    const edge=Number(recordLegs(r)[0]?.edge),fairPct=100/d+edge,extra=!isParlay&&Number.isFinite(edge)&&fairPct>0&&fairPct<100?Math.round(stake*(d-1))-Math.round(stake*(100/fairPct-1)):0;
    const txt=done?(r.result==='won'?`Won +${money(Math.round(r.pm&&!isParlay?stake*(d-1):payout(r)))}`:r.result==='lost'?`Lost −${money(stake)}`:'Push · $0'):`${money(stake)} wins ${money(Math.round(stake*(d-1)))} · ${extra>=1?`${money(extra)} more than it should`:`pays ${money(Math.round(stake*d))}`}`;
    return `<i class="on-win ${done?r.result:'open'}">${htmlEscape(txt)}</i>`;
  }
  // Redesign (Nov 3): a big card per pick on light days; on a busy day (5+ to
  // play) the top pick gets the card and the rest list by kickoff time and game.
  const amOdds=v=>{v=Number(v);return v>0?`+${v}`:`−${Math.abs(v)}`};
  // Prediction-app picks show their price as a chance (47%), sportsbook picks as odds.
  const pctOdds=o=>{const d=oddsDecimal(o);return d?`${Math.round(100/d)}%`:''};
  const pxOf=(r,o=r.odds)=>r.pm?pctOdds(o):amOdds(o);
  const fairAm=pc=>{pc=Number(pc)/100;if(!(pc>0&&pc<1))return null;return pc<=.5?Math.round(100*(1-pc)/pc):-Math.round(100*pc/(1-pc))};
  const countdown=iso=>{const t=Date.parse(iso)-Date.now();if(!(t>0))return 'Starting';if(t>24*3600000)return kickoff(iso);const h=Math.floor(t/3600000),m=Math.floor(t%3600000/60000);return `${LEAGUE==='NBA'?'Tips off':'Kicks off'} in ${h?`${h}h `:''}${m}m`};
  const photoUrl=r=>`/api/player-photo?name=${encodeURIComponent(r.player||'')}${(r.sport||r.sport_label)==='NBA'||String(r.id||'').startsWith('nba|')||LEAGUE==='NBA'?'&sport=NBA':''}`;
  const face=(r,cls='pc-ph')=>{const ini=String(r.player||'').split(' ').map(x=>x[0]||'').join('').slice(0,2);return `<span class="${cls}"><span>${htmlEscape(ini)}</span><img loading="lazy" decoding="async" src="${photoUrl(r)}" alt="" onerror="this.remove()"></span>`};
  const gameOf=r=>{const t=String(recordLegs(r)[0]?.team||'');const g=t.replace(' · @ ',' @ ').replace(' · vs ',' vs ');return typeof compactGameName==='function'?compactGameName(g):g};
  const strength=e=>`<span class="pc-str s${e>=2?3:e>=1?2:1}" title="${htmlEscape(`${(+e||0).toFixed(1)}% better than fair`)}"><i></i><i></i><i></i></span>`;
  // Compact card (Nov 4, Tim): about half a phone screen. The price is the
  // add-to-slip button; the stat that backs the bet (the X post's stat) sits
  // under the bet; the edge is one line.
  const whyHtml=r=>{const x=(r.why?.boxes||[])[0];if(!x)return '';return `<p class="pc-why pc-why1"><b>${htmlEscape(x.big)}</b> ${htmlEscape(x.label)}${x.sub?` · ${htmlEscape(x.sub)}`:''}</p>`};
  window.BTGWhyLine=whyHtml;
  // The book on the card (Nov 24, Tim): most visitors never opened a pick, so an open pick's
  // card has its own "Bet at DraftKings" (or the app) button, one tap from the bet. Same
  // action as the bet screen's: copies the bet, opens the book, counts funnel:card-book.
  function cardGo(r){
    if(graded(r)||!(Date.parse(r.game_time||'')>Date.now()))return null;
    if(r.pm){const url=window.BTGApps?.link?.(r.pm.exchange);return url?{label:`Bet on ${r.pm.exchange}`,go:()=>{window.btgCount?.(`app:${String(r.pm.exchange).toLowerCase()}`);window.open(url,'_blank','noopener')}}:null}
    const a=bookAction(r,recordLegs(r),false)[0];return a?{label:a.label,go:a.onClick}:null;
  }
  // Nov 24 (Tim): no "I bet this" on the card (nobody used it in two weeks); the book button is its one action.
  function pickCard(r,i,top=false){
    const l=recordLegs(r)[0]||{},edge=Number(l.edge),fair=fairAm(l.fairPower??l.fairShin),book=l.book||'';
    const apps=(l.exchanges||[]).filter(x=>Number.isFinite(+x.odds)).map(x=>`${htmlEscape(x.exchange)} ${amOdds(x.odds)}`).join(' · ');
    const stake=typeof viewerStake==='function'?viewerStake():100,dec=o=>o>0?1+o/100:1+100/-o,win=Math.round(stake*(dec(+(r.pm?.net??r.odds))-1)),px=pxOf(r);
    const fairTxt=r.pm?(Number.isFinite(+r.pm.fair)?`${Math.round(+r.pm.fair)}%`:''):fair!=null?amOdds(fair):'';
    return `<div class="pc pc2${top?' pc-top':''}" data-on="${i}" data-pick-id="${htmlEscape(r.id||'')}" data-on-player="${htmlEscape(r.player||'')}" data-on-team="${htmlEscape(l.team||'')}">
      <div class="pc-head"><span class="pc-tag">${top?'Top pick':'Official pick'}</span><span class="pc-cd">${icon('clock')} ${htmlEscape(countdown(r.game_time))}</span></div>
      <div class="pc-main">${face(r)}<div class="pc-mid"><b class="pc-name">${htmlEscape(r.player||'')}</b><span class="pc-bet">${htmlEscape(`${r.side} ${r.line} ${String(r.market||'').toLowerCase()}`)}</span><span class="pc-game">${htmlEscape([gameOf(r),kickoff(r.game_time)].filter(Boolean).join(' · '))}</span></div>
        <button type="button" class="pc-price" data-slip-price aria-label="Add to slip at ${px}"><b>${px}</b><small>＋ Slip</small></button></div>
      ${whyHtml(r)}${(mv=>mv?`<p class="pc-moved">Market moved against this one since we posted (${mv.from}% to ${mv.to}%). We’d pass at today’s price.</p>`:'')(btgMovedAgainst(r))}
      <p class="pc-edge">${htmlEscape(book?`${book} · `:'')}$${stake} wins $${win}</p>
      <div class="pc-foot">${(g=>g?`<button type="button" class="pc-go" data-book-go>${htmlEscape(g.label)} ${icon('external')}</button>`:'<span></span>')(cardGo(r))}</div>
    </div>`;
  }
  function pickRowLite(r,i){
    const l=recordLegs(r)[0]||{};
    return `<button type="button" class="pr2" data-on="${i}" data-pick-id="${htmlEscape(r.id||'')}">${face(r,'pr2-ph')}<span class="pr2-t"><b>${htmlEscape(r.player||'')}</b><span>${htmlEscape(`${r.side} ${r.line} ${typeof unitOf==='function'?unitOf(r.market):String(r.market||'').toLowerCase()}`)}</span>${r.why?.boxes?.[0]?`<em class="pr2-why">✓ ${htmlEscape(r.why.boxes[0].big)} ${htmlEscape(r.why.boxes[0].label.toLowerCase())}</em>`:''}</span><span class="pr2-q" data-slip-price><b>${pxOf(r)}</b><small>${htmlEscape(l.book||'')} ${strength(Number(l.edge))}</small></span></button>`;
  }
  // The top pick (Nov 9 audit): posted close to the game, a book other than DraftKings,
  // a stat type that wins; the edge only breaks ties. Same rule as the server's pickRank.
  const RANK_GOOD=new Set(['NBA|Assists','NFL|Field Goals Made','NFL|Interceptions Thrown']),RANK_WEAK=new Set(['NBA|Rebounds']);
  function pickRank(r){const l=recordLegs(r)[0]||{},sport=r.sport==='NBA'||String(r.id||'').startsWith('nba|')||/NBA--/.test(String(r.id||''))?'NBA':'NFL',k=`${sport}|${r.market||l.market}`,lead=(Date.parse(r.game_time)-Date.parse(r.posted_at))/3600000;
    return (String(l.book||'')!=='DraftKings'?2:0)+(Number.isFinite(lead)&&lead<=3?1.5:0)+(RANK_GOOD.has(k)?1:RANK_WEAK.has(k)?-1:0)+Math.min(Number(l.edge)||0,3)/10}
  window.BTGPickRank=pickRank;
  function busyDay(items){
    const ranked=[...items].sort((a,b)=>pickRank(b[0])-pickRank(a[0])),top=ranked[0];
    // The top pick is the card; the rows are the others (Nov 5: it showed twice).
    const slots=new Map();for(const it of items){if(it===top)continue;const k=it[0].game_time;(slots.get(k)||slots.set(k,[]).get(k)).push(it)}
    const keys=[...slots.keys()].sort(),t=k=>new Date(k).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
    const chips=keys.length>1?`<div class="pd-chips">${keys.map((k,n)=>`<button type="button" data-slot="${n}">${htmlEscape(t(k))} <em>${slots.get(k).length}</em></button>`).join('')}</div>`:'';
    return `<div class="pd-wrap"><div class="pd-sum"><div><b>${items.length}</b><span>picks to play</span></div><div><b>${keys.length}</b><span>kickoff time${keys.length===1?'':'s'}</span></div><div><b>${new Set(items.map(([r])=>gameOf(r))).size}</b><span>games</span></div></div>${pickCard(top[0],top[1],true)}${chips}
      ${keys.map((k,n)=>{const games=new Map();for(const it of slots.get(k)){const g=gameOf(it[0]);(games.get(g)||games.set(g,[]).get(g)).push(it)}
        return `<section class="pd-slot" data-slot-sec="${n}"><h4>${htmlEscape(t(k))}<em>${slots.get(k).length} pick${slots.get(k).length===1?'':'s'}</em><span>${htmlEscape(countdown(k))}</span></h4><div class="pd-grid">${[...games.entries()].map(([g,list])=>`<div class="pd-game"><div class="pd-gh"><span>${htmlEscape(g)}</span><span>${list.length}</span></div>${list.map(([r,i])=>pickRowLite(r,i)).join('')}</div>`).join('')}</div></section>`}).join('')}
      <p class="pd-legend">${strength(2.5)} edge: how much the price beats fair odds</p></div>`;
  }
  function officialRow(r,i){
    const legs=recordLegs(r),isParlay=r.kind==='parlay',odds=isParlay?r.combined_odds:r.odds;
    const done=graded(r);
    const status=done?voidOf(r)?['push','Void']:{won:['won','Won'],lost:['lost','Lost'],push:['push','Push']}[r.result]:['locked','Locked'];
    const title=isParlay?`${legs.length}-leg ${legs.some(l=>l.sameGame)?'same-game ':''}parlay`:r.player;
    const sub0=isParlay?legs.map(l=>l.player).join(' + '):legText({side:r.side,line:r.line,market:String(r.market||'').toLowerCase()}),sub=sub0.charAt(0).toUpperCase()+sub0.slice(1);
    const initials=String(r.player||'').split(' ').map(x=>x[0]||'').join('').slice(0,3);
    const avatar=isParlay?`<span class="on-avatar on-parlay">${icon('layers')}</span>`:`<span class="on-avatar"><span>${htmlEscape(initials)}</span><img loading="lazy" decoding="async" src="/api/player-photo?name=${encodeURIComponent(r.player||'')}${(r.sport||r.sport_label)==='NBA'||String(r.id||'').startsWith('nba|')||LEAGUE==='NBA'?'&sport=NBA':''}" alt="" onerror="this.remove()"></span>`;
    const tag=status[0]==='locked'?`${icon('lock')} Locked`:status[1];
    const books=[...new Set(legs.map(l=>l.book).filter(Boolean))],edges=legs.map(l=>Number(l.edge)).filter(Number.isFinite);
    const why=edges.length?(isParlay?`Every leg beats fair`:`${Math.max(...edges).toFixed(1)}% better than fair`):'';
    const game=String(legs[0]?.team||'').replace(' · @ ',' @ ').replace(' · vs ',' vs '),matchup=isParlay?'':game&&typeof compactGameName==='function'?compactGameName(game):game;
    // Compact row: the book rides in the small line (the section already says these are official).
    return `<button type="button" class="on-row on-${status[0]}-row" data-on="${i}" data-pick-id="${htmlEscape(r.id||'')}" data-on-player="${htmlEscape(isParlay?'':r.player||'')}" data-on-team="${htmlEscape(isParlay?'':legs[0]?.team||'')}" aria-label="Details for ${htmlEscape(title)}">${avatar}<span class="on-who"><b>${htmlEscape(title)}${done?'':newTag(r.posted_at,r.game_time)}</b><span>${htmlEscape(sub)}</span><small>${htmlEscape([matchup,kickoff(r.game_time),books.length===1?books[0]:''].filter(Boolean).join(' · '))}</small>${winLine(r,isParlay,odds,done)}${(()=>{const clv=done&&!isParlay&&!voidOf(r)?closeNote(r):'';return clv?`<i class="on-why on-clv">${htmlEscape(clv)}</i>`:why?`<i class="on-why">${htmlEscape(why)}</i>`:''})()}<i class="on-form" data-on-form="${i}" hidden></i><i class="on-wx" data-wx="${htmlEscape(r.game_id||legs[0]?.gameId||'')}" hidden></i><em class="on-live" data-on-live="${i}" hidden></em>${isParlay||r.pm?'':`<i class="on-pm" data-pm="${htmlEscape(r.id||'')}" data-pm-odds="${htmlEscape(String(odds))}" data-pm-status="${htmlEscape(status[0])}" hidden></i>`}</span><span class="on-end"><b class="on-price"${status[0]!=='won'&&status[0]!=='lost'?' data-slip-price title="Add to slip"':''}>${htmlEscape(r.pm?pctOdds(odds):formatOdds(odds))}</b><span class="on-tag on-${status[0]}"${status[0]==='locked'?' title="Posted at this price before kickoff"':''}>${tag}</span></span></button>`;
  }
  // Quiet nights (Nov 5, Tim): what we passed on and why, under the picks.

  const passedData={},passedAt={};
  function paintPassed(sel='#officialNowList',market='book'){
    const list=$(sel);if(!list||typeof fetch!=='function')return;const id=market==='pm'?'pmPassed':'onPassed';let el=$('#'+id);
    if(!el){el=document.createElement('p');el.id=id;el.className='on-passed';el.hidden=true}
    const noPlay=list.dataset.noPlay==='1';if(noPlay)list.before(el);else list.after(el);el.classList.toggle('on-passed-top',noPlay);
    const draw=d=>{const n=Number(d?.count)||0;if(!n){el.hidden=true;return}const r=d.reasons||{},bits=[r.price?`${r.price} priced too long`:'',r.stats?`${r.stats} where his numbers disagreed`:'',r.sharp?`${r.sharp} the sharp book didn’t back`:'',r.other?`${r.other} more`:''].filter(Boolean);
      el.hidden=false;el.innerHTML=noPlay?`<b>${NBA?'No play yet tonight.':'No open play right now.'}</b> We passed on ${n} prop${n===1?'':'s'} so far${bits.length?`: ${htmlEscape(bits.join(', '))}`:''}. No price we like, no bet.`
        :`<b>We passed on ${n} prop${n===1?'':'s'} ${NBA?'tonight':'this week'}</b>${bits.length?`: ${htmlEscape(bits.join(', '))}`:''}. No price we like, no bet.`};
    if(passedData[market]&&Date.now()-passedAt[market]<600000)return draw(passedData[market]);
    passedAt[market]=Date.now();fetch(`/api/passed?market=${market}${NBA?'&sport=NBA':''}`).then(r=>r.json()).then(d=>{passedData[market]=d;draw(d)}).catch(()=>{});
  }
  // Live progress for locked picks, refreshed with the live board (every 5s in games).
  let officialLiveList=[];
  const liveLeg=(r,l)=>statsProp({...l,sport:l.sport||recSport(r,undefined),eventId:l.eventId||r.event_id,player:l.player||r.player,market:l.market||r.market,line:l.line??r.line,side:l.side||r.side,gameTime:l.gameTime||r.game_time});
  const liveUnit=p=>/touchdown|scorer/i.test(p.market||'')?'TD':String(p.market||'').toLowerCase();
  // Live line for an open pick: game clock, stat against the line and what's
  // left; green once it has hit, red only once it's lost, neutral otherwise.
  const lastName=pl=>String(pl||'').split(' ').filter(w=>!/^(jr|sr|ii|iii|iv)\.?$/i.test(w)).slice(-1)[0]||'';
  const legShort=l=>/anytime|scorer/i.test(l.market||'')?(l.side==='Under'?'no TD':'TD'):`${l.side==='Under'?'U':'O'} ${l.line} ${unitOf(l.market)}`;
  const unitOf=m=>String(m||'').toLowerCase().replace('passing touchdowns','pass TDs').replace('rushing touchdowns','rush TDs').replace('field goals made','FGs').replace('receiving yards','rec yds').replace('rushing yards','rush yds').replace('passing yards','pass yds').replace('rush attempts','carries').replace('pass completions','completions').replace('receptions','rec').replace('interceptions thrown','INTs').replace('kicking points','kicking pts');
  const liveStale=()=>Boolean(window.BTGLive?.stale?.());
  function liveLine(r){
    if(!window.BTGLive?.legStatus||graded(r))return null;
    const legs=recordLegs(r);if(!legs.length)return null;
    const delayed=liveStale()?' · <span class="ol-stale">Update delayed</span>':'';
    if(r.kind==='parlay'){
      const st=legs.map(l=>({l,s:window.BTGLive.legStatus(liveLeg(r,l))}));if(!st.some(x=>x.s))return null;
      const n=st.length,hits=st.filter(x=>x.s?.key==='hit').length,miss=st.find(x=>x.s?.key==='miss');
      // Each leg with its own clock; legs not started show their kickoff.
      const part=x=>{const who=htmlEscape(lastName(x.l.player));if(!x.s)return `<span class="ol-wait">${who} · ${htmlEscape(kickoff(x.l.gameTime||r.game_time))}</span>`;
        if(x.s.key==='hit')return `<span class="hit">✓ ${who} ${htmlEscape(String(x.s.value))}</span>`;
        if(x.s.key==='miss')return `<span class="miss">✗ ${who} ${htmlEscape(String(x.s.value??'–'))}</span>`;
        return `<span>${who} ${htmlEscape(String(x.s.value??'–'))}/${htmlEscape(String(x.l.line))}${x.s.final?' · Final':` · ${htmlEscape(String(x.s.clock).replace(' · ',' '))}`}</span>`};
      const state=miss?'miss':hits===n?'hit':'live';
      const head=miss?`✗ Lost: ${lastName(miss.l.player)} ${miss.s.value??'–'} (${legShort(miss.l)})`:hits===n?'✓ Every leg hit':`${hits} of ${n} legs hit`;
      return {cls:`ol-parlay${state==='live'?'':' '+state}${liveStale()?' stale':''}`,state,final:st.every(x=>x.s?.final),html:`<b>${htmlEscape(head)}</b> · ${st.filter(x=>x!==miss).map(part).join(' · ')}${delayed}`};
    }
    const p=liveLeg(r,legs[0]),s=window.BTGLive.legStatus(p);if(!s)return null;
    const clock=htmlEscape(String(s.clock).replace(' · ',' ')),state=s.key==='hit'?'hit':s.key==='miss'?'miss':'live',unit=unitOf(p.market),stale=liveStale()||s.stale;
    // Rows: clock and the bet with a small pip strip; the count and what's left go on the right.
    if(window.BTGLive.pips&&s.value!==null){const need=window.BTGLive.need(p,s),tag=s.final&&s.key!=='hit'&&s.key!=='miss'?'GRADING':s.key==='hit'?(s.final?'HIT ✓':'CASHED ✓'):s.key==='miss'?(p.side==='Under'?'WENT OVER':`MISSED BY ${Math.max(1,Math.floor(Number(p.line))+1-Number(s.value))}`):need.big.toUpperCase();
      return {cls:`ol-row${state==='live'?'':' '+state}${stale?' stale':''}`,state,final:s.final,count:{value:s.value,line:p.line,tag},html:`<b>${s.final?'Final':clock}</b> · ${htmlEscape(legShort(p))}${stale?' · <span class="ol-stale">Update delayed</span>':''}${window.BTGLive.pips(p,s,true)}`}}
    if(s.value===null)return {cls:stale?'stale':'',state,final:s.final,html:`<b>${clock}</b> · ${s.loaded?'No stats yet':'Loading…'}${delayed}`};
    // Final but not graded yet: the result in words.
    if(s.final){const note=s.key==='hit'?`✓ Hit with ${s.value} ${unit}`:s.key==='miss'?`✗ Missed with ${s.value} ${unit}`:`${s.value} ${unit} · grading`;return {cls:`final${state==='live'?'':' '+state}`,state,final:true,html:`<b>Final</b> · <span class="ol-note">${htmlEscape(note)}</span>`}}
    const note=s.key==='hit'?'✓ Hit':s.key==='miss'?'✗ Missed':String(s.detail||'');
    return {cls:`${state==='live'?'':state}${stale?' stale':''}`,state,final:false,html:`<b>${clock}</b> · <strong>${htmlEscape(String(s.value))}</strong> / ${htmlEscape(String(p.line))} · <span class="ol-note">${htmlEscape(note)}</span>${stale?' · <span class="ol-stale">Update delayed</span>':''}<span class="ol-bar"><i style="width:${Math.max(0,Math.min(100,s.progress||0)).toFixed(1)}%"></i></span>`};
  }
  // Live tag in place of Locked, and the live picks move to the top.
  let liveSig='',liveRedraw=false;
  const liveTag=line=>line.count?`<strong>${htmlEscape(String(line.count.value))}<span>/${htmlEscape(String(line.count.line))}</span></strong><small>${htmlEscape(line.count.tag)}</small>`:line.state==='hit'?'✓ Hit':line.state==='miss'?'✗ Lost':line.final?'Final':'<i class="on-dot"></i>Live';
  window.BTGLiveTag=liveTag;
  function updateOfficialLive(){
    const ids=[];
    $$('#officialNowList [data-on-live], #parlaysList [data-on-live], #pmPicksList [data-on-live]').forEach(el=>{const r=(el.closest('#pmPicksList')?pmBoxList:officialLiveList)[+el.dataset.onLive]||{},line=liveLine(r);el.hidden=!line;if(el.previousElementSibling)el.previousElementSibling.hidden=!!line;el.className=`on-live${line?.cls?' '+line.cls:''}`;el.innerHTML=line?line.html:'';
      const row=el.closest('.on-row'),tag=row?.querySelector('.on-tag');
      if(row&&tag&&!graded(r)){row.classList.toggle('on-live-now',!!line);row.classList.toggle('on-live-hit',line?.state==='hit');row.classList.toggle('on-live-miss',line?.state==='miss');if(line){tag.className=`on-tag on-tag-${line.state}${line.count?' on-tag-count':''}`;tag.innerHTML=liveTag(line);tag.removeAttribute('title')}}
      });
    for(const r of officialLiveList)if(r&&!graded(r)&&liveLine(r))ids.push(String(r.id));
    const sig=ids.sort().join(',');
    if(sig!==liveSig&&!liveRedraw){liveSig=sig;if(heroRows){liveRedraw=true;try{renderOfficialNow(heroRows)}finally{liveRedraw=false}}}
    // Prediction-app picks move into Live now the same way.
    const pmSig=pmBoxList.filter(r=>r&&!graded(r)&&liveLine(r)).map(r=>String(r.id)).sort().join(',');
    if(pmSig!==pmLiveSig&&!liveRedraw&&pmBoxArgs){pmLiveSig=pmSig;liveRedraw=true;try{window.BTGPickBox(...pmBoxArgs)}finally{liveRedraw=false}}
    paintLiveStrip();
  }
  // During games: one bar above the picks that opens the live tracker.
  function paintLiveStrip(){
    const host=$('#officialNow');if(!host)return;
    const games=(window.BTGLive?.games?.()||[]).filter(g=>g.state==='in_progress'),picks=liveSig?liveSig.split(',').length:0;
    let bar=$('#liveStrip');
    if(!games.length){if(bar)bar.hidden=true;document.body.classList.remove('games-live');return}
    document.body.classList.add('games-live');
    if(!bar){bar=document.createElement('button');bar.type='button';bar.id='liveStrip';bar.className='live-strip-bar';bar.onclick=()=>{window.btgCount?.('live:strip');openLiveTracker()};host.before(bar)}
    bar.hidden=false;bar.innerHTML=`<i class="on-dot"></i><b>Live</b><span>${games.length} game${games.length===1?'':'s'}${(()=>{const n=window.btgLiveOursLive?.()??picks;return n?` · ${n} of our picks live`:''})()}</span><em>Live tracker ›</em>`;
  }
  function openLiveTracker(){if(innerWidth<=720&&typeof showMobilePage==='function')showMobilePage('live',true);else if(typeof showDesktopPage==='function')showDesktopPage('live')}
  window.BTGOpenLive=openLiveTracker;
  // The bet screen's tracker during a game: score and clock, the stat against
  // the line, what's left, and the player's other numbers today.
  const barOf=s=>`<span class="ol-bar"><i style="width:${Math.max(0,Math.min(100,s?.progress||0)).toFixed(1)}%"></i></span>`;
  function sheetLive(r){
    if(!window.BTGLive?.legStatus||graded(r))return '';
    const legs=recordLegs(r);if(!legs.length)return '';
    const delayed=liveStale()?' · <span class="ol-stale">Update delayed</span>':'';
    if(r.kind==='parlay'){
      const st=legs.map(l=>({l,s:window.BTGLive.legStatus(liveLeg(r,l))}));if(!st.some(x=>x.s))return '';
      const line=liveLine(r),state=line?.state||'live';
      const head=state==='miss'?'Parlay lost':state==='hit'?'Parlay hit':`Parlay live · ${st.filter(x=>x.s?.key==='hit').length} of ${st.length} legs hit`;
      return `<div class="bs-live ${state}"><p class="bs-live-top">${state==='live'?'<i class="on-dot"></i>':''}<b>${htmlEscape(head)}</b>${delayed}</p>${st.map(({l,s})=>`<div class="bs-live-leg ${s?.key||''}"><span><b>${htmlEscape(l.player)}</b><small>${htmlEscape(legText(l))} · ${htmlEscape(s?(s.final?'Final':String(s.clock).replace(' · ',' ')):`Starts ${kickoff(l.gameTime||r.game_time)}`)}</small></span><strong>${s?.value==null?'–':htmlEscape(String(s.value))}<small>/${htmlEscape(String(l.line))}</small></strong>${barOf(s)}</div>`).join('')}</div>`;
    }
    const p=liveLeg(r,legs[0]),s=window.BTGLive.legStatus(p);if(!s)return '';
    // The broadcast card: scoreboard, the count against the line, pips, pace and the rest of his line.
    if(window.BTGLive.card){if(typeof playerStatsFor==='function')playerStatsFor(p).catch(()=>{});const card=window.BTGLive.card(p);if(card)return card}
    const unit=unitOf(p.market),state=s.key==='hit'?'hit':s.key==='miss'?'miss':'live',score=window.BTGLive.score?.(window.BTGLive.gameOf?.(p))||'';
    const need=s.key==='hit'?'✓ Hit · this one cashes':s.key==='miss'?'✗ Missed':s.final?'Final':String(s.detail||'').replace(/^(\d+) to go$/,'$1 more to cash');
    const top=[s.final?'<b>Final</b>':'<i class="on-dot"></i><b>Live</b>',s.final?'':htmlEscape(String(s.clock).replace(' · ',' ')),htmlEscape(score)].filter(Boolean).join(' · ');
    const also=window.BTGLive.statLine?.(p)||'';
    return `<div class="bs-live ${state}${s.final?' final':''}"><p class="bs-live-top">${top}${delayed}</p><div class="bs-live-num"><strong>${s.value==null?'–':htmlEscape(String(s.value))}</strong><span>/ ${htmlEscape(String(p.line))} ${htmlEscape(unit)}</span><em>${htmlEscape(s.value==null?(s.loaded?'No stats yet':'Loading…'):need)}</em></div>${barOf(s)}${also?`<p class="bs-live-also">Today: ${htmlEscape(also)}</p>`:''}</div>`;
  }
  (window.btgLiveHooks||=[]).push(updateOfficialLive);
  window.BTGOfficialLive=liveLine;window.BTGOpenPick=openPick;window.BTGOfficialRows=()=>officialLiveList;window.BTGOfficialBits={recordLegs,graded,legText,winLine};
  // One pick list for all four pages (Nov 9, Tim): NFL and NBA, sportsbook and
  // prediction apps get the same cards, rows and groups. items: [record, index].
  function pickBox(box,items,{cards=true,noun='pick',empty='',lvKind='on'}={}){
    const SHOW=4,rowsOf=its=>its.map(([r,i])=>officialRow(r,i)).join('');
    const liveRowsOf=its=>its.map(([r,i])=>window.BTGLiveCard?.(r,`data-on="${i}" data-pick-id="${htmlEscape(r.id||'')}" data-lv-kind="${lvKind}" data-lv-i="${i}"`)||officialRow(r,i)).join('');
    // NBA: picks for a later night sit under their own day heading, after tonight's.
    const cur=currentWeek(),later=NBA?items.filter(([r])=>!officialDone(r)&&weekOf(r)>cur):[];
    const done=items.filter(([r])=>officialDone(r)),live=items.filter(([r])=>!officialDone(r)&&liveLine(r)&&!later.some(([x])=>x===r)),open=items.filter(([r])=>!officialDone(r)&&!live.some(([x])=>x===r)&&!later.some(([x])=>x===r));
    const laterHtml=[...new Set(later.map(([r])=>weekOf(r)))].sort().map(n=>`<p class="on-group on-group-later">${htmlEscape(nightLabel(n))}</p>${rowsOf(later.filter(([r])=>weekOf(r)===n))}`).join('');
    const tally=done.reduce((t,[r])=>{if(!voidOf(r))t[r.result]=(t[r.result]||0)+1;return t},{}),doneRec=`${tally.won||0}–${tally.lost||0}${tally.push?`–${tally.push}`:''}`;
    box.innerHTML=items.length?(later.length&&(open.length||live.length||done.length)?'<p class="on-group">Tonight</p>':'')+(live.length?`<p class="on-group on-group-live"><i class="on-dot"></i>Live now</p>${liveRowsOf(window.btgLiveKey?[...live].sort((a,b)=>window.btgLiveKey(a[0])-window.btgLiveKey(b[0])):live)}${open.length?'<p class="on-group">Up next</p>':''}`:'')+(cards&&open.length?(open.length>=4?busyDay(open):open.map(([r,i])=>pickCard(r,i)).join('')):rowsOf(open.slice(0,SHOW)))+(!cards&&open.length>SHOW?`<div class="on-more" hidden>${rowsOf(open.slice(SHOW))}</div><button type="button" class="on-toggle" data-on-toggle="more" aria-expanded="false">See all ${open.length} ${noun}s</button>`:'')+(done.length?`<button type="button" class="on-toggle on-final-toggle" data-on-toggle="final" aria-expanded="false">Final · ${done.length} ${noun}${done.length===1?'':'s'} · ${doneRec}</button><div class="on-final" hidden>${rowsOf(done)}</div>`:'')+laterHtml:empty;
    box.dataset.noPlay=!open.length&&!live.length?'1':'';
    box.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>box.querySelector(`[data-slot-sec="${b.dataset.slot}"]`)?.scrollIntoView({behavior:'smooth',block:'start'}));
    box.querySelectorAll('[data-on-toggle]').forEach(b=>b.onclick=()=>{const el=b.dataset.onToggle==='more'?b.previousElementSibling:b.nextElementSibling;const show=el.hidden;el.hidden=!show;b.setAttribute('aria-expanded',String(show));if(b.dataset.onToggle==='more')b.textContent=show?'Show fewer':`See all ${open.length} ${noun}s`});
  }
  // The prediction-app pages use this same list (Nov 9, Tim): records from
  // pmRecord, with taps, the slip, "I bet this" and live tags wired the same.
  let pmBoxList=[],pmBoxArgs=null,pmLiveSig='';
  window.BTGPmRows=()=>pmBoxList;
  window.BTGPickBox=(box,list,opts={})=>{
    if(!box)return;pmBoxList=list;pmBoxArgs=[box,list,opts];
    pickBox(box,list.map((r,i)=>[r,i]),{cards:true,noun:'pick',lvKind:'pm',...opts});
    box.querySelectorAll('[data-on]').forEach(b=>b.onclick=e=>{const r=list[+b.dataset.on];if(!r)return;if(e.target.closest('[data-book-go]')){const g=cardGo(r);if(g){window.btgCount?.('funnel:book');window.btgCount?.('funnel:card-book');g.go()}return}const ib=e.target.closest('[data-ibet]');if(ib){window.BTGMyBets?.add?.(r);ib.textContent='✓ Tracking in My bets';return}if(e.target.closest('[data-slip-price]')&&!['won','lost','push'].includes(r.result)&&(r.kind==='parlay'?addParlayToSlip(r):addBetToSlip(r)))return;openPick(r)});
    updateOfficialLive();paintPassed('#pmPicksList','pm');setTimeout(()=>window.BTGPlaceTop?.(),0);
    // "Add all to slip" in the heading, like the sportsbook pages.
    const openOnes=list.filter(r=>!officialDone(r)&&Date.parse(r.game_time)>Date.now()),head=box.closest('section')?.querySelector('.on-head');
    if(head){let b=head.querySelector('.on-addall');if(!b&&openOnes.length){b=document.createElement('button');b.type='button';b.className='on-addall';head.append(b)}
      if(b){b.hidden=!openOnes.length;b.textContent='＋ Add all to slip';b.onclick=()=>{let n=0;for(const r of openOnes)if(addBetToSlip(r))n++;window.btgCount?.('slip:addpicks');if(n&&innerWidth<=720&&typeof showMobilePage==='function')showMobilePage('slip',true)}}}
  };
  // One record card for all four pages (Nov 9, Tim): the record in dollars,
  // its curve, the last six weeks and the proof chips, sportsbook or apps.
  // The night a pick belongs to: its local date, games after midnight counting as the night before.
  const lnNight=iso=>{const d=new Date(Date.parse(iso)-6*3600000);return Number.isFinite(d.getTime())?d.toLocaleDateString('en-CA'):''};
  function lastNightHtml(rows){
    const all=rows.filter(r=>r&&r.kind!=='parlay'&&['won','lost'].includes(r.result)&&r.game_time&&r.player);
    const seen=new Set(),list=all.filter(r=>!seen.has(r.id)&&seen.add(r.id));if(!list.length)return '';
    const nights=[...new Set(list.map(r=>lnNight(r.game_time)))].sort().reverse(),last=list.filter(r=>lnNight(r.game_time)===nights[0]);
    if(last.length<2)return '';
    const dec=o=>{o=Number(o);return o>0?1+o/100:o<0?1+100/-o:0};
    const pay=r=>r.result==='won'?100*(dec(r.pm?(r.pm.net??r.odds):r.odds)-1):-100;
    const rec=l=>`${l.filter(r=>r.result==='won').length}–${l.filter(r=>r.result==='lost').length}`;
    const three=list.filter(r=>nights.slice(0,3).includes(lnNight(r.game_time))),net=last.reduce((a,r)=>a+pay(r),0);
    const mny=v=>`${v<0?'−':'+'}$${Math.abs(Math.round(v)).toLocaleString('en-US')}`;
    const sport=r=>String(r.sport||'').toUpperCase()==='NBA'||String(r.id||'').startsWith('nba|')||/NBA--/.test(String(r.id||''))||NBA;
    const faces=last.sort((a,b)=>(b.result==='won')-(a.result==='won')).slice(0,10).map(r=>{const ini=String(r.player||'').split(' ').map(x=>x[0]||'').join('').slice(0,2);
      return `<span class="ln-f ${r.result}" title="${htmlEscape(`${r.player} ${r.side} ${r.line} ${String(r.market||'').toLowerCase()}`)}"><span class="ln-i">${htmlEscape(ini)}</span><img loading="lazy" decoding="async" src="/api/player-photo?name=${encodeURIComponent(r.player)}${sport(r)?'&sport=NBA':''}" alt="" onerror="this.remove()"><i aria-hidden="true">${r.result==='won'?'✓':'✕'}</i></span>`}).join('');
    const yday=lnNight(new Date(Date.now()-24*3600000+6*3600000).toISOString()),eye=nights[0]===yday?'Last night':new Date(`${nights[0]}T12:00:00`).toLocaleDateString('en-US',{weekday:'long'});
    return `<div class="ln-top"><span class="ln-eye">${htmlEscape(eye)}</span><b class="ln-rec">${rec(last)}</b><span class="ln-net ${net<0?'down':''}">${mny(net)}</span>${nights.length>=3?`<em class="ln-3">${rec(three)} last 3 ${NBA?'nights':'game days'}</em>`:''}<span class="ln-go" aria-hidden="true">›</span></div><div class="ln-faces">${faces}</div>`;
  }
  // Same top on all four pages (Nov 12, Tim): record card, then Last night (that page's own picks:
  // sportsbook or prediction apps, this league), then the email box.
  let lastCounted='';
  function placeTop(){
    try{
      const pm=document.body.dataset.priceView==='predictions',pmHero=document.getElementById('pmHero'),hero=document.getElementById('heroBanner');
      const anchor=pm?(pmHero&&!pmHero.hidden?pmHero:null):hero;if(!anchor)return;
      const rows=pm?(()=>{try{return [...(window.BTGPmGraded?.()||[]),...(window.BTGPmRows?.()||[])]}catch{return []}})():(heroRows||[]);
      let ln=document.getElementById('lastNight');const strip=lastNightHtml(rows);
      if(strip){if(!ln){ln=document.createElement('a');ln.id='lastNight';ln.className='ln'}ln.href=pm?'/trust#predictions':NBA?'/trust#nba':'/trust';ln.innerHTML=strip;if(anchor.nextElementSibling!==ln)anchor.after(ln)}else ln?.remove();
      const em=document.getElementById('heroEmail'),after=strip?ln:anchor;if(em&&!em.closest('.desk-rail')&&after.nextElementSibling!==em)after.after(em);
      // The money counts up each time a page opens (league or sportsbook/apps switch).
      const key=`${typeof LEAGUE==='string'?LEAGUE:''}|${pm?'pm':'sb'}`,big=document.querySelector(pm?'#pmRecCard .rc-big':'#recCard .rc-big');
      if(big&&key!==lastCounted){lastCounted=key;countUp(big,true)}
    }catch{}
  }
  window.BTGPlaceTop=placeTop;
  if(typeof MutationObserver==='function'&&document.body)new MutationObserver(()=>setTimeout(placeTop,0)).observe(document.body,{attributes:true,attributeFilter:['data-price-view']});
  // Count-up (Nov 12): the record card's profit rolls up once per page load.
  const btgCounted=new Set();
  function countUp(el,again=false){
    if(!el||el.dataset.counting)return;if(!again&&btgCounted.has(el.className+el.textContent))return;btgCounted.add(el.className+el.textContent);
    const txt=el.textContent,m=txt.match(/^([+−-]?\$)([\d,]+)$/);if(!m)return;
    try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return}catch{}
    const end=Number(m[2].replace(/,/g,'')),t0=performance.now(),dur=900;el.dataset.counting='1';
    const step=t=>{const k=Math.min(1,(t-t0)/dur),v=Math.round(end*(1-Math.pow(1-k,3)));el.textContent=`${m[1]}${v.toLocaleString('en-US')}`;if(k<1)requestAnimationFrame(step);else{el.textContent=txt;delete el.dataset.counting}};
    requestAnimationFrame(step);
  }
  window.BTGCountUp=countUp;
  function recordCardHtml({lede='',eye,profit,wins,losses,pushes=0,sub,curve=[],beat=0,tracked=0,chips=[]}){
    const mny=window.btgMoney||(v=>`${v<0?'−':'+'}$${Math.abs(Math.round(v)).toLocaleString('en-US')}`),pts=(curve||[]).map(p=>({v:+p.v||0,t:Date.parse(p.d)})).filter(p=>Number.isFinite(p.t));
    // Weeks run Tuesday to Monday (NFL) — the same for NBA so the bars line up.
    const wk=t=>{const d=new Date(t-12*3600000);d.setUTCHours(0,0,0,0);d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+5)%7);return d.getTime()};
    const weeks=new Map();let prev=0;for(const p of pts){const k=wk(p.t);weeks.set(k,(weeks.get(k)||0)+p.v-prev);prev=p.v}
    const last=[...weeks.entries()].sort((x,y)=>x[0]-y[0]).slice(-6),top=Math.max(1,...last.map(w=>Math.abs(w[1])));
    const vs=pts.map(p=>p.v),lo=Math.min(0,...vs),hi=Math.max(1,...vs),line=vs.length>1?vs.map((v,i)=>`${(i/(vs.length-1)*300).toFixed(1)},${(70-(v-lo)/(hi-lo||1)*66-2).toFixed(1)}`).join(' '):'';
    const day=t=>new Date(t).toLocaleDateString([],{month:'numeric',day:'numeric',timeZone:'UTC'}),down=profit<0,col=down?'#f06464':'#2bd97c',gid=`rcg${down?'d':'u'}`;
    const proof=[tracked>=5?`<span class="rc-chip hl">${icon('check')} ${beat} of ${tracked} beat the closing price</span>`:'',...chips.map(c=>`<span class="rc-chip">${htmlEscape(c)}</span>`)].join('');
    return `${lede?`<p class="rc-lede">${lede}</p>`:''}
          <div class="rc-top"><div><span class="rc-eye">${htmlEscape(eye)}</span><strong class="rc-big ${down?'down':''}">${htmlEscape(mny(profit))}</strong><span class="rc-sub"><b>${wins}–${losses}${pushes?`–${pushes}`:''}</b> · ${htmlEscape(sub)}</span></div>
          ${line?`<svg class="rc-spark" viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".35"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><polygon points="0,70 ${line} 300,70" fill="url(#${gid})"/><polyline points="${line}" fill="none" stroke="${col}" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>`:''}</div>
          ${last.length>=2?`<div class="rc-weeks" style="grid-template-columns:repeat(${Math.max(4,last.length)},1fr)">${last.map(([k,v])=>`<div class="rc-wk"><span class="rc-bar ${v<0?'neg':''}"><i style="height:${Math.max(3,Math.round(Math.abs(v)/top*30))}px"></i></span><b class="${v<0?'n':'p'}">${htmlEscape(mny(v))}</b><small>${day(k)}</small></div>`).join('')}</div>`:''}
          <div class="rc-proof">${proof}</div>`;
  }
  window.BTGRecordCard=recordCardHtml;
  function renderOfficialNow(rows){
    const host=$('#officialNow');if(!host||!Array.isArray(rows))return;
    const list=officialNow(rows),indexed=list.map((r,i)=>[r,i]);
    // Singles go in This week's picks, parlays in This week's parlays. In each, the
    // next 4 show, "See all" opens the rest, and finished ones sit behind "Final"
    // (open when nothing is left to play).
    const rowsOf=items=>items.map(([r,i])=>officialRow(r,i)).join(''),SHOW=4;
    // Started picks (Nov 4, Tim): the Live tab's card, number against the line, bars and the score.
    const liveRowsOf=items=>items.map(([r,i])=>window.BTGLiveCard?.(r,`data-on="${i}" data-pick-id="${htmlEscape(r.id||'')}" data-lv-kind="on" data-lv-i="${i}"`)||officialRow(r,i)).join('');
    function fill(sel,items,noun,empty){const box=$(sel);if(box)pickBox(box,items,{cards:sel==='#officialNowList',noun,empty})}
    const singles=indexed.filter(([r])=>r.kind!=='parlay'),parlays=indexed.filter(([r])=>r.kind==='parlay');
    // Counts are tonight's (NBA picks for a later night sit under their own heading).
    const tonightOnly=items=>NBA?items.filter(([r])=>!(weekOf(r)>currentWeek())):items,nS=tonightOnly(singles).length,nP=tonightOnly(parlays).length;
    $('#officialNowCount').textContent=nS?String(nS):'';
    if($('#parlaysCount'))$('#parlaysCount').textContent=nP?String(nP):'';
    fill('#officialNowList',singles,'pick',NBA?'<div class="on-empty"><strong>No NBA picks yet tonight.</strong><span>They post as soon as a price qualifies, often the day before. Only the best: 1% or more over the fair price at +110 or shorter, backed by the sharp book and his own numbers, up to 5 a night. Some nights nothing qualifies, and we pass.</span></div>':'<div class="on-empty"><strong>No picks yet this week.</strong><span>They post the moment a price qualifies, any day before kickoff.</span></div>');
    fill('#parlaysList',parlays,'parlay','<div class="on-empty"><strong>Official parlays are paused.</strong><span>We’re posting singles only for now. You can still build your own in the slip.</span></div>');
    paintPassed();
    // Tap the row for the bet screen; tap a single's price to add it to the slip.
    $$('#officialNowList [data-on], #parlaysList button[data-on]').forEach(b=>b.onclick=e=>{const r=list[+b.dataset.on];if(e.target.closest('[data-book-go]')&&r){const g=cardGo(r);if(g){window.btgCount?.('funnel:book');window.btgCount?.('funnel:card-book');g.go()}return}if(e.target.closest('[data-ibet]')&&r){window.BTGMyBets?.add?.(r);const t=e.target.closest('[data-ibet]');t.textContent='✓ Tracking in My bets';return}if(e.target.closest('[data-slip-price]')&&r&&!['won','lost','push'].includes(r.result)&&(r.kind==='parlay'?addParlayToSlip(r):addBetToSlip(r)))return;openPick(r)});
    officialLiveList=list;updateOfficialLive();window.btgOfficialForm?.(list);focusPick();
    const later=f=>typeof requestIdleCallback==='function'?requestIdleCallback(f,{timeout:3000}):setTimeout(f,1200);
    later(()=>$$('#officialNowList [data-on-player]').forEach(row=>{const player=row.dataset.onPlayer;if(!player||typeof playerStatsFor!=='function')return;const r=list[+row.dataset.on];playerStatsFor({sport:r?.sport||'NFL',player,team:row.dataset.onTeam}).then(payload=>window.BTGPaintTeam?.(row,payload?.player?.team,r?.sport||'NFL')).catch(()=>{})}));
    host.hidden=false;if($('#parlaysNow')){$('#parlaysNow').hidden=true;$('#parlaysNow').dataset.empty='1'}
    window.BTGTagInjuries?.();
  }
  // Profit over the season as a small area chart: $0 line, last value marked.
  function heroCurveSvg(pts){
    const W=640,H=120,L=4,R=60,T=10,B=20,vals=pts.map(p=>p.v),lo=Math.min(0,...vals),hi=Math.max(0,...vals),span=(hi-lo)||1;
    const x=i=>L+(W-L-R)*i/(pts.length-1),y=v=>T+(H-T-B)*(1-(v-lo)/span),last=vals.at(-1),up=last>=0,col=up?'#2ee6a8':'#f06060';
    const line=pts.map((p,i)=>`${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' '),area=`M${x(0).toFixed(1)},${y(0).toFixed(1)} L${line.replace(/ /g,' L')} L${x(pts.length-1).toFixed(1)},${y(0).toFixed(1)} Z`;
    const d=iso=>{const t=new Date(iso);return Number.isFinite(t.getTime())?t.toLocaleDateString([],{month:'short',day:'numeric'}):''};
    return `<div class="hc-head"><span>Profit, pick by pick</span><b class="${up?'up':'down'}">${htmlEscape(money(last))}</b></div><svg viewBox="0 0 ${W} ${H}" width="100%" preserveAspectRatio="none" role="img" aria-label="${htmlEscape(`Running profit over ${pts.length-1} graded picks, now ${money(last)}`)}"><line x1="${L}" x2="${W-R}" y1="${y(0).toFixed(1)}" y2="${y(0).toFixed(1)}" class="hc-zero"/><path d="${area}" fill="${col}" opacity=".14"/><polyline points="${line}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><circle cx="${x(pts.length-1).toFixed(1)}" cy="${y(last).toFixed(1)}" r="4" fill="${col}"/><text x="${W-R+8}" y="${(y(0)+4).toFixed(1)}" class="hc-lab">$0</text></svg><div class="hc-foot"><span>${htmlEscape(d(pts[1]?.d||pts[0].d))}</span><span>${pts.length-1} graded picks · nothing removed</span><span>${htmlEscape(d(pts.at(-1).d))}</span></div>`;
  }
  let heroRows=null,heroSeason=null;
  async function loadHero(){
    // The page HTML carries the NFL season; on NBA wait for the NBA one.
    if(NBA)window.BTG_SEASON=null;
    // The home page HTML usually carries the rows already (window.BTG_HOME),
    // so the banner and hits draw with the page instead of popping in later.
    // Settings changed a default bet: redraw the record and this week's picks at the new amounts.
    window.BTGRefreshStakes=()=>{if(!heroRows)return;renderHero(summarise(heroRows,Date.now(),viewerStake()));renderOfficialNow(heroRows)};
    if(!NBA&&Array.isArray(window.BTG_HOME)){heroRows=window.BTG_HOME;heroSeason=window.BTG_SEASON||null;renderHero(summarise(heroRows,Date.now(),viewerStake()));renderOfficialNow(heroRows);return}
    try{
      // NBA nights (Nov 4): the page HTML carries the NBA rows too, so the cards don't wait on a second request.
      const inline=NBA&&window.BTG_HOME_NBA?.success?window.BTG_HOME_NBA:null;
      const response=inline?null:await fetch(`/api/record?view=home${NBA?'&sport=NBA':''}`,{signal:AbortSignal.timeout(10000)});
      if(response&&!response.ok)throw new Error();
      const body=inline||await response.json();heroRows=body.success?body.recent||[]:null;heroSeason=body.season||null;if(heroSeason){window.BTG_SEASON=heroSeason;dispatchEvent(new Event('btg:season'))}if(Array.isArray(heroRows))window.BTG_REC_ROWS=[...(window.BTG_REC_ROWS||[]),...heroRows];renderHero(heroRows?summarise(heroRows,Date.now(),viewerStake()):null);renderOfficialNow(heroRows);
    }catch{renderHero(null)}
  }
  $('#heroCta')&&($('#heroCta').onclick=event=>{event.preventDefault();$('#propsSection')?.scrollIntoView({behavior:'smooth',block:'start'})});
  if(typeof fetch==='function'&&$('#heroBanner'))loadHero();

  // Positive headline when nothing has earned a Bet This Guy yet.
  const kickoffIn=()=>{
    const times=props.map(p=>Date.parse(p.startsAt||'')).filter(t=>Number.isFinite(t)&&t>Date.now()).sort((a,b)=>a-b);
    if(!times.length)return '';
    const mins=Math.round((times[0]-Date.now())/60000),h=Math.floor(mins/60),m=mins%60;
    return mins<60?`Next kickoff in ${mins}m`:h<24?`Next kickoff in ${h}h ${m}m`:`Next kickoff ${new Date(times[0]).toLocaleDateString([],{weekday:'short'})} ${new Date(times[0]).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}`;
  };
  // Verdict first, one tip for the whole board, colour avatars when no photo loads.
  const hue=name=>[...String(name||'')].reduce((h,c)=>(h*31+c.charCodeAt(0))%360,7);
  const cardBeforeFirstImpression=card;
  card=function(p,rank=-1,featured=false){
    let html=cardBeforeFirstImpression(p,rank,featured);
    if(state.view==='movement'||document.body.dataset.desktopPage==='movement')return html;
    html=html.replace('<div class="card-stats-link">Tap the odds to add to slip</div>','').replace('<div class="avatar player-photo">',`<div class="avatar player-photo" style="--avatar-hue:${hue(p.player)}">`);
    const verdict=html.match(/<div class="verdict verdict-[\s\S]*?<\/button><\/div>/);
    if(verdict)html=html.replace(verdict[0],'').replace(/<header class="player prop-player"/,match=>verdict[0].replace('class="verdict ','class="verdict verdict-top ')+match);
    return html;
  };
  const renderBeforeFirstImpression=render;
  render=function(){
    renderBeforeFirstImpression();
    document.body.classList.toggle('no-slip-legs',!(state.slip||[]).length);
    document.body.classList.toggle('hero-off',state.view!=='board');
    if(heroRows&&(wagerStake()!==heroOpen[0]||parlayStake()!==heroOpen[1])){heroOpen=[wagerStake(),parlayStake()];renderOfficialNow(heroRows)}
    const title=$('#viewTitle'),count=$('#resultCount');
    if(title&&count&&title.textContent==='No one’s earned a Bet This Guy yet'){
      const updated=count.textContent.split(' · ').pop(),next=kickoffIn();
      title.textContent='Today’s closest calls';
      count.textContent=`Nothing has cleared our bar yet. Official picks post the moment one does.${next?` ${next}.`:''} · ${updated}`;
    }
  };
  let slipCount=(state.slip||[]).length;
  if(typeof renderSlip==='function'){const renderSlipBeforeFirstImpression=renderSlip;renderSlip=function(){renderSlipBeforeFirstImpression.apply(this,arguments);const n=(state.slip||[]).length;if(n>slipCount)window.btgCount?.('slip:add');slipCount=n;document.body.classList.toggle('no-slip-legs',!n)}}
  document.body.classList.toggle('no-slip-legs',!(state.slip||[]).length);
})();

// Compact cards: the face answers "is this a good bet?" in four short rows
// (player + verdict, the bet + price, what $X wins). Everything else opens
// underneath when the card is tapped.
(function(){
  const expanded=new Set();
  // Partner links: empty unless the site has approved partners for this
  // visitor's state (the server decides; see affiliateOffers in the worker).
  let offers=[];
  if(typeof fetch==='function')fetch('/api/affiliate').then(r=>r.ok?r.json():null).then(body=>{if(Array.isArray(body?.offers)&&body.offers.length){offers=body.offers;render()}}).catch(()=>{});
  const offerMarkup=()=>offers.length?`<div class="card-affiliate">${offers.map(o=>`<a href="${htmlEscape(o.url)}" target="_blank" rel="sponsored noopener" data-affiliate="${htmlEscape(o.id)}">Play this on ${htmlEscape(o.name)} →</a>`).join('')}<small>We may earn a commission if you sign up. 21+. Gambling problem? Call 1-800-GAMBLER.</small></div>`:'';
  const shortMoney=v=>`$${v>=10?Math.round(v).toLocaleString('en-US'):v.toFixed(2)}`;
  const moneyLine=p=>{const odds=Number(recommendedOdds(p)),stake=wagerStake(),win=odds>=100?stake*odds/100:odds<=-100?stake*100/Math.abs(odds):null;return win?`${shortMoney(stake)} wins ${shortMoney(win)}`:''};
  const cardBeforeCompact=card;
  card=function(p,rank=-1,featured=false){
    let html=cardBeforeCompact(p,rank,featured);
    if(state.view==='movement'||document.body.dataset.desktopPage==='movement')return html;
    const verdict=propVerdict(p),open=expanded.has(savedPropKey(p));
    html=html.replace(/<span class="top-play-badge">[\s\S]*?<\/span>/,'');
    html=html.replace(/<div class="card-stats-link">[^<]*<\/div>/,'');
    // Lift a whole <div> block out of the card by balancing its div tags.
    const take=opening=>{const start=html.indexOf(opening);if(start<0)return '';let depth=0,i=start;const tag=/<\/?div\b[^>]*>/g;tag.lastIndex=start;for(let m;(m=tag.exec(html));){depth+=m[0][1]==='/'?-1:1;if(!depth){i=tag.lastIndex;break}}const block=html.slice(start,i);html=html.slice(0,start)+html.slice(i);return block};
    const box=take('<div class="verdict verdict-'),evidence=take('<div class="card-evidence">'),why=take('<div class="featured-why">');
    const first=String(p.player||'').split(' ')[0];
    const more=`<div class="card-more"${open?'':' hidden'}>${box}${evidence}<button type="button" class="card-stats-btn" data-open-profile="${p.id}">${htmlEscape(first)}’s stats & recent games ›</button>${offerMarkup()}${why}</div>`;
    const money=verdict?.key==='read'?'The sportsbooks are charging extra here':moneyLine(p);
    const pill=verdict?`<span class="verdict-pill verdict-pill-${verdict.key}">${verdict.svg} ${verdict.label}</span>`:'';
    // Function replacers: "$100" in the text must not be read as a $1 group.
    html=html.replace(/(<section class="mockup-pick">[\s\S]*?<\/section>)/,match=>`${match}<p class="card-money"><span>${htmlEscape(money)}<span data-trend-tag="${p.id}"></span></span>${pill}</p>`)
      .replace(/<\/article>$/,()=>`${more}</article>`)
      .replace('class="prop-card mockup-card',`class="prop-card mockup-card compact-card${verdict?` compact-${verdict.key}`:''}${open?' expanded':''}`);
    return html;
  };
  const bindBeforeCompact=bindCards;
  bindCards=function(){
    bindBeforeCompact();
    $$('.prop-card.compact-card').forEach(el=>{
      const p=props.find(item=>item.id===+el.dataset.id);if(!p)return;
      const key=savedPropKey(p),more=el.querySelector('.card-more'),header=el.querySelector('.prop-player');
      // Tapping a card opens the shared detail sheet (BTGSheet, below).
      const toggle=()=>{el.classList.remove('expanded');if(more)more.hidden=true;expanded.delete(key);window.BTGSheet?.prop(p)};
      if(header){header.onclick=event=>{event.stopPropagation();toggle()};header.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}};header.setAttribute('aria-expanded',String(el.classList.contains('expanded')));header.setAttribute('aria-label',`${p.player}: show or hide details`)}
      el.onclick=event=>{if(event.target.closest('button,a,input,select,.mockup-pick,.card-more,[data-board-progress]'))return;toggle()};
      el.querySelector('[data-open-profile]')?.addEventListener('click',event=>{event.stopPropagation();window.btgCount?.('profile:open');openPlayerProfile(p)});
      el.querySelector('[data-card-stats]')?.addEventListener('click',event=>{event.stopPropagation();window.btgCount?.('card:stats');window.BTGSheet?.prop(p);
        const go=(n=0)=>{const box=document.querySelector('#hitDialogBody [data-bs-stats]');if(box&&!box.querySelector('.bs-loading,.sk-chart'))box.scrollIntoView({behavior:'smooth',block:'start'});else if(n<20)setTimeout(()=>go(n+1),150)};go()});
      el.querySelectorAll('[data-affiliate]').forEach(link=>link.addEventListener('click',event=>{event.stopPropagation();window.btgCount?.('affiliate:click')}));
    });
  };
})();

if(typeof fetch==='function')window.btgCountVisit?.('view:home');

// Pick alerts: a browser push notification whenever a new official pick
// posts. iPhones need the site added to the Home Screen first (iOS 16.4+).
(function(){
  // Which picks this phone is pinged for: sportsbook picks, prediction app
  // picks, or both. Kept on this device and sent with the subscription; the
  // first time, prediction pings follow the home view.
  const KINDS='btg-alert-kinds';
  // NBA picks are on unless turned off (k.nba===false).
  function alertKinds(){let k=null;try{k=JSON.parse(localStorage.getItem(KINDS)||'null')}catch{}return k&&typeof k==='object'?{alertSportsbook:k.sb!==false,alertPredictions:!!k.pm,alertNba:k.nba!==false}:{alertSportsbook:true,alertPredictions:true,alertNba:true}}
  function paintKinds(){const k=alertKinds(),sb=$('#alertSportsbook'),pm=$('#alertPredictions'),nba=$('#alertNba');if(sb)sb.checked=k.alertSportsbook;if(pm)pm.checked=k.alertPredictions;if(nba)nba.checked=k.alertNba}
  // At least one kind stays on: turning off the last one turns NFL picks back on.
  ['#alertSportsbook','#alertPredictions','#alertNba'].forEach(sel=>$(sel)?.addEventListener('change',()=>{const sb=$('#alertSportsbook'),pm=$('#alertPredictions'),nba=$('#alertNba');if(!sb.checked&&!pm.checked&&!nba?.checked){(sel==='#alertSportsbook'?(nba||pm):sb).checked=true}try{localStorage.setItem(KINDS,JSON.stringify({sb:sb.checked,pm:pm.checked,nba:nba?nba.checked:true}))}catch{}window.BTGSyncAlertBooks?.()}));
  $('#settingsBtn')?.addEventListener('click',paintKinds);paintKinds();
  const buttons=()=>$$('[data-alerts-toggle]');
  const supported=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent||'');
  const standalone=()=>window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true;
  const note=text=>['#alertsNote','#stAlertsNote'].forEach(sel=>{const el=$(sel);if(!el)return;el.textContent=text;el.hidden=!text});
  const show=on=>buttons().forEach(button=>{document.documentElement.classList.toggle('alerts-on',on);const label=on?'Alerts on':'Get pick alerts';if(button.dataset.alertsSwitch!==undefined){button.setAttribute('aria-checked',String(on));return}if(button.dataset.alertsKeep!==undefined){button.setAttribute('aria-pressed',String(on));return}if(button.dataset.alertsBanner!==undefined){button.setAttribute('aria-pressed',String(on));return}if(button.dataset.alertsSheet!==undefined){const strong=button.querySelector('strong');if(strong)strong.textContent=on?'Pick alerts are on':'Pick alerts';const span=button.querySelector('span');if(span)span.textContent=on?'Tap to turn them off':'Get a notification when a new official pick drops'}else button.textContent=label;button.setAttribute('aria-pressed',String(on))});
  const keyBytes=key=>{const b=atob(key.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-key.length%4)%4));return Uint8Array.from(b,c=>c.charCodeAt(0))};
  async function current(){try{const reg=await navigator.serviceWorker.getRegistration('/');return reg?await reg.pushManager.getSubscription():null}catch{return null}}
  async function turnOn(){
    // iPhones only allow web notifications from the Home Screen, so offer
    // email alerts first: one step in a free account.
    if(ios&&!standalone()){window.btgCount?.('alerts:email');if(window.BTGEmailSub&&!window.BTGAuth?.isSignedIn?.()){window.BTGEmailSub.open('iphone');return}const auth=window.BTGAuth;auth?.open?.(auth.hasAccount?.()?'account':'signup');note('On iPhone, email alerts are the easy way: tick “Email me when new picks post” in your free account. Prefer phone notifications? Add Bet This Guy to your Home Screen (Share → Add to Home Screen) and turn on pick alerts there.');return}
    // No notifications here (unsupported or blocked): email instead, so the tap still signs them up.
    const toEmail=why=>{window.btgCount?.(why);if(window.BTGEmailSub&&!window.BTGAuth?.isSignedIn?.()){window.BTGEmailSub.open(why);return true}return false};
    if(!supported()){if(!toEmail('alerts:unsupported'))note('This browser can’t show notifications. Try Chrome, Edge, Firefox or Safari.');return}
    const permission=await Notification.requestPermission();
    if(permission!=='granted'){if(!toEmail('alerts:denied'))note('Notifications are blocked for this site. Allow them in your browser settings, then tap Get pick alerts again.');return}
    const reg=await navigator.serviceWorker.register('/sw.js');await navigator.serviceWorker.ready;
    const {publicKey}=await (await fetch('/api/alerts/key')).json();
    const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:keyBytes(publicKey)});
    const response=await fetch('/api/alerts/subscribe',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...sub.toJSON(),books:preferences.bookPings===false?[]:(preferences.books||[]),follows:(window.BTGFollow?.read().players||[]).map(f=>f.name),priceView:window.BTGPriceView?.view?.()||'odds',state:window.BTGPriceView?.state?.()||'',...alertKinds()})});
    if(!response.ok){await sub.unsubscribe().catch(()=>{});note('Couldn’t turn alerts on right now. Try again in a minute.');return}
    show(true);note(window.BTGPriceView?.view?.()==='predictions'?'Alerts are on, with prediction-market prices. We’ll ping you when a new official pick drops. Switch to sportsbook odds at the top of the home screen.':preferences.books?.length?`Alerts are on. We’ll ping you when a new official pick drops, and when ${preferences.books.length===1?preferences.books[0]:'one of your sportsbooks'} has a good-value price.`:'Alerts are on. We’ll ping you when a new official pick drops.');window.btgCount?.('alerts:on');
  }
  // Saving Settings keeps the books stored with this phone's alerts up to date.
  window.BTGSyncAlertBooks=async()=>{try{if(!('serviceWorker' in navigator))return;const reg=await navigator.serviceWorker.getRegistration('/sw.js');const sub=await reg?.pushManager?.getSubscription();if(sub)await fetch('/api/alerts/subscribe',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...sub.toJSON(),books:preferences.bookPings===false?[]:(preferences.books||[]),follows:(window.BTGFollow?.read().players||[]).map(f=>f.name),priceView:window.BTGPriceView?.view?.()||'odds',state:window.BTGPriceView?.state?.()||'',...alertKinds()})})}catch{}};
  async function turnOff(sub){
    await fetch('/api/alerts/unsubscribe',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({endpoint:sub.endpoint})}).catch(()=>{});
    await sub.unsubscribe().catch(()=>{});show(false);note('Alerts are off.');window.btgCount?.('alerts:off');
  }
  buttons().forEach(button=>button.addEventListener('click',async()=>{
    if(button.dataset.alertsSheet!==undefined)$('#moreSheet')?.close?.();
    try{const sub=supported()?await current():null;sub?await turnOff(sub):chooseAlerts()}catch{note('Couldn’t change alerts right now. Try again in a minute.')}
  }));
  // How to get alerts: X first (every pick posts there the second it locks,
  // and its bell works on any phone), then email, then this site's own
  // notifications (one tap on Android and computers; iPhone needs the Home Screen).
   window.BTGChooseAlerts=()=>chooseAlerts();
   // For the follow ask (Nov 5): this phone's subscription, whether push works here, and turning it on.
   window.BTGPush={current,possible:()=>{try{return supported()&&!(ios&&!standalone())&&Notification.permission!=='denied'}catch{return false}},on:async()=>{await turnOn();return current()}};
  function chooseAlerts(){
    let d=document.getElementById('alertChooser');
    if(!d){d=document.createElement('dialog');d.id='alertChooser';d.className='alert-chooser';d.setAttribute('aria-labelledby','acTitle');document.body.append(d)}
    const iphoneWeb=ios&&!standalone();
    d.innerHTML=`<button type="button" class="ac-x" data-ac-close aria-label="Close">×</button><p class="ac-eyebrow">FREE PICK ALERTS</p><h2 id="acTitle">How do you want your alerts?</h2>
      <button type="button" class="ac-opt ac-main" data-ac="email"><b>✉️ Email me the picks</b><span>No account or app needed. Picks that lock together come in one email.</span></button>
      <button type="button" class="ac-opt" data-ac="x"><b>𝕏 Get alerts on X</b><span>Follow <strong>@BetThisGuy</strong>, tap the 🔔 bell and pick <strong>All posts</strong>. Every pick posts there the second it locks.</span></button>
      <button type="button" class="ac-opt" data-ac="site"><b>🔔 Notifications from this site</b><span>${iphoneWeb?'iPhone: add Bet This Guy to your Home Screen first (Share → Add to Home Screen).':'One tap on Android and computers.'}</span></button>`;
    const close=()=>{try{d.close()}catch{}};
    d.querySelector('[data-ac-close]').onclick=close;d.onclick=e=>{if(e.target===d)close()};
    d.querySelector('[data-ac="x"]').onclick=()=>{window.btgCount?.('alerts:x');close();
      const web='https://x.com/BetThisGuy';
      // iPhone: the X app's own link opens the app (a web link would open the
      // site); if X isn't installed, the website opens instead.
      if(ios){let left=false;const away=()=>{left=true};document.addEventListener('visibilitychange',away,{once:true});location.href='twitter://user?screen_name=BetThisGuy';setTimeout(()=>{document.removeEventListener('visibilitychange',away);if(!left&&document.visibilityState==='visible')window.open(web,'_blank','noopener')},1500)}
      else window.open(web,'_blank','noopener');
      note('In X: tap Follow, then the 🔔 bell and choose All posts.')};
    d.querySelector('[data-ac="email"]').onclick=()=>{window.btgCount?.('alerts:choose-email');close();if(window.BTGEmailSub&&!window.BTGAuth?.isSignedIn?.()){window.BTGEmailSub.open('chooser');return}const auth=window.BTGAuth;auth?.open?.(auth.hasAccount?.()?'account':'signup')};
    d.querySelector('[data-ac="site"]').onclick=()=>{window.btgCount?.('alerts:choose-site');close();turnOn().catch(()=>note('Couldn’t turn on alerts right now. Try again in a minute.'))};
    window.btgCount?.('alerts:chooser');
    try{d.showModal()}catch{d.setAttribute('open','')}
  }
  // The phone may still hold a subscription we no longer have (expired and
  // removed on send): then alerts read as off, with a note to turn them back on.
  if(supported())current().then(async sub=>{
    if(!sub){show(false);return}
    let active=true;try{const r=await fetch('/api/alerts/check',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({endpoint:sub.endpoint})});if(r.ok)active=(await r.json()).active!==false}catch{}
    if(active){show(true);return}
    await sub.unsubscribe().catch(()=>{});show(false);window.btgCount?.('alerts:lapsed');
    note('Your pick alerts stopped working on this device. Tap Get pick alerts to turn them back on.');
    const bar=document.getElementById('alertsHero');if(bar){bar.hidden=false;bar.classList.add('alerts-hero-pulse')}
  });
})();

// Share cards: the Share button attaches a 1080×1080 image of the pick. The
// image is drawn when a card opens, because phones only allow sharing files
// straight after a tap.
(function(){
  const logo=new Image();logo.src='/logo.png';
  const ready=new Map();
  const palette={send:{fg:'#5ff0b5',bg:'rgba(31,216,143,.16)',line:'rgba(31,216,143,.6)'},flip:{fg:'#ffd66e',bg:'rgba(255,196,64,.14)',line:'rgba(255,196,64,.5)'},read:{fg:'#ff9d9d',bg:'rgba(255,90,90,.14)',line:'rgba(255,90,90,.5)'}};
  const shareKey=p=>JSON.stringify([p.id,p.side,p.line,recommendedOdds(p),p.bestBook,propVerdict(p)?.key,wagerStake()]);
  const fit=(ctx,text,max,size,weight='700',family="'Space Grotesk', 'DM Sans', sans-serif")=>{let s=size;do{ctx.font=`${weight} ${s}px ${family}`;s-=2}while(ctx.measureText(text).width>max&&s>20);return s};
  function drawPickCard(p){
    const verdict=propVerdict(p)||VERDICTS.flip,c=palette[verdict.key],W=1080,canvas=document.createElement('canvas');canvas.width=W;canvas.height=W;const ctx=canvas.getContext('2d');
    const bg=ctx.createLinearGradient(0,0,W,W);bg.addColorStop(0,'#0b1d3f');bg.addColorStop(1,'#050b1d');ctx.fillStyle=bg;ctx.fillRect(0,0,W,W);
    const glow=ctx.createRadialGradient(W*.15,W*.1,10,W*.15,W*.1,W*.8);glow.addColorStop(0,verdict.key==='send'?'rgba(31,216,143,.28)':'rgba(28,108,255,.3)');glow.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,W,W);
    if(logo.complete&&logo.naturalWidth)ctx.drawImage(logo,72,64,360,360*logo.naturalHeight/logo.naturalWidth);
    // Verdict badge
    const label=`${verdict.icon}  ${verdict.label.toUpperCase()}`;ctx.font="700 44px 'Space Grotesk', sans-serif";const bw=ctx.measureText(label).width+72;
    ctx.fillStyle=c.bg;ctx.strokeStyle=c.line;ctx.lineWidth=4;ctx.beginPath();ctx.roundRect(72,250,bw,96,48);ctx.fill();ctx.stroke();ctx.fillStyle=c.fg;ctx.textBaseline='middle';ctx.fillText(label,108,300);
    // Player and bet
    ctx.textBaseline='alphabetic';ctx.fillStyle='#ffffff';fit(ctx,p.player,W-144,108);ctx.fillText(p.player,72,478);
    const bet=p.binary?p.market:`${p.side} ${p.line} ${String(p.market||'').toLowerCase()}`;ctx.fillStyle='#cfe0f5';fit(ctx,bet,W-144,64,'600',"'DM Sans', sans-serif");ctx.fillText(bet,72,566);
    // Price box
    ctx.fillStyle='rgba(255,255,255,.06)';ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(72,620,W-144,190,32);ctx.fill();ctx.stroke();
    ctx.fillStyle='#ffffff';ctx.font="700 96px 'Space Grotesk', sans-serif";const odds=formatOdds(recommendedOdds(p));ctx.fillText(odds,112,742);
    const price=ctx.measureText(odds).width;ctx.fillStyle='#9fb6d6';ctx.font="500 36px 'DM Sans', sans-serif";const book=p.bestBook&&p.bestBook!=='Best available'&&p.bestBook!=='Demo market'?`at ${p.bestBook}`:'best price we found';ctx.fillText(book,136+price,712);
    const odd=Number(recommendedOdds(p)),stake=wagerStake(),win=odd>=100?stake*odd/100:odd<=-100?stake*100/Math.abs(odd):0;ctx.fillStyle=c.fg;ctx.font="700 36px 'DM Sans', sans-serif";ctx.fillText(verdict.key==='read'?'The books are taking extra. Skip it.':`$${stake.toLocaleString('en-US')} wins $${Math.round(win).toLocaleString('en-US')}`,136+price,760);
    // Game and footer
    ctx.fillStyle='#9fb6d6';ctx.font="500 34px 'DM Sans', sans-serif";const game=`${String(p.team||'').replace(' · ',' ')}${p.time?` · ${p.time}`:''}`;fit(ctx,game,W-144,34,'500',"'DM Sans', sans-serif");ctx.fillText(game,72,880);
    ctx.fillStyle='#ffffff';ctx.font="700 38px 'Space Grotesk', sans-serif";ctx.fillText('betthisguy.com',72,990);
    ctx.fillStyle='#7f96b8';ctx.font="500 26px 'DM Sans', sans-serif";ctx.textAlign='right';ctx.fillText('21+ · Odds change. Check before you bet.',W-72,990);ctx.textAlign='left';
    return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(new File([blob],`bet-this-guy-${String(p.player).toLowerCase().replace(/[^a-z0-9]+/g,'-')}.jpg`,{type:'image/jpeg'})):reject(new Error('no image')),'image/jpeg',.9));
  }
  // Official picks: 1200×675 (X's image size): the pick, its price and book,
  // what it wins against a fair price (or the result), and the record.
  // Nov 4: share the same new-design graphic the X post uses (server-rendered),
  // falling back to the canvas drawing below.
  async function serverCard(r){if(!/^(official|nba)\|/.test(String(r?.id||'')))return null;
    try{const done=['won','lost','push'].includes(r.result),res=await fetch(`/api/x-card.png?id=${encodeURIComponent(r.id)}${done?'&result=1':''}`,{signal:AbortSignal.timeout(8000)});if(!res.ok)return null;const blob=await res.blob();return blob.size>1000?new File([blob],'bet-this-guy-pick.png',{type:'image/png'}):null}catch{return null}}
  function drawOfficialCard(r){return serverCard(r).then(f=>f||drawOfficialCanvas(r))}
  function drawOfficialCanvas(r){
    const {recordLegs,graded,legText,winLine}=window.BTGOfficialBits||{};if(!winLine)return Promise.resolve(null);
    const legs=recordLegs(r),isParlay=r.kind==='parlay',done=graded(r),won=done&&r.result==='won',W=1200,H=675,canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const ctx=canvas.getContext('2d');
    const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#0b1d3f');bg.addColorStop(1,'#050b1d');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    const glow=ctx.createRadialGradient(W*.12,H*.1,10,W*.12,H*.1,W*.7);glow.addColorStop(0,won?'rgba(31,216,143,.3)':'rgba(28,108,255,.3)');glow.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
    if(logo.complete&&logo.naturalWidth)ctx.drawImage(logo,64,52,260,260*logo.naturalHeight/logo.naturalWidth);
    const tag=won?'✅  HIT':done&&r.result==='lost'?'LOST':'OFFICIAL PICK';ctx.font="700 30px 'Space Grotesk', sans-serif";const tw=ctx.measureText(tag).width+52;
    ctx.fillStyle=won?'rgba(31,216,143,.16)':'rgba(255,255,255,.08)';ctx.strokeStyle=won?'rgba(31,216,143,.6)':'rgba(255,255,255,.2)';ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(W-64-tw,48,tw,62,31);ctx.fill();ctx.stroke();ctx.fillStyle=won?'#5ff0b5':'#cfe0f5';ctx.textBaseline='middle';ctx.fillText(tag,W-64-tw+26,80);ctx.textBaseline='alphabetic';
    const title=isParlay?`${legs.length}-leg parlay`:r.player,bet=isParlay?legs.map(l=>`${l.player} ${legText(l)}`).join(' + '):legText({side:r.side,line:r.line,market:String(r.market||'').toLowerCase()});
    ctx.fillStyle='#ffffff';fit(ctx,title,W-128,92);ctx.fillText(title,64,250);
    ctx.fillStyle='#cfe0f5';fit(ctx,bet.charAt(0).toUpperCase()+bet.slice(1),W-128,46,'600',"'DM Sans', sans-serif");ctx.fillText(bet.charAt(0).toUpperCase()+bet.slice(1),64,318);
    const odds=isParlay?r.combined_odds:r.odds,book=[...new Set(legs.map(l=>l.book).filter(Boolean))][0]||'';
    ctx.fillStyle='rgba(255,255,255,.06)';ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(64,360,W-128,150,28);ctx.fill();ctx.stroke();
    ctx.fillStyle='#ffffff';ctx.font="700 72px 'Space Grotesk', sans-serif";const o=formatOdds(odds);ctx.fillText(o,100,462);const ow=ctx.measureText(o).width;
    ctx.fillStyle='#9fb6d6';ctx.font="500 32px 'DM Sans', sans-serif";if(book)ctx.fillText(`at ${book}`,116+ow,458);
    const line=document.createElement('div');line.innerHTML=winLine(r,isParlay,odds,done);const money=line.textContent||'';
    ctx.fillStyle=won?'#5ff0b5':done&&r.result==='lost'?'#ff9d9d':'#5ff0b5';ctx.font="700 34px 'DM Sans', sans-serif";ctx.textAlign='right';fit(ctx,money,W-200-ow-(book?ctx.measureText(`at ${book}`).width:0),34,'700',"'DM Sans', sans-serif");ctx.fillText(money,W-100,458);ctx.textAlign='left';
    const sea=window.BTG_SEASON,start=String(r.id||'').startsWith('nba|')?'tip-off':'kickoff';
    const rec=sea&&sea.wins+sea.losses>=5?`Season ${window.btgRecordText(sea)}${sea.tracked>=5?` · beat the ${start} price on ${sea.beat} of ${sea.tracked}`:''}`:'Every pick posted before the game and graded in public';
    ctx.fillStyle='#9fb6d6';fit(ctx,rec,W-128,30,'500',"'DM Sans', sans-serif");ctx.fillText(rec,64,568);
    ctx.fillStyle='#ffffff';ctx.font="700 34px 'Space Grotesk', sans-serif";ctx.fillText('betthisguy.com',64,628);
    ctx.fillStyle='#7f96b8';ctx.font="500 24px 'DM Sans', sans-serif";ctx.textAlign='right';ctx.fillText('21+ · Odds change. Check before you bet.',W-64,628);ctx.textAlign='left';
    return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(new File([blob],`bet-this-guy-${String(title).toLowerCase().replace(/[^a-z0-9]+/g,'-')}.png`,{type:'image/png'})):reject(new Error('no image')),'image/png'));
  }
  window.BTGShareCard={drawPickCard,official:drawOfficialCard};
  const prepare=p=>{const key=shareKey(p),have=ready.get(p.id);if(have?.key===key)return;ready.set(p.id,{key,file:null});drawPickCard(p).then(file=>{const entry=ready.get(p.id);if(entry?.key===key)entry.file=file}).catch(()=>{})};
  // Draw the image as soon as a card opens (or on hover/press on desktop).
  document.addEventListener('click',event=>{const card=event.target.closest?.('.prop-card.compact-card');if(!card)return;setTimeout(()=>{if(!card.classList.contains('expanded'))return;const p=props.find(x=>x.id===+card.dataset.id);if(p)prepare(p)},0)},true);
  document.addEventListener('pointerover',event=>{const button=event.target.closest?.('[data-share-prop]');if(!button)return;const p=props.find(x=>x.id===+button.dataset.shareProp);if(p)prepare(p)});
  const shareBefore=shareProp;
  shareProp=async function(p,button){
    const entry=ready.get(p.id),file=entry?.key===shareKey(p)?entry.file:null;
    if(file&&navigator.canShare?.({files:[file]})){
      window.btgCount?.('share');
      try{await navigator.share({files:[file],text:`${shareText(p)} ${location.origin}`});return}catch(error){if(error?.name==='AbortError')return}
    }
    return shareBefore(p,button);
  };
})();

// Free-account gate. The whole board and every card breakdown are open to
// everyone; a free account unlocks the line-movement page and charts. In
// 37 showings in a week, the old board wall got no sign-up clicks, so the
// board now asks for the easier thing instead: turn on pick alerts (no
// account), with the season record as the reason.
(function(){
  const FREE_OTHERS=3,FREE_OPENS=3,FREE_MOVERS=3,OPENS_KEY='btg-free-opens';
  const hasAccount=()=>Boolean(window.BTGAuth?.hasAccount?.());
  const today=()=>new Date().toLocaleDateString('en-CA');
  const readOpens=()=>{try{const saved=JSON.parse(localStorage.getItem(OPENS_KEY)||'null');return saved?.day===today()&&Array.isArray(saved.keys)?saved.keys:[]}catch{return []}};
  // Reopening a card already opened today is free. Without storage, allow.
  const allowOpen=key=>{try{const keys=readOpens();if(keys.includes(key))return true;if(keys.length>=FREE_OPENS)return false;keys.push(key);localStorage.setItem(OPENS_KEY,JSON.stringify({day:today(),keys}));return true}catch{return true}};
  let shownCounted=false;
  const countShown=()=>{if(!shownCounted){shownCounted=true;window.btgCount?.('gate:shown')}};
  const signup=view=>{window.btgCount?.(view==='signup'?'gate:signup':'gate:login');window.BTGAuth?.open?.(view)};
  const bindGate=root=>root.querySelectorAll('[data-gate]').forEach(button=>button.onclick=event=>{event.preventDefault();event.stopPropagation();signup(button.dataset.gate)});
  const buttons=`<div class="gate-actions"><button type="button" class="gate-primary" data-gate="signup">Create a free account</button><button type="button" class="gate-secondary" data-gate="login">Sign in</button></div>`;
  const plural=(n,word)=>`${n} ${word}${n===1?'':'s'}`;
  const movementPage=()=>state.view==='movement'||document.body.dataset.desktopPage==='movement';
  function gateList(){
    const list=$('#propList');if(!list)return;
    list.querySelector('.board-gate')?.remove();
    if(hasAccount()||selectedPlayer)return;
    const moving=movementPage();if(!moving)return;
    const cards=[...list.querySelectorAll(':scope>.prop-card')];let others=0;
    const locked=cards.filter(el=>{if(!moving&&el.classList.contains('compact-send'))return false;others++;return others>(moving?FREE_MOVERS:FREE_OTHERS)});
    if(!locked.length)return;
    const more=list.querySelector('#loadMoreProps'),unrendered=!moving&&more?Math.max(0,(Number(visiblePropTotal)||0)-cards.length):0,hidden=locked.length+unrendered;
    more?.remove();
    // Locked cards move below everything free, so no free card sits under the panel.
    locked.forEach(el=>list.append(el));
    locked.forEach((el,index)=>{el.hidden=index>=2;el.classList.toggle('gate-blur',index<2);el.setAttribute('aria-hidden','true');el.inert=true});
    const panel=document.createElement('div');panel.className='board-gate';
    panel.innerHTML=`<p class="gate-eyebrow">${icon('lock')} FREE ACCOUNT</p><h3>${plural(hidden,moving?'more line move':'more rated prop')} on this board</h3><p>${moving?'See every line and price move with the full history chart.':'See every prop we rated, including Fair price and Overpriced ratings, with the reasons behind each.'} Free, no card needed.</p>${buttons}`;
    (locked[1]||locked[0]).after(panel);bindGate(panel);countShown();
  }
  const renderBeforeGate=render;
  render=function(){renderBeforeGate();gateList()};
  const bindBeforeGate=bindCards;
  bindCards=function(){
    bindBeforeGate();
    $$('.prop-card.compact-card').forEach(el=>{
      const p=props.find(item=>item.id===+el.dataset.id);if(!p)return;
      const key=savedPropKey(p),header=el.querySelector('.prop-player');
      const guard=handler=>handler&&function(event){
        if(event.target.closest?.('button,a,input,select,.mockup-pick,.card-more,[data-board-progress]')&&this===el)return handler.call(this,event);
        if(hasAccount()||!movementPage()||el.classList.contains('expanded')||allowOpen(key)){el.querySelector('.card-gate')?.remove();return handler.call(this,event)}
        event.stopPropagation();
        if(el.querySelector('.card-gate'))return el.querySelector('.card-gate').remove();
        const note=document.createElement('div');note.className='card-gate';
        note.innerHTML=`<p><strong>You’ve used today’s ${FREE_OPENS} free breakdowns.</strong> Create a free account to open every card, any time.</p>${buttons}`;
        el.append(note);bindGate(note);countShown();
      };
      if(header)header.onclick=guard(header.onclick);
      el.onclick=guard(el.onclick);
    });
  };
  const movementDetailBeforeGate=openMovementDetail;
  openMovementDetail=function(id){
    if(hasAccount())return movementDetailBeforeGate(id);
    const dialog=$('#movementDialog'),host=$('#movementDetail');if(!dialog||!host)return;
    host.innerHTML=`<div class="board-gate board-gate-dialog"><p class="gate-eyebrow">${icon('lock')} FREE ACCOUNT</p><h3>See the full line history</h3><p>Every price and line change we recorded for this bet, charted from open to kickoff. Free, no card needed.</p>${buttons}</div>`;
    bindGate(host);countShown();
    host.querySelectorAll('[data-gate]').forEach(button=>button.addEventListener('click',()=>dialog.close?.()));
    if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
  };
  addEventListener('btg-auth',()=>render());
})();

// The bet screen's shared pieces (every prop opens it: picks, parlay legs,
// Worth a look, close calls, the board; sportsbook and prediction apps; NFL and NBA).
// betWhy: the plain-English case for or against a price. need is the chance
// the price needs to break even (after the app's fee for prediction apps),
// fair is how often the sportsbooks say it happens.
// When the last 10 games point the other way, say so under the why.
function headsUp(host,slot,done){
  const [h,n]=String(slot.querySelector('[data-l10]')?.dataset.l10||'').split('/').map(Number),why=host.querySelector('.bs-why');
  if(why&&n>=6&&h/n<=.3&&!why.querySelector('.bs-heads'))why.insertAdjacentHTML('beforeend',`<p class="bs-heads">Heads up: ${done?'it had':'this has'} hit just ${h} of the last ${n} games.</p>`);
}
// The bet screen's "why", in dollars: what this bet pays against what a bet
// this likely should pay. How likely comes from the sportsbooks' odds with
// their cut taken out. `good` is the edge (in points) a Good value needs.
function betWhy({need,fair,where,stake=100,done=false,good=.95}){
  need=Number(need);fair=Number(fair);if(!Number.isFinite(need)||!Number.isFinite(fair)||need<=0||fair<=0||need>=100||fair>=100)return null;
  // Prediction apps quote what a bet pays back in total, sportsbooks what it wins on top.
  const app=/^(Novig|ProphetX|Kalshi|Polymarket|Polymarket \(US\)|BetOpenly)$/i.test(String(where||'')),back=app?0:1;
  const gap=fair-need,win=Math.round(stake*(100/need-back)),should=Math.round(stake*(100/fair-back)),diff=win-should,usd=v=>`$${Math.abs(v).toLocaleString('en-US')}`;
  const often=fair>=10?`about ${Math.max(1,Math.min(9,Math.round(fair/10)))} in 10 times`:`about 1 in ${Math.round(100/fair)} times`;
  const cls=gap>=good?'g':gap<=-3.5?'r':'n';
  const title=`${done?'Paid':'Pays'} ${cls==='g'?'more than':cls==='r'?'less than':'about what'} it should`;
  const end=cls==='g'?`${usd(diff)} extra.`:cls==='r'?`${usd(diff)} less than it should.`:done?(diff>0?`${usd(diff)} extra.`:diff<0?`${usd(diff)} less.`:'about the same.'):diff>0?`${usd(diff)} extra, but not enough to make it a pick.`:diff<0?`${usd(diff)} less, so it’s not a pick.`:'about the same, so it’s not a pick.';
  const fairly=app?`should ${done?'have paid':'pay'} about ${usd(should)} back on a ${usd(stake)} bet. ${where} ${done?'paid':'pays'} ${usd(win)}`:done?`should have won about ${usd(should)} on a ${usd(stake)} bet. ${where}’s price paid ${usd(win)} on a win`:`should win about ${usd(should)} on a ${usd(stake)} bet. At ${where} it wins ${usd(win)}`;
  const labels=app?[`${where} ${done?'paid':'pays'}`,done?'Should have paid':'Should pay']:done?[`${where} paid`,'Should have paid']:[`Wins at ${where}`,'Should win'];
  return {title,text:`The sportsbooks’ odds ${done?'said this would hit':'say this hits'} ${often}. A bet like that ${fairly}: ${end}`,where,done,win:usd(win),should:usd(should),cls,gap,labels};
}
// Worth a look (sportsbook or prediction app) on the bet screen.
function openLeanSheet(x,pm=false){
  if(!x||!window.BTGSheet)return;window.btgCount?.('card:open');
  const o=pm?(x.netOdds??x.odds):x.odds,d0=Number(o)>=100?1+o/100:Number(o)<=-100?1+100/-o:null,need=d0?100/d0:null;
  const fair=pm&&Number.isFinite(Number(x.fair))?Number(x.fair):need!=null&&Number.isFinite(Number(x.edge))?need+Number(x.edge):null;
  const sport=typeof LEAGUE!=='undefined'&&LEAGUE==='NBA'?'NBA':'NFL',sp=statsProp({...x,sport,gameTime:x.gameTime}),bp=boardPropFor(x),side=x.side==='Under'?'Under':'Over';
  const bet=`${x.side} ${x.line} ${String(x.market||'').toLowerCase()}`;
  const when=betWhen(x.gameTime);
  window.BTGSheet.open({chip:{cls:'n',icon:'fair',text:'Just missed · not a pick'},title:x.player,photo:x.player,sport,bet:bet.charAt(0).toUpperCase()+bet.slice(1),
    game:[String(x.team||'').replace(' · ',' '),when].filter(Boolean).join(' · '),price:pm?(need?`${Math.round(need)}%`:'—'):formatOdds(o),stake:stakeText(wagerStake()),money:d0?(pm?pmPays(wagerStake(),d0):bookPays(wagerStake(),d0)):'—',moneyCls:'pos',
    why:(betWhy({need,fair,where:pm?x.exchange:(x.book||'The best book'),price:formatOdds(o),pm})),statsProp:sp,
    slip:bp?{inSlip:()=>state.slip.some(l=>l.key===slipSelectionKey(bp,side)),toggle:()=>toggleLeg(bp,side,pm?slipPmOf(x):null)}:null,
    rows:[['Best price',pm?`${x.exchange} · ${need?Math.round(need)+'%':''}`:(x.book||'—'),'']],
    note:'Close to our bar but not an official pick, so it’s not counted in our record.',
    links:[{text:`${String(x.player||'').split(' ').slice(-1)[0]}’s stats & game log ›`,onClick:()=>openPlayerProfile(sp)}]});
}
// Rows on the home lists: tap the row for the bet screen, tap the price to add it to the slip.
function bindBetRows(host,list,open){
  if(!host)return;host.querySelectorAll('[data-bet-i]').forEach(el=>{const x=list[+el.dataset.betI];if(!x)return;
    el.onclick=e=>{if(e.target.closest('[data-slip-price]')){e.stopPropagation();if(!addBetToSlip(x))open(x);return}open(x)};
    el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(x)}}});
}
// A pick or Worth a look prop as the board's prop, so a price tap can add it to the slip.
function boardPropFor(x){
  if(typeof props==='undefined'||!x)return null;const nm=v=>String(v||'').toLowerCase().replace(/[^a-z]/g,'');
  return props.find(q=>nm(q.player)===nm(x.player)&&String(q.market).toLowerCase()===String(x.market||'').toLowerCase()&&Number(q.line)===Number(x.line))||null;
}
// The pick's prop on the board now. When the posted line is gone (Nov 2:
// Dyson Daniels Under 5.5 assists moved to 6.5, so Add to slip vanished), the
// same player and stat at the current line, and whether the move helps the
// pick (an Under's line up, an Over's line down). Only a move that helps can
// go in the slip; one that hurts says we'd pass at the new number.
function boardPropNow(x){
  const exact=boardPropFor(x);if(exact)return {p:exact,moved:null};if(typeof props==='undefined'||!x)return null;
  const nm=v=>String(v||'').toLowerCase().replace(/[^a-z]/g,''),q=props.find(q=>nm(q.player)===nm(x.player)&&String(q.market).toLowerCase()===String(x.market||'').toLowerCase());if(!q)return null;
  const under=x.side==='Under',ourWay=under?Number(q.line)>Number(x.line):Number(q.line)<Number(x.line);
  return {p:q,moved:{from:x.line,line:q.line,ourWay}};
}
const betWhen=iso=>{const d=new Date(iso);return Number.isFinite(d.getTime())?d.toLocaleString([],{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):''};
function slipToast(text){
  let el=document.getElementById('slipToast');if(!el){el=document.createElement('div');el.id='slipToast';el.className='slip-toast';el.setAttribute('role','status');document.body.append(el)}
  el.innerHTML=text;el.querySelector('[data-open-slip]')?.addEventListener('click',()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close?.());(document.querySelector('.mobile-nav [data-page-link="slip"]')||document.querySelector('[data-page-link="slip"]'))?.click();el.classList.remove('on')});el.classList.add('on');clearTimeout(slipToast.t);slipToast.t=setTimeout(()=>el.classList.remove('on'),2200);
}
// Tap a price anywhere: add that bet to the slip (never open a book or app). Returns false when the prop isn't on the board.
// A prediction pick or lean keeps its app and price in the slip.
function slipPmOf(x){return x?.pm?.exchange?{exchange:x.pm.exchange,odds:x.pm.odds??x.odds}:x?.exchange&&!x.book?{exchange:x.exchange,odds:x.netOdds??x.odds}:null}
// A premade parlay into the slip: it replaces what's there with every leg,
// matched to the live board. Prediction parlays keep their app and price.
function parlayLegsFor(r){
  let legs=Array.isArray(r?.legs)?r.legs:[];if(!legs.length)try{legs=JSON.parse(r?.legs_json||'[]')}catch{}
  const app=r?.pm?.exchange||(r?.exchange&&!r.book?r.exchange:null);
  const out=legs.map(l=>{const p=boardPropFor(l);if(!p)return null;const side=l.side==='Under'?'Under':'Over';
    if(!app)return {p,side,pm:null};const hit=window.BTGPmBoard?.hit?.({...p,side}),o=Number(l.netOdds??l.odds)||(hit&&hit.exchange===app?hit.odds:null);return {p,side,pm:o?{exchange:app,odds:o}:null}});
  return out.length>=2&&out.every(Boolean)?out:null;
}
// A pick tapped before its game's props have loaded waits for them, then adds (Nov 5).
function slipAfterLoad(fn,x){if(x?.__afterLoad||typeof parlayUniverseReady==='undefined'||parlayUniverseReady)return false;wantParlayWarmup();slipToast('Getting the latest price…');ensureParlayUniverse().then(()=>fn({...x,__afterLoad:true})).catch(()=>{});return 'loading'}
function addParlayToSlip(r){
  const legs=parlayLegsFor(r);if(!legs)return slipAfterLoad(v=>addParlayToSlip(v),r);state.slip=[];toggleLeg.quiet=true;try{for(const l of legs)toggleLeg(l.p,l.side,l.pm)}finally{toggleLeg.quiet=false}state.slipMode='parlay';renderSlip();
  slipToast(`${icon('check')} Parlay added to your slip · <button type="button" data-open-slip>Open slip</button>`);window.btgCount?.('slip:parlay');return true;
}
function addBetToSlip(x){
  const now=boardPropNow(x);if(!now)return slipAfterLoad(v=>addBetToSlip(v),x);if(now.moved&&!now.moved.ourWay)return false;const p=now.p;const side=x.side==='Under'?'Under':'Over',key=slipSelectionKey(p,side);
  if(!state.slip.some(l=>l.key===key)){toggleLeg.quiet=true;try{toggleLeg(p,side,slipPmOf(x))}finally{toggleLeg.quiet=false}}slipToast(`${icon('check')} Added to your slip · <button type="button" data-open-slip>Open slip</button>`);window.btgCount?.('slip:add');return true;
}
// One detail sheet for everything a visitor taps: board props, this week's
// official picks, past picks and parlays. Same layout every time: status chip,
// the bet, price and payout, at most three facts, a price chart (free account)
// and one main action.
(function(){
  const hasAccount=()=>Boolean(window.BTGAuth?.hasAccount?.());
  const esc=htmlEscape;
  const oddsDecimal=o=>{o=Number(o);return o>=100?1+o/100:o<=-100?1+100/Math.abs(o):null};
  function chart(c){
    if(!c)return '';
    if(!hasAccount())return `<div class="bs-gate"><span>${icon('lock')} Price history</span><button type="button" data-bs-gate="signup">Free account</button></div>`;
    if(c.open)return `<button type="button" class="bs-history" data-bs-history>${esc(c.label)} <span>›</span></button>`;
    const ds=c.points.map(o=>oddsDecimal(o)).filter(Boolean);if(ds.length<2)return '';
    const W=300,H=46,lo=Math.min(...ds),hi=Math.max(...ds),span=(hi-lo)||1,xy=ds.map((v,i)=>[6+i*(W-12)/(ds.length-1),6+(H-12)*(1-(v-lo)/span)]);
    return `<div class="bs-chart"><div><span>${esc(c.label)}</span><span>${esc(formatOdds(c.points[0]))} → ${esc(formatOdds(c.points.at(-1)))}</span></div><svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="${esc(c.label)}"><polyline points="${xy.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="${xy.at(-1)[0].toFixed(1)}" cy="${xy.at(-1)[1].toFixed(1)}" r="3.5" fill="currentColor"/></svg></div>`;
  }
  // The open bet screen's live tracker redraws with every live update.
  let sheetLiveFn=null;(window.btgLiveHooks||=[]).push(()=>{const el=document.querySelector('dialog[open] [data-bs-live]');if(el&&sheetLiveFn)el.innerHTML=sheetLiveFn()});
  function renderSheet(m){
    sheetLiveFn=m.live||null;
    const legs=m.legs?`<div class="bs-legs">${m.legs.map((l,i)=>`<${l.onClick?'button type="button"':'div'} class="bs-leg" data-bs-leg="${i}"><span><b>${esc(l.title)}</b><small>${esc(l.text)}</small></span><span class="bs-leg-end">${l.result?`<em class="bs-res ${l.result==='won'?'pos':l.result==='lost'?'neg':''}">${l.result==='won'?'Hit':esc(l.result)}</em>`:''}<b>${esc(l.odds)}</b>${l.onClick?'<i>›</i>':''}</span></${l.onClick?'button':'div'}>`).join('')}</div>`:'';
    const rows=m.rows?.length?`<div class="bs-rows">${m.rows.map(([a,b,c],i)=>`<div><span>${esc(a)}</span><b class="${c||''}" data-bs-row="${i}">${esc(b)}</b></div>`).join('')}</div>`:'';
    const acts=m.actions?.length?`<div class="bs-acts">${m.actions.map((a,i)=>`<button type="button" class="bs-btn ${a.primary?'p':''} ${a.wide||a.primary?'wide':''}" data-bs-act="${i}" ${a.label?'':`aria-label="${esc(a.aria||'')}"`}>${a.icon?icon(a.icon):''}${a.label?esc(a.label):''}</button>`).join('')}</div>`:'';
    const photo=m.photo?`<span class="bs-photo"><span>${esc(String(m.photo).split(' ').map(s=>s[0]||'').join('').slice(0,2))}</span><img src="/api/player-photo?name=${encodeURIComponent(m.photo)}${m.sport==='NBA'?'&sport=NBA':''}" alt="" onerror="this.remove()"></span>`:'';
    const w=m.why,meter=w?`<div class="bs-pay"><div><small>${esc(w.labels?.[0]||`${w.where} pays`)}</small><b class="${w.cls==='g'?'pos':w.cls==='r'?'neg':''}">${w.win}</b></div><div><small>${esc(w.labels?.[1]||'Should pay')}</small><b>${w.should}</b></div></div>`:'';
    const why=w?`<div class="bs-why bs-why-${w.cls}"><p class="bs-why-h">${esc(w.title)}</p><p>${esc(w.text)}</p>${meter}</div>`:'';
    return `<div class="bsheet"><span class="bs-chip bs-${m.chip.cls}">${m.chip.icon?icon(m.chip.icon):''}${esc(m.chip.text)}</span><div class="bs-head">${photo}<div><h2>${esc(m.title)}</h2>${m.bet?`<p class="bs-bet">${esc(m.bet)}</p>`:''}${m.game?`<p class="bs-game">${esc(m.game)}</p>`:''}</div></div>
      ${m.live?`<div data-bs-live>${m.live()}</div>`:''}<div class="bs-money"><div><small>Price</small><b>${esc(m.price)}</b></div><div><small>${esc(m.moneyLabel||`${m.stake} bet`)}</small><b class="${m.moneyCls||''}">${esc(m.money)}</b></div></div>${m.slip?`<button type="button" class="bs-btn p wide bs-slip" data-bs-slip>${m.slip.inSlip()?'✓ In your slip':'＋ Add to slip'}</button>`:''}${m.book?`<button type="button" class="bs-btn wide bs-book" data-bs-book>${esc(m.book.label)} <span aria-hidden="true">›</span></button>`:''}${why}${m.statsProp?'<div class="bs-stats" data-bs-stats><div class="sk-chart" role="status" aria-label="Loading the last 10 games"><i class="sk-l" style="height:52%"></i><i class="sk-l" style="height:74%"></i><i class="sk-l" style="height:38%"></i><i class="sk-l" style="height:88%"></i><i class="sk-l" style="height:61%"></i><i class="sk-l" style="height:45%"></i><i class="sk-l" style="height:80%"></i><i class="sk-l" style="height:57%"></i><i class="sk-l" style="height:69%"></i><i class="sk-l" style="height:42%"></i></div></div>':''}${legs}${rows}${chart(m.chart)}${m.note?`<p class="bs-note">${esc(m.note)}</p>`:''}${acts}${m.alert?`<div class="bs-alert"><p><b>${icon('bell')} ${esc(m.alert.title)}</b><span>${esc(m.alert.text)}</span></p><div class="bs-alert-acts"><button type="button" class="bs-btn p" data-bs-alert>Turn on alerts</button>${window.BTGEmailSub?'<button type="button" class="bs-btn" data-bs-email>Email me instead</button>':''}</div><div data-bs-em></div></div>`:''}${(m.links||(m.link?[m.link]:[])).map((l,i)=>`<a class="bs-link" ${l.href?`href="${esc(l.href)}"${l.external?' target="_blank" rel="noopener"':''} data-bs-href="${i}"`:`href="#" data-bs-link="${i}"`}>${esc(l.text)}</a>`).join('')}</div>`;
  }
  function bind(host,m,dialog){
    host.querySelectorAll('[data-bs-gate]').forEach(b=>b.onclick=()=>{dialog?.close?.();window.btgCount?.('gate:signup');window.BTGAuth?.open?.('signup')});
    host.querySelector('[data-bs-history]')?.addEventListener('click',()=>{dialog?.close?.();m.chart.open()});
    (m.actions||[]).forEach(a=>{if(a.image&&!a.file)Promise.resolve(a.image()).then(f=>{if(f)a.file=f}).catch(()=>{})});
    host.querySelectorAll('[data-bs-act]').forEach(b=>b.onclick=async()=>{const a=m.actions[+b.dataset.bsAct];
      if(a.share){try{const file=a.file;if(file&&navigator.canShare?.({files:[file]})){window.btgCount?.('share');await navigator.share({files:[file],text:a.share});return}if(navigator.share)await navigator.share({text:a.share});else{await navigator.clipboard.writeText(a.share);b.textContent='Copied ✓'}}catch{}return}
      a.onClick?.(b,dialog)});
    host.querySelectorAll('[data-bs-leg]').forEach(b=>{const l=m.legs?.[+b.dataset.bsLeg];if(l?.onClick)b.onclick=()=>l.onClick(dialog)});
    host.querySelectorAll('[data-bs-link]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();dialog?.close?.();(m.links||[m.link])[+a.dataset.bsLink]?.onClick?.()}));
    host.querySelectorAll('[data-bs-href]').forEach(a=>a.addEventListener('click',()=>(m.links||[m.link])[+a.dataset.bsHref]?.onClick?.()));
    host.querySelector('[data-bs-alert]')?.addEventListener('click',()=>{window.btgCount?.('sheet:alerts');dialog?.close?.();(document.querySelector('[data-alerts-banner]')||document.querySelector('[data-alerts-toggle]'))?.click()});
    {const em=host.querySelector('[data-bs-em]'),emailBtn=host.querySelector('[data-bs-email]'),field=()=>{if(!em||em.firstChild||!window.BTGEmailSub?.inline)return null;emailBtn?.remove();return window.BTGEmailSub.inline(em,'sheet')};
      const ios=/iPhone|iPad|iPod/.test(navigator.userAgent||'')&&!(window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true);
      // iPhones need the Home Screen for phone alerts, so email leads there.
      if(ios&&field()){const on=host.querySelector('[data-bs-alert]');if(on){on.textContent='Phone alerts instead';on.className='bs-alt'}host.querySelector('.bs-alert-acts')?.before(em)}
      emailBtn?.addEventListener('click',()=>{window.btgCount?.('sheet:email');field()?.querySelector('input')?.focus()})}
    host.querySelector('[data-bs-book]')?.addEventListener('click',e=>{window.btgCount?.('funnel:book');m.book?.onClick?.(e.currentTarget,dialog)});
    host.querySelector('[data-bs-slip]')?.addEventListener('click',e=>{m.slip.toggle();e.currentTarget.textContent=m.slip.inSlip()?'✓ In your slip':'＋ Add to slip'});
  }
  function open(m,dialogSel='#hitDialog',bodySel='#hitDialogBody'){
    const dialog=$(dialogSel),host=$(bodySel);if(!dialog||!host)return;
    // The book (Nov 12, Tim): "Bet at DraftKings" right under Add to slip, so a pick is one tap
    // from the sportsbook or app. The first open-book/app action becomes that button.
    m.book=null;if(m.actions){m.book=m.actions.find(a=>a.icon==='external')||null;m.actions=m.actions.filter(a=>a.icon!=='external')}
    // The big stats button replaces the small "stats & game log" link.
    if(m.statsProp){const keep=l=>!/stats & game log/.test(l?.text||'');if(m.links)m.links=m.links.filter(keep);if(m.link&&!keep(m.link))m.link=null}
    // With Add to slip on the sheet, the other actions are secondary.
    if(m.slip&&m.actions)m.actions=m.actions.map(a=>({...a,primary:false}));
    host.innerHTML=renderSheet(m);bind(host,m,dialog);m.after?.(host);
    if(m.statsProp){const slot=host.querySelector('[data-bs-stats]'),sp=m.statsProp,full=`<button type="button" class="bs-btn wide bs-fullstats" data-bs-fullstats><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>Full stats &amp; game log <span aria-hidden="true">›</span></button>`;
      const wire=()=>slot.querySelector('[data-bs-fullstats]')?.addEventListener('click',()=>{window.btgCount?.('profile:open');dialog.close?.();openPlayerProfile(sp)});
      // Nov 3 redesign: check any line and either side against the same games.
      const canStep=Number.isFinite(Number(sp.line))&&!sp.binary&&!/anytime|scorer|first|last/i.test(sp.market||'');
      let cur={...sp,line:Number(sp.line),side:sp.side==='Under'?'Under':'Over'};
      const stepper=()=>canStep?`<div class="bs-line"><span>Check another line</span><div class="bs-step"><button type="button" data-step="-1" aria-label="Lower line">−</button><b>${htmlEscape(String(cur.line))}</b><button type="button" data-step="1" aria-label="Higher line">＋</button></div><div class="bs-ou"><button type="button" data-ou="Over" aria-pressed="${cur.side==='Over'}">Over</button><button type="button" data-ou="Under" aria-pressed="${cur.side==='Under'}">Under</button></div>${cur.line!==Number(sp.line)||cur.side!==(sp.side==='Under'?'Under':'Over')?'<button type="button" class="bs-reset" data-reset>Back to the bet</button>':''}</div>`:'';
      const draw=()=>window.BTGPlayer?.betBlockFor?.(cur).then(html=>{if(!slot.isConnected)return;slot.innerHTML=stepper()+(html||'')+full;wire();bindStep();headsUp(host,slot,false)}).catch(()=>{slot.innerHTML=stepper()+full;wire();bindStep()});
      const bindStep=()=>{slot.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{const d=Number(b.dataset.step),stepBy=cur.line>=30?5:1;cur={...cur,line:Math.max(.5,+(cur.line+d*stepBy).toFixed(1))};window.btgCount?.('sheet:line');draw()});
        slot.querySelectorAll('[data-ou]').forEach(b=>b.onclick=()=>{cur={...cur,side:b.dataset.ou};draw()});slot.querySelector('[data-reset]')?.addEventListener('click',()=>{cur={...sp,line:Number(sp.line),side:sp.side==='Under'?'Under':'Over'};draw()})};
      if(window.BTGPlayer?.betBlockFor)draw();else{slot.innerHTML=full;wire()}}
    if(!dialog.open){if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','')}
    // Don't land focus on the close button (it shows a ring); keep keyboard users inside the sheet.
    try{if(!dialog.hasAttribute('tabindex'))dialog.setAttribute('tabindex','-1');dialog.focus({preventScroll:true})}catch{}
  }
  window.BTGSheet={render:renderSheet,open};

  // Board props.
  const stakeNow=()=>Math.max(1,Number(preferences.typicalWager)||100);
  const winsOn=odds=>{const d=oddsDecimal(odds);return d?`wins $${Math.round(stakeNow()*(d-1)).toLocaleString('en-US')}`:'—'};
  function propModel(p){
    let v=propVerdict(p);const odds=recommendedOdds(p),edge=Number(p.rawEdge),selection=p.binary?(p.side==='Over'?(p.overLabel||'Yes'):(p.underLabel||'No')):`${p.side} ${p.line}`;
    let chip=v?{send:{cls:'g',icon:'check',text:'Good value'},flip:{cls:'n',icon:'fair',text:'Fair price'},read:{cls:'r',icon:'over',text:'Overpriced'}}[v.key]:{cls:'n',icon:'',text:p.market};
    const inSlip=()=>state.slip.some(x=>x.key===slipSelectionKey(p,p.side)),saved=()=>state.saved.has(savedPropKey(p));
    // Prediction view: the best app price on the board (after-fee chance shown as %).
    const pmHit=window.BTGPriceView?.view?.()==='predictions'?window.BTGPmBoard?.hit?.(p):null,pmD=pmHit?oddsDecimal(pmHit.odds):null;
    const sbNeed=oddsDecimal(odds)?100/oddsDecimal(odds):null,fair=Number.isFinite(edge)&&sbNeed?sbNeed+edge:null;
    // The chip and the why box always agree, in either view.
    const why=pmD?betWhy({need:100/pmD,fair,where:pmHit.exchange,stake:stakeNow()}):betWhy({need:sbNeed,fair,where:p.bestBook||'The best book',stake:stakeNow(),good:(Number(p.pairedBooks)||0)>=3?(p.curve?1.5:.95):Infinity});
    if(why)chip={g:{cls:'g',icon:'check',text:'Good value'},n:{cls:'n',icon:'fair',text:'Fair price'},r:{cls:'r',icon:'over',text:'Overpriced'}}[why.cls];
    const rows=[[pmD?'Best price':'Best price',pmD?`${pmHit.exchange} · ${Math.round(100/pmD)}%`:p.bestBook||'Best available','']];
    if(p.bestLine){const b=p.bestLine;rows.push(['Best line',`${b.side} ${b.line} at ${b.book} (${formatOdds(b.odds)}) · ${b.gain}${b.unit} ${b.side==='Over'?'lower':'higher'}, +${b.edge}% vs fair`,'pos'])}
    return {chip,title:p.player,photo:p.player,sport:p.sport,bet:`${selection} ${String(p.market||'').toLowerCase()}`.trim(),game:[String(p.team||'').replace(' · vs ',' vs ').replace(' · @ ',' @ '),p.time].filter(Boolean).join(' · '),
      price:pmD?`${Math.round(100/pmD)}%`:formatOdds(odds),stake:`$${stakeNow().toLocaleString('en-US')}`,money:pmD?pmPays(stakeNow(),pmD):winsOn(odds),moneyCls:'pos',rows,why,statsProp:p,
      slip:{inSlip,toggle:()=>toggleLeg(p,p.side,pmHit?{exchange:pmHit.exchange,odds:pmHit.odds}:null)},
      chart:{label:'Price history',open:()=>openMovementDetail(p.id)},
      actions:[{icon:'star',aria:'Save',onClick:b=>{saved()?state.saved.delete(savedPropKey(p)):state.saved.add(savedPropKey(p));localStorage.setItem('propedge-saved',JSON.stringify([...state.saved]));window.BTGAuth?.syncSavedProps([...state.saved],props).catch(()=>{});b.classList.toggle('on',saved());render()}},
        {icon:'share',aria:'Share',onClick:b=>shareProp(p,b)}],
      link:{text:`${shortPlayerName(p.player)}’s stats & game log ›`,onClick:()=>{window.btgCount?.('profile:open');openPlayerProfile(p)}},
      after:host=>{host.querySelector('[data-bs-act="0"]')?.classList.toggle('on',saved())}};
  }
  window.BTGSheet.prop=p=>{window.btgCount?.('card:open');open(propModel(p))};

  // Parlays use the same sheet, one row per leg.
  openParlayDetail=function(r){
    if(!r)return;
    const generated=r.sectionIndex===undefined||r.sectionIndex===null,cfg=generated?{tag:'CUSTOM BUILD',name:'Generated Parlay'}:parlaySections[r.sectionIndex],payout=Number.isFinite(r.payout)?r.payout:r.dec*wagerStake();
    const games=new Set(r.legs.map(p=>p.eventID||p.team)).size;
    open({chip:{cls:'n',icon:'layers',text:`${r.legs.length}-leg parlay`},title:cfg.name,bet:'',game:`${games} game${games===1?'':'s'} · ${r.legs.length} legs`,price:formatOddsPretty(r.american),moneyLabel:`${wagerLabel()} pays`,money:formatMoney(payout),moneyCls:'pos',
      legs:r.legs.map(p=>({title:p.player,text:`${p.side} ${p.line} ${String(p.market||'').toLowerCase()}`,odds:formatOdds(recommendedOdds(p)),onClick:()=>openParlayLegPlayer(p,r)})),
      actions:[{label:'Add this parlay to slip',primary:true,onClick:(b,dialog)=>{dialog?.close?.();loadSuggestedParlay(r)}}]},'#parlayDetailDialog','#parlayDetailContent');
  };
})();

// Player stats screen. One renderer replaces the earlier layered versions.
// Field names follow the BALLDONTLIE NFL stats model; stat groups follow the
// player's position so defenders, kickers and punters see their own numbers.
(()=>{
  const esc=htmlEscape,num=v=>BTGStats.number(v),get=(row,k)=>num(row?.[k]);
  const sumOf=(row,keys)=>{const vals=keys.map(k=>get(row,k));return vals.some(v=>v!==null)?vals.reduce((a,v)=>a+(v||0),0):null};
  const pct=(a,b)=>b?Math.round(1000*a/b)/10:null;
  // kind: sum (season total), max (season best), avg (game average), or a
  // ratio built from two season totals.
  const S={
    cmp:{label:'Comp',name:'Completions',k:'passing_completions'},att:{label:'Att',name:'Attempts',k:'passing_attempts'},
    cmpPct:{label:'Comp %',name:'Completion %',ratio:['cmp','att',100],suffix:'%'},
    passYds:{label:'Pass Yds',name:'Passing yards',k:'passing_yards'},ypa:{label:'Y/A',name:'Yards per attempt',ratio:['passYds','att']},
    passTd:{label:'Pass TD',name:'Passing TD',k:'passing_touchdowns'},int:{label:'INT',name:'Interceptions thrown',k:'passing_interceptions'},
    sacked:{label:'Sacked',name:'Times sacked',k:'sacks'},rating:{label:'Rating',name:'Passer rating',k:'qb_rating',kind:'avg'},
    car:{label:'Car',name:'Carries',k:'rushing_attempts'},rushYds:{label:'Rush Yds',name:'Rushing yards',k:'rushing_yards'},
    ypc:{label:'Y/C',name:'Yards per carry',ratio:['rushYds','car']},rushTd:{label:'Rush TD',name:'Rushing TD',k:'rushing_touchdowns'},
    rushLong:{label:'Long',name:'Longest rush',k:'long_rushing',kind:'max'},
    tgt:{label:'Tgt',name:'Targets',k:'receiving_targets'},rec:{label:'Rec',name:'Receptions',k:'receptions'},
    recYds:{label:'Rec Yds',name:'Receiving yards',k:'receiving_yards'},ypr:{label:'Y/R',name:'Yards per catch',ratio:['recYds','rec']},
    recTd:{label:'Rec TD',name:'Receiving TD',k:'receiving_touchdowns'},recLong:{label:'Long',name:'Longest catch',k:'long_reception',kind:'max'},
    catchPct:{label:'Catch %',name:'Catch rate',ratio:['rec','tgt',100],suffix:'%'},
    fum:{label:'Fum',name:'Fumbles',k:'fumbles'},fumLost:{label:'Lost',name:'Fumbles lost',k:'fumbles_lost'},
    tkl:{label:'Tkl',name:'Total tackles',k:'total_tackles'},solo:{label:'Solo',name:'Solo tackles',k:'solo_tackles'},
    ast:{label:'Ast',name:'Assisted tackles',get:row=>{const t=get(row,'total_tackles'),s=get(row,'solo_tackles');return t!==null&&s!==null&&t>=s?t-s:null}},
    tfl:{label:'TFL',name:'Tackles for loss',k:'tackles_for_loss'},sck:{label:'Sacks',name:'Sacks',k:'defensive_sacks'},
    qbHits:{label:'QB Hits',name:'QB hits',k:'qb_hits'},defInt:{label:'INT',name:'Interceptions',k:'defensive_interceptions'},
    pd:{label:'PD',name:'Passes defended',k:'passes_defended'},fumRec:{label:'FR',name:'Fumble recoveries',k:'fumbles_recovered'},
    defTd:{label:'Def TD',name:'Defensive TD',get:row=>sumOf(row,['interception_touchdowns','fumbles_touchdowns'])},
    fgm:{label:'FGM',name:'Field goals made',k:'field_goals_made'},fga:{label:'FGA',name:'Field goal attempts',k:'field_goal_attempts'},
    fgPct:{label:'FG %',name:'Field goal %',ratio:['fgm','fga',100],suffix:'%'},fgLong:{label:'Long',name:'Longest field goal',k:'long_field_goal_made',kind:'max'},
    xp:{label:'XP',name:'Extra points made',k:'extra_points_made'},kPts:{label:'Pts',name:'Kicking points',k:'total_points'},
    punts:{label:'Punts',name:'Punts',k:'punts'},puntYds:{label:'Yds',name:'Punt yards',k:'punt_yards'},
    puntAvg:{label:'Avg',name:'Yards per punt',ratio:['puntYds','punts']},in20:{label:'In 20',name:'Inside the 20',k:'punts_inside_20'},
    tb:{label:'TB',name:'Touchbacks',k:'touchbacks'},puntLong:{label:'Long',name:'Longest punt',k:'long_punt',kind:'max'},
    kr:{label:'KR',name:'Kick returns',k:'kick_returns'},krYds:{label:'KR Yds',name:'Kick return yards',k:'kick_return_yards'},
    pr:{label:'PR',name:'Punt returns',k:'punt_returns'},prYds:{label:'PR Yds',name:'Punt return yards',k:'punt_return_yards'},
    retTd:{label:'Ret TD',name:'Return TD',get:row=>sumOf(row,['kick_return_touchdowns','punt_return_touchdowns'])},
    td:{label:'TD',name:'Total TD',get:row=>sumOf(row,['rushing_touchdowns','receiving_touchdowns','kick_return_touchdowns','punt_return_touchdowns','interception_touchdowns','fumbles_touchdowns'])},
    // NBA (BALLDONTLIE NBA box score). Minutes arrive as "34" or "34:12".
    pts:{label:'PTS',name:'Points',k:'pts'},reb:{label:'REB',name:'Rebounds',k:'reb'},nAst:{label:'AST',name:'Assists',k:'ast'},
    fg3m:{label:'3PM',name:'3-pointers made',k:'fg3m'},fg3a:{label:'3PA',name:'3-point attempts',k:'fg3a'},fg3Pct:{label:'3P %',name:'3-point %',ratio:['fg3m','fg3a',100],suffix:'%'},
    nFgm:{label:'FGM',name:'Field goals made',k:'fgm'},nFga:{label:'FGA',name:'Field goal attempts',k:'fga'},nFgPct:{label:'FG %',name:'Field goal %',ratio:['nFgm','nFga',100],suffix:'%'},
    ftm:{label:'FTM',name:'Free throws made',k:'ftm'},fta:{label:'FTA',name:'Free throw attempts',k:'fta'},ftPct:{label:'FT %',name:'Free throw %',ratio:['ftm','fta',100],suffix:'%'},
    oreb:{label:'OREB',name:'Offensive rebounds',k:'oreb'},dreb:{label:'DREB',name:'Defensive rebounds',k:'dreb'},
    stl:{label:'STL',name:'Steals',k:'stl'},blk:{label:'BLK',name:'Blocks',k:'blk'},tov:{label:'TOV',name:'Turnovers',k:'turnover'},
    min:{label:'MIN',name:'Minutes',kind:'avg',get:row=>{const m=String(row?.min??'').match(/^(\d+)(?::(\d+))?$/);return m?Math.round(10*(+m[1]+(+m[2]||0)/60))/10:null}},
    pra:{label:'PRA',name:'Points + rebounds + assists',get:row=>{const v=['pts','reb','ast'].map(k=>get(row,k));return v.every(x=>x!==null)?v[0]+v[1]+v[2]:null}},
  };
  const statValue=(key,row)=>{const s=S[key];return s.get?s.get(row):get(row,s.k)};
  const GROUPS={
    passing:{title:'Passing',stats:['cmp','att','cmpPct','passYds','ypa','passTd','int','sacked','rating']},
    rushing:{title:'Rushing',stats:['car','rushYds','ypc','rushTd','rushLong']},
    receiving:{title:'Receiving',stats:['tgt','rec','recYds','ypr','recTd','recLong','catchPct']},
    defense:{title:'Defense',stats:['tkl','solo','ast','tfl','sck','qbHits','defInt','pd','fumRec','defTd']},
    kicking:{title:'Kicking',stats:['fgm','fga','fgPct','fgLong','xp','kPts']},
    punting:{title:'Punting',stats:['punts','puntYds','puntAvg','in20','tb','puntLong']},
    returns:{title:'Returns',stats:['kr','krYds','pr','prYds','retTd']},
    ballSecurity:{title:'Ball security',stats:['fum','fumLost']},
    nbaScoring:{title:'Scoring',stats:['pts','nFgm','nFga','nFgPct','fg3m','fg3a','fg3Pct','ftm','fta','ftPct']},
    nbaOther:{title:'Rebounds, assists & more',stats:['reb','oreb','dreb','nAst','stl','blk','tov','min']},
  };
  const ROLES={
    QB:{name:'Quarterback',groups:['passing','rushing','ballSecurity'],tiles:['passYds','passTd','int','cmpPct'],log:['cmpAtt','passYds','passTd','int','rating','rushYds']},
    RB:{name:'Running back',groups:['rushing','receiving','returns','ballSecurity'],tiles:['rushYds','ypc','rec','td'],log:['car','rushYds','rushTd','rec','recYds','recTd']},
    WR:{name:'Wide receiver',groups:['receiving','rushing','returns','ballSecurity'],tiles:['rec','recYds','tgt','recTd'],log:['tgt','rec','recYds','recTd','recLong']},
    TE:{name:'Tight end',groups:['receiving','rushing','ballSecurity'],tiles:['rec','recYds','tgt','recTd'],log:['tgt','rec','recYds','recTd','recLong']},
    DEF:{name:'Defense',groups:['defense','returns'],tiles:['tkl','sck','defInt','pd'],log:['tkl','solo','tfl','sck','qbHits','defInt','pd']},
    K:{name:'Kicker',groups:['kicking'],tiles:['fgPct','fgm','fgLong','kPts'],log:['fgMA','fgLong','xp','kPts']},
    P:{name:'Punter',groups:['punting'],tiles:['puntAvg','punts','in20','puntLong'],log:['punts','puntYds','in20','puntLong']},
    NBA:{name:'',groups:['nbaScoring','nbaOther'],tiles:['pts','reb','nAst','fg3m'],log:['min','pts','reb','nAst','fg3m','pra']},
  };
  // Combined columns used only in the game log.
  const LOGCOL={cmpAtt:{label:'C/Att',cell:row=>{const c=get(row,'passing_completions'),a=get(row,'passing_attempts');return c===null&&a===null?null:`${c??0}/${a??0}`}},fgMA:{label:'FG',cell:row=>{const m=get(row,'field_goals_made'),a=get(row,'field_goal_attempts');return m===null&&a===null?null:`${m??0}/${a??0}`}}};
  function roleOf(player,rows,p){
    if(String(p?.sport||'').toUpperCase()==='NBA'||rows.some(x=>get(x.row,'pts')!==null&&get(x.row,'reb')!==null))return 'NBA';
    const ab=String(player?.position_abbreviation||'').toUpperCase(),full=String(player?.position||'').toUpperCase();
    if(ab==='QB'||/QUARTERBACK/.test(full))return 'QB';
    if(['RB','HB','FB'].includes(ab)||/RUNNING BACK|FULLBACK/.test(full))return 'RB';
    if(ab==='WR'||/WIDE RECEIVER/.test(full))return 'WR';
    if(ab==='TE'||/TIGHT END/.test(full))return 'TE';
    if(['K','PK'].includes(ab)||/KICKER/.test(full)&&!/PUNT/.test(full))return 'K';
    if(ab==='P'||/PUNTER/.test(full))return 'P';
    if(['DE','DT','NT','DL','EDGE','LB','ILB','OLB','MLB','CB','S','FS','SS','DB','SAF'].includes(ab)||/LINEBACKER|CORNER|SAFETY|DEFENSIVE|NOSE TACKLE/.test(full))return 'DEF';
    // Unknown position: use whichever box score the player actually fills.
    const volume={QB:'passing_attempts',RB:'rushing_attempts',WR:'receiving_targets',DEF:'total_tackles',K:'field_goal_attempts',P:'punts'};
    const totals=Object.entries(volume).map(([r,k])=>[r,rows.reduce((a,x)=>a+(get(x.row,k)||0),0)]).sort((a,b)=>b[1]-a[1]);
    return totals[0][1]>0?totals[0][0]:'WR';
  }
  function seasonTotals(rows,key){
    const s=S[key];
    if(s.ratio){const [a,b,m]=s.ratio,ta=seasonTotals(rows,a).total,tb=seasonTotals(rows,b).total;return {total:ta!==null&&tb?Math.round(10*(m||1)*ta/tb)/10:null,ratio:true}}
    const vals=rows.map(x=>statValue(key,x.row)).filter(v=>v!==null);
    if(!vals.length)return {total:null,perGame:null};
    if(s.kind==='max')return {total:Math.max(...vals),perGame:null};
    if(s.kind==='avg'){const a=vals.reduce((x,y)=>x+y,0)/vals.length;return {total:Math.round(a*10)/10,perGame:null,avg:true}}
    const total=vals.reduce((x,y)=>x+y,0);return {total,perGame:Math.round(10*total/rows.length)/10};
  }
  const fmt=(v,suffix='')=>v===null||v===undefined?'—':`${Number.isInteger(v)?v:(+v).toFixed(1)}${suffix}`;
  function teamOf(row,player){return row?.team||player?.team||null}
  function gameInfo(row,player){
    const g=row?.game||{},own=teamOf(row,player),home=g.home_team,away=g.visitor_team;
    const isHome=own&&home&&(own.id!==undefined&&home.id!==undefined?own.id===home.id:matchupTeamsEqual(own,home));
    const opp=isHome?away:home,mine=isHome?num(g.home_team_score):num(g.visitor_team_score),theirs=isHome?num(g.visitor_team_score):num(g.home_team_score);
    const result=mine===null||theirs===null?'':mine>theirs?'W':mine<theirs?'L':'T';
    return {opp:opp?.abbreviation||compactTeamName(opp?.full_name||opp?.name||''),oppName:opp?.full_name||opp?.name||'',at:isHome?'vs':'@',result,score:result?`${mine}–${theirs}`:'',week:num(g.week),post:!!g.postseason,season:num(g.season)};
  }
  // The bet's own number for one game. Touchdown markets fall back to the
  // total-touchdown sum because the feed has no single scorer field.
  function betMetric(p,row){
    const m=propMetric(p,row);if(m.value!==null)return m.value;
    if(/touchdown|scorer/i.test(p.market||''))return statValue('td',row);
    return null;
  }
  const betName=p=>p.binary||/anytime|scorer/i.test(p.market||'')?'Scores a touchdown':`${p.side} ${p.line} ${String(p.market||'').toLowerCase()}`;
  const betLine=p=>p.binary||/anytime|scorer/i.test(p.market||'')?.5:num(p.line);
  const shortDate=d=>d?d.toLocaleDateString([],{month:'short',day:'numeric'}):'';
  function chart(p,games){
    const line0=betLine(p),lv=(()=>{try{return window.BTGLive?.legStatus?.(p)}catch{return null}})(),today=lv&&lv.value!=null?[{v:Number(lv.value),live:true,hit:lv.key==='hit'?true:lv.key==='miss'?false:null,final:lv.final}]:[];
    const line=line0,list=[...games.slice(0,10-today.length).reverse(),...today];if(!list.length||line===null)return '';
    const top=Math.max(line,...list.map(x=>x.v))*1.18||1,h=v=>Math.max(3,Math.round(100*v/top));
    const when=x=>nbaView||x.info.week===null?shortDate(x.date).replace(/^(\w{3}) /,'$1 '):x.info.post?'PO':`Wk ${x.info.week}`;
    return `<div class="pp-chart" role="img" aria-label="Last ${list.length} games against the line of ${line}"><i class="pp-line" style="bottom:calc(34px + ${h(line)}px)"></i>${list.map(x=>x.live?`<div class="pp-bar pp-today ${x.hit===true?'hit':x.hit===false?'miss':''}"><span style="height:${h(x.v)}%"><em>${fmt(x.v)}</em></span><small>${x.final?'Today':'LIVE'}<i>${x.final?'final':'so far'}</i></small></div>`:`<div class="pp-bar ${x.hit===true?'hit':x.hit===false?'miss':'push'}"><span style="height:${h(x.v)}%"><em>${fmt(x.v)}</em></span><small>${esc(x.info.opp)}<i>${esc(when(x))}</i></small></div>`).join('')}</div>`;
  }
  function betBlock(p,rows,player,bare=false){
    const graded=rows.map(x=>({...x,v:betMetric(p,x.row),info:gameInfo(x.row,player)})).filter(x=>x.v!==null).map(x=>({...x,hit:hitAgainstLine({...p,line:betLine(p)},x.v)}));
    if(!graded.length)return bare?'':`<section class="pp-card"><h3 class="pp-h">This bet</h3><p class="pp-bet">${esc(betName(p))}</p><p class="pp-note">The stats feed doesn’t report this market, so there’s no game-by-game history for it.</p></section>`;
    const l10=graded.slice(0,10),l5=graded.slice(0,5),hits=l=>l.filter(x=>x.hit===true).length,avg=l=>fmt(Math.round(10*l.reduce((a,x)=>a+x.v,0)/l.length)/10);
    const cur=graded[0].info.season,season=graded.filter(x=>x.info.season===cur),opp=profileOpponentName(p,player),vs=opp?graded.filter(x=>matchupOpponentMatches(x.row,p,player)):[];
    let odds='';try{odds=formatOdds(recommendedOdds(p))}catch{}
    return `<section class="pp-card${bare?' pp-bare':''}" data-l10="${hits(l10)}/${l10.length}">${bare?`<h3 class="pp-h">Last ${l10.length} games</h3>`:`<div class="pp-bethead"><div><h3 class="pp-h">This bet</h3><p class="pp-bet">${esc(betName(p))}</p></div>${odds?`<b class="pp-odds">${esc(odds)}</b>`:''}</div>`}
      ${chart(p,l10)}<p class="pp-legend"><i></i> Line ${betLine(p)} <span class="hit"></span> Cleared <span class="miss"></span> Missed</p>
      <div class="pp-kpis"><div><span>Last 10</span><strong>${hits(l10)}/${l10.length}</strong></div><div><span>Last 5</span><strong>${hits(l5)}/${l5.length}</strong></div><div><span>L10 avg</span><strong>${avg(l10)}</strong></div><div><span>${cur&&!nbaView?cur:'Season'} avg</span><strong>${avg(season)}</strong></div></div>
      ${vs.length?`<div class="pp-vs"><p>Last ${Math.min(vs.length,5)} vs ${esc(opp)} <b>${hits(vs.slice(0,5))} of ${Math.min(vs.length,5)} cleared</b></p><div>${vs.slice(0,5).map(x=>`<span class="${x.hit===true?'hit':x.hit===false?'miss':''}"><b>${fmt(x.v)}</b>${esc(nbaView?shortDate(x.date):String(x.info.season||''))}</span>`).join('')}</div></div>`:''}
    </section>`;
  }
  function seasonBlock(role,rows,season,seasons){
    const list=rows.filter(x=>gameInfo(x.row).season===season),reg=list.filter(x=>!x.row?.game?.postseason).length,post=list.length-reg;
    const r=ROLES[role],groups=r.groups.filter((g,i)=>i===0||GROUPS[g].stats.some(k=>{const t=seasonTotals(list,k).total;return t!==null&&t!==0}));
    const tile=k=>{const t=seasonTotals(list,k),s=S[k];return `<div><strong>${fmt(t.total,s.suffix)}</strong><span>${esc(s.name)}</span>${t.perGame!==null&&t.perGame!==undefined&&!t.ratio&&!t.avg?`<small>${fmt(t.perGame)} per game</small>`:''}</div>`};
    const table=g=>`<table class="pp-table"><caption>${GROUPS[g].title}</caption><thead><tr><th scope="col">Stat</th><th scope="col">Total</th><th scope="col">Per game</th></tr></thead><tbody>${GROUPS[g].stats.map(k=>{const t=seasonTotals(list,k),s=S[k];if(t.total===null)return '';return `<tr><th scope="row">${esc(s.name)}</th><td>${fmt(t.total,s.suffix)}</td><td>${t.perGame===null||t.perGame===undefined?'—':fmt(t.perGame)}</td></tr>`}).join('')}</tbody></table>`;
    return `<section class="pp-card"><div class="pp-seasonhead"><h3 class="pp-h">Season stats</h3><div class="pp-seg" role="group" aria-label="Season">${seasons.map(y=>`<button type="button" data-pp-season="${y}" aria-pressed="${y===season}">${seasonText(y)}</button>`).join('')}</div></div>
      <p class="pp-note">${list.length} game${list.length===1?'':'s'}${post?` (${reg} regular season, ${post} playoff)`:''}</p>
      ${list.length?`<div class="pp-tiles">${r.tiles.map(tile).join('')}</div>${groups.map(table).join('')}`:'<p class="pp-note">No games this season yet.</p>'}</section>`;
  }
  function logBlock(p,role,rows,player,showAll){
    const cols=ROLES[role].log.map(k=>LOGCOL[k]||{label:S[k].label,cell:row=>{const v=statValue(k,row);return v===null?null:fmt(v)}});
    const seasons=[...new Set(rows.map(x=>gameInfo(x.row,player).season))],shown=showAll?seasons:seasons.slice(0,2);
    const line=betLine(p),betHead=p.binary||/anytime|scorer/i.test(p.market||'')?'Any TD':`${p.side==='Under'?'U':'O'} ${line}`;
    const body=shown.map(season=>`<tr class="pp-season"><th colspan="${cols.length+3}" scope="colgroup">${seasonText(season)} season</th></tr>`+rows.filter(x=>gameInfo(x.row,player).season===season).map(x=>{const i=gameInfo(x.row,player),v=betMetric(p,x.row),hit=v===null?null:hitAgainstLine({...p,line},v);
      return `<tr><th scope="row">${i.week===null&&!i.post?`<b>${esc(shortDate(x.date))}</b>`:`<b>${i.post?'Playoffs':`Wk ${i.week??'—'}`}</b><small>${esc(shortDate(x.date))}</small>`}</th><td class="pp-opp">${i.at} ${esc(i.opp)}<small class="${i.result==='W'?'w':i.result==='L'?'l':''}">${i.result} ${i.score}</small></td><td class="pp-betcol ${hit===true?'hit':hit===false?'miss':''}">${v===null?'—':fmt(v)}</td>${cols.map(c=>`<td>${c.cell(x.row)??'—'}</td>`).join('')}</tr>`}).join('')).join('');
    return `<section class="pp-card pp-logcard"><div class="pp-scroll" tabindex="0" role="region" aria-label="Game log, scrolls sideways"><table class="pp-log"><thead><tr><th scope="col">Game</th><th scope="col">Opp</th><th scope="col" class="pp-betcol">${esc(betHead)}</th>${cols.map(c=>`<th scope="col">${esc(c.label)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>
      <p class="pp-note">Green and red show whether each game cleared this bet’s line. Regular season and playoffs; preseason excluded.</p>${seasons.length>shown.length?`<button type="button" class="pp-more" data-pp-more>Show ${seasons.slice(2).join(' and ')}</button>`:''}</section>`;
  }
  // Prediction view: each price is the app's (the one the board shows), and it
  // goes into the slip on that app; with no app price, the sportsbook price.
  const ppHit=(q,side)=>window.BTGPmBoard?.active?.()?window.BTGPmBoard.hit?.({...q,side})||null:null;
  function propsBlock(p){
    const list=props.filter(q=>q.player===p.player).sort((a,b)=>a.market.localeCompare(b.market)||a.line-b.line);
    if(!list.length)return '<section class="pp-card"><p class="pp-note">No other props are posted for this player right now.</p></section>';
    return `<section class="pp-card"><h3 class="pp-h">Posted props</h3><p class="pp-note">Tap a price to add it to your slip.</p><div class="pp-props">${list.map(q=>`<div class="pp-prop" data-pp-prop="${q.id}"><div><strong>${esc(q.market)}</strong><small>Line ${q.line??'—'}</small></div><div class="pp-oddbtns">${['Over','Under'].map(side=>{const price=side==='Over'?q.over:q.under,hit=ppHit(q,side),d=hit?(Number(hit.odds)>0?1+hit.odds/100:1+100/-hit.odds):0;return price==null&&!hit?'':`<button type="button" data-side="${side}" aria-label="Add ${side} ${esc(String(q.line))} ${esc(q.market)}${hit?` on ${esc(hit.exchange)}`:''}">${side==='Over'?'O':'U'} <b>${hit?`${Math.round(100/d)}%`:formatOdds(price)}</b>${hit?`<small>${esc(hit.exchange)}</small>`:''}</button>`}).join('')}</div></div>`).join('')}</div></section>`;
  }
  function header(p,player,role){
    const name=esc(p.player),initials=esc(String(p.player).split(' ').map(s=>s[0]).join('').slice(0,2)),team=player?.team?.full_name||'';
    const bio=[player?.height,player?.weight,player?.age?`Age ${Math.floor(player.age)}`:'',player?.experience,player?.college].filter(Boolean).map(esc).join(' · ');
    const pos=player?.position_abbreviation||ROLES[role]?.name||'';
    let when='';try{when=p.startsAt?formatCompactKickoff(p.startsAt):p.time||''}catch{when=p.time||''}
    return `<header class="pp-head"><div class="pp-photo"><img src="/api/player-photo?name=${encodeURIComponent(p.player)}${p.sport==="NBA"?"&sport=NBA":""}" alt="" onerror="this.remove()"><span>${initials}</span></div><div><h2 id="ppName">${name}</h2><p class="pp-sub">${[pos,player?.jersey_number?`#${esc(player.jersey_number)}`:'',esc(team)].filter(Boolean).join(' · ')}</p>${bio?`<p class="pp-bio">${bio}</p>`:''}</div></header>
      ${p.team?`<p class="pp-next"><span>${Date.parse(p.startsAt)<Date.now()?'Game':'Next game'}</span> ${esc(compactGameName(String(p.team).replace(' · ',' ')))}${when?` · ${esc(when)}`:''}</p>`:''}<div data-pp-live>${ppLive(p)}</div>`;
  }
  // During the game: today's line for this player, refreshed with the live board.
  let ppLiveProp=null;
  function ppLive(p){
    ppLiveProp=p;let s=null;try{s=window.BTGLive?.legStatus?.(p)}catch{}if(!s)return '';
    try{const card=window.BTGLive.card?.(p);if(card)return card}catch{}
    const score=window.BTGLive.score?.(window.BTGLive.gameOf?.(p))||'',today=window.BTGLive.statLine?.(p)||'',state=s.key==='hit'?'hit':s.key==='miss'?'miss':'live';
    const need=s.value==null?(s.loaded?'No stats yet':'Loading…'):s.key==='hit'?'✓ Hit':s.key==='miss'?'✗ Missed':s.final?'Final':String(s.detail||'').replace(/^(\d+) to go$/,'$1 more to cash');
    const top=[s.final?'<b>Final</b>':'<i class="on-dot"></i><b>Live now</b>',s.final?'':esc(String(s.clock).replace(' · ',' ')),esc(score)].filter(Boolean).join(' · ');
    return `<div class="pp-live ${state}"><p class="pp-live-top">${top}</p><p class="pp-live-today">${esc(today||'No stats reported yet')}</p><p class="pp-live-bet">${esc(betName(p))}: <b>${s.value==null?'–':esc(String(s.value))}</b> of ${esc(String(betLine(p)))} · <span>${esc(need)}</span></p></div>`;
  }
  (window.btgLiveHooks||=[]).push(()=>{const el=document.querySelector('#playerDialog[open] [data-pp-live]');if(el&&ppLiveProp)el.innerHTML=ppLive(ppLiveProp)});
  // NBA seasons span two years (2025-26); NFL seasons are one.
  let nbaView=false,seasonText=y=>String(y);
  function render(p,payload){
    const host=$('#playerProfile');if(!host)return;
    const player=payload.player||{},rows=(payload.stats||[]).map(row=>({row,date:statDate(row)})).sort((a,b)=>(b.date?.getTime()||0)-(a.date?.getTime()||0));
    const role=roleOf(player,rows,p);nbaView=role==='NBA';seasonText=nbaView?y=>`${y}-${String((Number(y)+1)%100).padStart(2,'0')}`:y=>String(y);const seasons=[...new Set(rows.map(x=>gameInfo(x.row,player).season).filter(v=>v!==null))].sort((a,b)=>b-a);
    const view={tab:'overview',season:seasons[0],all:false},count=props.filter(q=>q.player===p.player).length;
    const draw=()=>{
      const panel=view.tab==='log'?logBlock(p,role,rows,player,view.all):view.tab==='props'?propsBlock(p):(rows.length?betBlock(p,rows,player)+seasonBlock(role,rows,view.season,seasons):`<section class="pp-card"><p class="pp-note">No completed NFL games are available for this player yet.</p></section>`);
      host.innerHTML=`<div class="pp" aria-labelledby="ppName">${header(p,player,role)}<div class="pp-tabs" role="tablist">${[['overview','Overview'],['log','Game log'],['props',`Props${count?` <b>${count}</b>`:''}`]].map(([k,l])=>`<button type="button" role="tab" data-pp-tab="${k}" aria-selected="${view.tab===k}">${l}</button>`).join('')}</div>${panel}<p class="pp-source">Box scores from BALLDONTLIE.</p></div>`;
      host.querySelectorAll('[data-pp-tab]').forEach(b=>b.onclick=()=>{view.tab=b.dataset.ppTab;draw()});
      host.querySelectorAll('[data-pp-season]').forEach(b=>b.onclick=()=>{view.season=+b.dataset.ppSeason;draw()});
      host.querySelector('[data-pp-more]')?.addEventListener('click',()=>{view.all=true;draw()});
      const sync=()=>host.querySelectorAll('[data-pp-prop]').forEach(rowEl=>{const q=props.find(x=>x.id===+rowEl.dataset.ppProp);rowEl.querySelectorAll('button').forEach(b=>b.classList.toggle('on',!!q&&state.slip.some(leg=>savedPropKey(leg.p)===savedPropKey(q)&&leg.side===b.dataset.side)))});
      host.querySelectorAll('[data-pp-prop] button').forEach(b=>b.onclick=()=>{const q=props.find(x=>x.id===+b.closest('[data-pp-prop]').dataset.ppProp);if(q){toggleLeg(q,b.dataset.side,ppHit(q,b.dataset.side));sync()}});sync();
    };
    draw();
  }
  renderPlayerProfile=render;
  // The bet screen shows the same last-10 block (chart, hit rates, averages, vs opponent).
  async function betBlockFor(p){
    const payload=await playerStatsFor(p),player=payload?.player||{},rows=(payload?.stats||[]).map(row=>({row,date:statDate(row)})).sort((a,b)=>(b.date?.getTime()||0)-(a.date?.getTime()||0));
    if(!rows.length)return '';nbaView=p.sport==='NBA'||roleOf(player,rows,p)==='NBA';return betBlock(p,rows,player,true);
  }
  window.BTGPlayer={roleOf,seasonTotals,gameInfo,betMetric,render,betBlockFor};
})();

// Player search lives behind the header search button. The panel opens under
// the header with results directly below the input; picking a player filters
// the board and shows a chip that clears the filter.
(()=>{
  const panel=$('#searchPanel'),btn=$('#searchBtn'),input=$('#playerSearch');if(!panel||!btn||!input)return;
  const chevron='<svg class="ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  const matchup=name=>{const q=props.find(x=>x.player===name);try{return q?compactGameName(String(q.team||'').replace(' · ',' ')):''}catch{return ''}};
  const openSearch=()=>{panel.hidden=false;btn.setAttribute('aria-expanded','true');document.body.classList.add('search-open');input.focus();showPlayerChoices()};
  const closeSearch=()=>{if(panel.hidden)return;panel.hidden=true;btn.setAttribute('aria-expanded','false');document.body.classList.remove('search-open');closePlayerResults()};
  window.BTGSearch={open:openSearch,close:closeSearch};
  btn.addEventListener('click',()=>panel.hidden?openSearch():closeSearch());
  $('#searchCancel')?.addEventListener('click',closeSearch);
  input.addEventListener('keydown',event=>{if(event.key==='Escape')closeSearch()});
  panel.addEventListener('keydown',event=>{if(event.key==='Escape')closeSearch()});
  document.addEventListener('pointerdown',event=>{if(!panel.hidden&&!panel.contains(event.target)&&!btn.contains(event.target))closeSearch()});
  showPlayerChoices=function(){
    const results=$('#playerSearchResults'),query=input.value.trim(),choices=playerChoices(query);
    $('#clearPlayerSearch').hidden=!query;
    if(!choices.length&&!query){results.innerHTML='<div class="player-search-empty">Player props appear here once sportsbooks post lines.</div>'}
    else results.innerHTML=(query?'':'<p class="search-hint">Most props posted</p>')+(choices.length?choices.map(([name,count])=>`<button type="button" role="option" data-player-choice="${htmlEscape(name)}" aria-selected="false"><i>${htmlEscape(name.split(' ').map(part=>part[0]).slice(0,2).join(''))}</i><span><strong>${htmlEscape(name)}</strong><small>${[matchup(name),`${count} prop${count===1?'':'s'}`].filter(Boolean).map(htmlEscape).join(' · ')}</small></span>${chevron}</button>`).join(''):`<div class="player-search-empty">No player with posted props matches “${htmlEscape(query)}”.</div>`);
    results.hidden=false;results.querySelectorAll('[data-player-choice]').forEach(button=>button.onclick=()=>choosePlayer(button.dataset.playerChoice));input.setAttribute('aria-expanded','true');
  };
  const chooseBase=choosePlayer;choosePlayer=name=>{closeSearch();chooseBase(name)};
  $('#clearPlayerSearch').onclick=()=>{input.value='';$('#clearPlayerSearch').hidden=true;if(selectedPlayer){selectedPlayer='';render()}showPlayerChoices();input.focus()};
  const chip=$('#playerFilterClear');
  const syncChip=()=>{if(!chip)return;chip.hidden=!selectedPlayer;chip.innerHTML=selectedPlayer?`Showing ${htmlEscape(selectedPlayer)} <span aria-hidden="true">×</span>`:'';chip.setAttribute('aria-label',selectedPlayer?`Clear the ${selectedPlayer} filter`:'')};
  chip?.addEventListener('click',()=>{selectedPlayer='';input.value='';render()});
  const renderBase=render;render=function(...args){const out=renderBase.apply(this,args);syncChip();return out};
  const bookmarkBase=openBookmarkBoard;openBookmarkBoard=saved=>{bookmarkBase(saved);if(!saved)openSearch()};
})();
(()=>{const set=()=>{const h=document.querySelector('.topbar');if(h)document.documentElement.style.setProperty('--search-top',Math.round(h.getBoundingClientRect().bottom)+'px')};set();addEventListener('resize',set);$('#searchBtn')?.addEventListener('click',set,true)})();
// A recorded pick or parlay leg in the shape the player stats screen reads.
// A record's sport: its own field, else an NBA id (nba|… official, pm|NBA--…
// prediction pick, or an NBA--… game).
function recSport(r,fallback='NFL'){return r?.sport||(/^nba\||NBA--/.test(`${r?.id||''} ${r?.event_id||''}`)?'NBA':fallback)}
function statsProp(l){
  const binary=/touchdown|scorer/i.test(l.market||'')&&Number(l.line)===0.5,odds=Number(l.odds);
  // The sport from the leg, its game id (NBA--…) or the league being viewed: an
  // NBA pick read as NFL finds no assists in the box score and shows 0.
  const sport=l.sport||(/^NBA--/.test(String(l.gameId||l.eventId||''))?'NBA':/^NFL--/.test(String(l.gameId||l.eventId||''))?'NFL':typeof LEAGUE==='string'&&LEAGUE?LEAGUE:'NFL');
  return {id:`stats-${l.player}`,sport,player:l.player,team:l.team||'',market:l.market||'',line:binary?.5:Number(l.line),side:l.side||'Over',binary,over:Number.isFinite(odds)?odds:null,under:Number.isFinite(odds)?odds:null,startsAt:l.gameTime||null,eventID:l.gameId};
}
// The Results page links here (?stats=…) to open a player's stats screen.
(()=>{const q=new URLSearchParams(location.search),player=q.get('stats');if(!player)return;
  const leg={player,market:q.get('market')||'',line:q.get('line'),side:q.get('side')||'Over',team:q.get('team')||'',gameTime:q.get('t')||null,odds:q.get('odds')};
  history.replaceState(null,'',location.pathname+location.hash);
  setTimeout(()=>openPlayerProfile(statsProp(leg)),0)})();
// Popular falls back to the best-priced props on the board when nothing
// clears its stricter bar, instead of saying there are no props.
(()=>{const base=visibleProps;
  visibleProps=function(){
    const list=base();
    if(list.length||selectedPlayer||state.view!=='board'||state.boardMarket!=='All')return list;
    // One card per player here too (the best-rated of their props).
    const seen=new Set(),fallback=props.filter(p=>p.sport===LEAGUE&&!p.teamMarket&&!p.oneSided&&!/^No (Scorer|Touchdown)/i.test(p.player)&&!/[\s/]D\/ST$/i.test(p.player)&&(state.boardGame==='All'||gameName(p)===state.boardGame)).sort((a,b)=>(b.edge||0)-(a.edge||0)||(b.bookCount||0)-(a.bookCount||0)).filter(p=>{if(seen.has(p.player))return false;seen.add(p.player);return true}).slice(0,12);
    visiblePropTotal=fallback.length;return fallback;
  };
})();

// The NFL|NBA switch and, in NBA
// mode, NBA wording for text that is still written for the NFL.
(()=>{
  if(!NBA_BETA||typeof document.getElementById!=='function'||typeof document.querySelector!=='function')return;
  const mount=()=>{
    const main=document.querySelector('main');if(!main||document.getElementById('leagueSwitch'))return;
    const el=document.createElement('div');el.id='leagueSwitch';el.className='league-switch';el.setAttribute('role','group');el.setAttribute('aria-label','League');
    el.innerHTML=['NFL','NBA'].map(l=>`<button type="button" data-league="${l}" aria-pressed="${l===LEAGUE}">${l}</button>`).join('');
    el.addEventListener('click',e=>{const b=e.target.closest('[data-league]');if(b&&b.dataset.league!==LEAGUE)switchLeague(b.dataset.league)});
    // One control bar on every screen: NFL|NBA beside Sportsbook|Prediction apps.
    const bar=document.getElementById('jumpBar');if(bar)bar.prepend(el);else main.prepend(el);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
  if(LEAGUE!=='NBA')return;
  // NBA mode: nightly official picks with their own record. The prediction
  // view shows NBA's status on the apps until NBA prediction picks run.
  document.documentElement.dataset.league='NBA';
  // The NBA record has its own Results tab.
  const relink=()=>document.querySelectorAll('#heroBanner a[href="/trust#overview"], #heroBanner a[href="/trust"]').forEach(a=>a.setAttribute('href','/trust#nba'));
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',relink);else relink();
  const words=[[/\bTop props this week\b/g,'Top props today'],[/\b(T|t)his week’s (picks|parlays)\b/g,(m,t,w)=>`${t==='T'?'T':'t'}onight’s ${w}`],[/\bNFL\b(?!\s*(?:&|and|\+|·|\/)\s*NBA)(?<!NBA\s*(?:&|and|\+|·|\/)\s*NFL)/g,'NBA'],[/\bkickoff\b/g,'tip-off'],[/\bKickoff\b/g,'Tip-off']];
  const fix=node=>{
    // Both league names stay as written in the league controls, however the node arrives.
    if((node.nodeType===3?node.parentElement:node)?.closest?.('#leagueSwitch,#liveLeagueTabs,#liveOtherJump'))return;
    if(node.nodeType===3){let t=node.nodeValue,n=t;for(const [a,b] of words)n=n.replace(a,b);if(n!==t)node.nodeValue=n;return}
    if(node.nodeType!==1||/^(SCRIPT|STYLE|TEXTAREA)$/.test(node.nodeName)||node.id==='leagueSwitch'||node.id==='liveLeagueTabs'||node.id==='liveOtherJump'||node.id==='welcomeDialog'||node.id==='alertKinds'||node.classList?.contains('sx-foot'))return;
    for(const attr of ['aria-label','placeholder','title'])if(node.hasAttribute?.(attr)){let v=node.getAttribute(attr),n=v;for(const [a,b] of words)n=n.replace(a,b);if(n!==v)node.setAttribute(attr,n)}
    node.childNodes.forEach(fix);
  };
  const start=()=>{fix(document.body);document.title=document.title.replace(/\bNFL\b(?!\s*(?:&|and)\s*NBA)/g,'NBA');new MutationObserver(list=>list.forEach(m=>{if(m.type==='characterData')fix(m.target);else m.addedNodes.forEach(fix)})).observe(document.body,{childList:true,subtree:true,characterData:true})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

/* Team colors: once a card's player stats load, paint the avatar and accent in the player's team colors. */
(()=>{
  const NFL={ARI:['#97233F','#FFB612'],ATL:['#A71930','#101820'],BAL:['#241773','#9E7C0C'],BUF:['#00338D','#C60C30'],CAR:['#0085CA','#101820'],CHI:['#0B162A','#C83803'],CIN:['#FB4F14','#101820'],CLE:['#311D00','#FF3C00'],DAL:['#003594','#869397'],DEN:['#FB4F14','#002244'],DET:['#0076B6','#B0B7BC'],GB:['#203731','#FFB612'],HOU:['#03202F','#A71930'],IND:['#002C5F','#A2AAAD'],JAX:['#006778','#D7A22A'],KC:['#E31837','#FFB81C'],LV:['#101820','#A5ACAF'],LAC:['#0080C6','#FFC20E'],LAR:['#003594','#FFA300'],MIA:['#008E97','#FC4C02'],MIN:['#4F2683','#FFC62F'],NE:['#002244','#C60C30'],NO:['#101820','#D3BC8D'],NYG:['#0B2265','#A71930'],NYJ:['#125740','#101820'],PHI:['#004C54','#A5ACAF'],PIT:['#101820','#FFB612'],SF:['#AA0000','#B3995D'],SEA:['#002244','#69BE28'],TB:['#D50A0A','#34302B'],TEN:['#0C2340','#4B92DB'],WAS:['#5A1414','#FFB612']};
  Object.assign(NFL,{JAC:NFL.JAX,LA:NFL.LAR,WSH:NFL.WAS});
  const NBA={ATL:['#E03A3E','#26282A'],BOS:['#007A33','#BA9653'],BKN:['#101010','#777D84'],CHA:['#1D1160','#00788C'],CHI:['#CE1141','#101010'],CLE:['#860038','#FDBB30'],DAL:['#00538C','#002B5E'],DEN:['#0E2240','#FEC524'],DET:['#C8102E','#1D42BA'],GSW:['#1D428A','#FFC72C'],HOU:['#CE1141','#101010'],IND:['#002D62','#FDBB30'],LAC:['#C8102E','#1D428A'],LAL:['#552583','#FDB927'],MEM:['#5D76A9','#12173F'],MIA:['#98002E','#101010'],MIL:['#00471B','#EEE1C6'],MIN:['#0C2340','#236192'],NOP:['#0C2340','#C8102E'],NYK:['#006BB6','#F58426'],OKC:['#007AC1','#EF3B24'],ORL:['#0077C0','#101010'],PHI:['#006BB6','#ED174C'],PHX:['#1D1160','#E56020'],POR:['#E03A3E','#101010'],SAC:['#5A2D81','#63727A'],SAS:['#101010','#C4CED4'],TOR:['#CE1141','#101010'],UTA:['#002B5C','#F9A01B'],WAS:['#002B5C','#E31837']};
  const light=hex=>{const n=parseInt(hex.slice(1),16);return .2126*(n>>16)+.7152*(n>>8&255)+.0722*(n&255)};
  const colors=(team,sport)=>{const key=String(team?.abbreviation||'').toUpperCase();return (sport==='NBA'?NBA:NFL)[key]||null};
  window.BTGTeamColors=colors;
  const paint=(el,team,sport)=>{const pair=colors(team,sport);if(!el||!pair)return;const [a,b]=pair;el.style.setProperty('--team',a);el.style.setProperty('--team2',b);el.style.setProperty('--team-accent',light(a)>=light(b)?a:b);el.dataset.team=String(team.abbreviation).toUpperCase()};
  window.BTGPaintTeam=(el,team,sport)=>paint(el,team,sport);
  // Pick rows (official, prediction and lean rows): the player's team from
  // /api/player-teams (cached a week per player), so each row carries its
  // team's colors and a team tag, the way sportsbooks show teams.
  const known=(()=>{try{return JSON.parse(sessionStorage.getItem('btg-teams')||'{}')}catch{return {}}})(),asked=new Set();
  const rowSport=el=>String(el.dataset.pickId||'').startsWith('nba|')||(typeof LEAGUE!=='undefined'&&LEAGUE==='NBA'&&!String(el.dataset.pickId||'').startsWith('official|'))?'NBA':'NFL';
  const rowName=el=>el.dataset.onPlayer||el.dataset.injPlayer||'';
  const tagRow=(el,abbr,sport)=>{paint(el,{abbreviation:abbr},sport);const small=el.querySelector('.on-who small');if(!small||small.querySelector('.on-tm'))return;const pair=colors({abbreviation:abbr},sport);if(!pair)return;
    const re=new RegExp(`\\b${abbr}\\b`);if(re.test(small.textContent)&&small.childNodes.length===1&&small.firstChild.nodeType===3){const t=small.textContent,i=t.search(re);small.textContent='';small.append(t.slice(0,i));const em=document.createElement('em');em.className='on-tm';em.textContent=abbr;const bg=pair[0];em.style.background=bg;if(light(bg)<60)em.style.boxShadow='inset 0 0 0 1px rgba(255,255,255,.4)';if(light(bg)>165)em.style.color='#101820';small.append(em,t.slice(i+abbr.length))}};
  let queued=false;
  const scan=()=>{queued=false;const rows=[...document.querySelectorAll('.on-row:not([data-team])')].filter(el=>rowName(el)&&!el.querySelector('.on-parlay'));const need={NFL:[],NBA:[]};
    rows.forEach(el=>{const sport=rowSport(el),name=rowName(el),k=`${sport}:${name}`;if(known[k]){tagRow(el,known[k],sport);return}if(known[k]===''||asked.has(k))return;asked.add(k);need[sport].push(`${name}~${el.dataset.onTeam||''}`)});
    Object.entries(need).forEach(([sport,list])=>{for(let i=0;i<list.length;i+=12){const part=list.slice(i,i+12);fetch(`/api/player-teams?sport=${sport}&p=${encodeURIComponent(part.join('|'))}`).then(r=>r.ok?r.json():null).then(d=>{part.forEach(x=>{const n=x.split('~')[0];known[`${sport}:${n}`]=d?.teams?.[n]||''});try{sessionStorage.setItem('btg-teams',JSON.stringify(known))}catch{}schedule()}).catch(()=>{})}})};
  const schedule=()=>{if(queued)return;queued=true;(window.requestAnimationFrame||setTimeout)(scan)};
  if(typeof MutationObserver==='function'&&document.body){new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});schedule()}
  const fromStats=async(host,p)=>{try{if(p.teamMarket)return;const payload=await playerStatsFor(p);paint(host.closest('.prop-card'),payload?.player?.team,p.sport)}catch{}};
  let seen=null;
  const baseBind=bindCards;
  bindCards=function(){baseBind();seen?.disconnect();const cards=$$('.prop-card[data-id]:not([data-team])'),go=el=>{const p=props.find(item=>item.id===+el.dataset.id);if(p)fromStats(el,p)};
    if(typeof IntersectionObserver!=='function'){cards.slice(0,12).forEach(go);return}
    seen=new IntersectionObserver(items=>items.forEach(item=>{if(!item.isIntersecting)return;seen.unobserve(item.target);go(item.target)}),{rootMargin:'200px 0px'});cards.forEach(el=>seen.observe(el))};
  // One plain line on each board card saying why it got its rating.
  const bookFrom=p=>(String(p.note||'').match(/^(?:Best (?:price |total )?at )?(.+?) (?:price )?vs\b/)||[])[1]||'';
  const whyText=p=>{const v=typeof propVerdict==='function'?propVerdict(p):null,edge=Number(p.rawEdge),n=Number(p.pairedBooks)||0;if(!v||!Number.isFinite(edge))return '';const book=bookFrom(p)||(p.bestBook&&!/demo/i.test(p.bestBook)?p.bestBook:'');
    if(v.key==='send')return `${book?`${book} pays`:'Pays'} ${edge.toFixed(1)}% more than fair${n?` (${n} books)`:''}`;
    if(v.key==='read')return `${Math.abs(edge).toFixed(1)}% worse than the fair price`;
    return n?`In line with the fair price across ${n} books`:''};
  const baseCard=card;
  card=function(p,rank=-1,featured=false){const html=baseCard(p,rank,featured);if(!html.includes('<p class="card-money">'))return html;const why=whyText(p);return why?html.replace('<p class="card-money">',()=>`<p class="card-why card-why-${propVerdict(p).key}">${htmlEscape(why)}</p><p class="card-money">`):html};
  const baseProfile=renderPlayerProfile;
  renderPlayerProfile=function(p,payload){const out=baseProfile(p,payload);try{paint(document.querySelector('#playerProfile .pp-head'),payload?.player?.team,p.sport)}catch{}return out};
})();

/* Engine status: shows the pick engine is scanning, from the latest pick run. */
(()=>{
  const host=typeof document.getElementById==='function'?document.getElementById('engineStatus'):null;if(!host||typeof fetch!=='function')return;
  const ago=ms=>{const m=Math.round(ms/60000);return m<1?'just now':m<60?`${m} min ago`:`${Math.round(m/60)} hr ago`};
  const draw=body=>{const last=body?.last,age=last?Date.now()-Date.parse(last.at):Infinity;
    if(!last||!(age<45*60000)||!last.props){host.hidden=true;return}
    host.innerHTML=`<span class="on-engine-dot" aria-hidden="true"></span><span><b>Engine live</b> · checked ${Number(last.props).toLocaleString('en-US')} props ${ago(age)}${body.day?.runs>1?` · ${body.day.runs} scans today`:''}</span>`;host.hidden=false};
  let data=null;
  const load=()=>fetch('/api/engine').then(r=>r.ok?r.json():null).then(body=>{data=body?.success?body:null;draw(data)}).catch(()=>{});
  load();setInterval(load,120000);setInterval(()=>data&&draw(data),30000);
})();

/* Alerts banner and add-to-home prompt: the two ways people come back. */
(()=>{
  if(typeof document.getElementById!=='function')return;
  const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
  const days=n=>n*86400000,recent=(k,n)=>{const t=Number(store.get(k));return Number.isFinite(t)&&Date.now()-t<days(n)};
  const hero=document.getElementById('alertsHero');
  const emailed=store.get('btg-email-sub')==='1';if(emailed)document.documentElement.classList.add('email-on');
  // iPhones only allow web notifications from the Home Screen, and some
  // browsers have none: there the banner leads with email.
  const iphoneWeb=/iPhone|iPad|iPod/.test(navigator.userAgent||'')&&!(window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true),noPush=!('Notification' in window)||!('serviceWorker' in navigator);
  if(hero)setTimeout(()=>{if(!window.BTGEmailSub?.inline)return;
    const btn=hero.querySelector('.ah-btn'),copy=hero.querySelector('.ah-copy');
    if(iphoneWeb||noPush){hero.classList.add('ah-email-first');const strong=copy?.querySelector('strong');if(strong)strong.textContent='Get our picks by email';const small=copy?.querySelector('small');if(small)small.textContent='The moment one locks, with the price and the sportsbook. Free, one-tap unsubscribe.';
      window.BTGEmailSub.inline(hero,'banner');if(btn){btn.textContent='Phone alerts instead';btn.classList.add('ah-alt')}}
    else{const alt=document.createElement('button');alt.type='button';alt.className='ah-alt-email';alt.textContent='Or get them by email';alt.onclick=()=>{alt.remove();window.BTGEmailSub.inline(hero,'banner')?.querySelector('input')?.focus()};hero.appendChild(alt)}
  },0);
  // Shown on a first visit too: the welcome sheet now waits, and this one doesn't cover the picks.
  // Nov 3 (Tim): one ask per visit, the email box; this banner opens only when asked for (/?alerts=1).
  if(hero){document.getElementById('alertsHeroClose')?.addEventListener('click',()=>{hero.hidden=true;store.set('btg-alerts-hero-hidden',String(Date.now()));window.btgCount?.('alerts:banner-hide')})}
  // Add to Home Screen: iPhone needs it for phone alerts; Android can install directly.
  const standalone=window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true;
  if(standalone)return;
  const visits=Number(store.get('btg-visits')||0)+1;store.set('btg-visits',String(visits));
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent||'')&&!/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent||'');
  const toast=(html,onAction)=>{if(recent('btg-a2hs-hidden',30)||document.getElementById('a2hs'))return;const el=document.createElement('div');el.id='a2hs';el.className='a2hs';el.setAttribute('role','dialog');el.setAttribute('aria-label','Add Bet This Guy to your Home Screen');el.innerHTML=`<img src="/apple-touch-icon.png" alt="" width="40" height="40"><div class="a2hs-copy">${html}</div>${onAction?'<button type="button" class="a2hs-go">Install</button>':''}<button type="button" class="a2hs-close" aria-label="Not now">×</button>`;
    el.querySelector('.a2hs-close').onclick=()=>{el.remove();store.set('btg-a2hs-hidden',String(Date.now()))};
    if(onAction)el.querySelector('.a2hs-go').onclick=()=>{el.remove();onAction()};
    document.body.appendChild(el);window.btgCount?.('a2hs:shown')};
  if(ios&&visits>=4)setTimeout(()=>toast('<strong>Get the app on your iPhone</strong><span>Tap <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Share"><path d="M12 3v12"/><path d="m8 7 4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg> then <b>Add to Home Screen</b>. Opens like an app, and pick alerts work.</span>'),4000);
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();if(visits<2)return;toast('<strong>Install Bet This Guy</strong><span>One tap to open picks, with alerts when they post.</span>',()=>{event.prompt();event.userChoice?.then(c=>window.btgCount?.(`a2hs:${c.outcome}`))})});
})();


/* Follow players and teams (kept on this device): a Follow button on the
   player screen, a "Following" tag on their board cards, and a Following
   list in the desktop rail / under This week's picks on phones. */
(()=>{
  if(typeof document.getElementById!=='function')return;
  const KEY='btg-follow',read=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');return {players:Array.isArray(v.players)?v.players:[],teams:Array.isArray(v.teams)?v.teams:[]}}catch{return {players:[],teams:[]}}};
  const write=v=>{try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}};
  const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
  const has=(kind,name)=>read()[kind].some(x=>norm(x.name)===norm(name));
  // Follows also live in the account (preferences.follows) and with this
  // phone's alerts, so they carry across devices and trigger alerts.
  const sync=v=>{try{preferences={...preferences,follows:v};savePreferences()?.catch?.(()=>{})}catch{}window.BTGSyncAlertBooks?.()};
  const toggle=(kind,item)=>{const v=read(),list=v[kind],i=list.findIndex(x=>norm(x.name)===norm(item.name));if(i>=0)list.splice(i,1);else list.unshift({...item,at:Date.now()});v[kind]=list.slice(0,40);write(v);sync(v);window.btgCount?.(`follow:${i>=0?'off':'on'}`);refresh();return i<0};
  // Signing in merges the account's follows with this device's.
  addEventListener('btg:preferences-loaded',event=>{const remote=event.detail?.follows;if(!remote||typeof remote!=='object'){const l=read();if(l.players.length||l.teams.length)sync(l);return}const local=read(),merged={players:[],teams:[]};let extra=false;
    for(const kind of ['players','teams']){const seen=new Set();for(const x of [...(Array.isArray(remote[kind])?remote[kind]:[]),...local[kind]]){if(!x?.name||seen.has(norm(x.name)))continue;seen.add(norm(x.name));merged[kind].push(x)}merged[kind]=merged[kind].slice(0,40);if(merged[kind].length>(Array.isArray(remote[kind])?remote[kind].length:0))extra=true}
    write(merged);if(extra)sync(merged);else window.BTGSyncAlertBooks?.();refresh()});
  window.BTGFollow={read,has,toggle};
  const teamsOf=p=>String(p.team||'').toLowerCase();
  const followedProp=p=>has('players',p.player)||read().teams.some(t=>t.full&&teamsOf(p).includes(String(t.full).toLowerCase()));
  // Board cards: a small tag on followed players and teams.
  const baseCard=card;
  card=function(p,rank=-1,featured=false){const html=baseCard(p,rank,featured);if(!followedProp(p))return html;const team=has('players',p.player)?null:read().teams.find(t=>t.full&&teamsOf(p).includes(String(t.full).toLowerCase()));const tag=team?`${team.name} game`:'Following';return html.replace('<strong>'+p.player+'</strong>',()=>`<strong>${p.player}<em class="follow-tag">${htmlEscape(tag)}</em></strong>`).replace('class="prop-card','class="prop-card is-followed')};
  // Player screen: Follow buttons for the player and their team.
  const baseProfile=renderPlayerProfile;
  renderPlayerProfile=function(p,payload){const out=baseProfile(p,payload);try{
    const head=document.querySelector('#playerProfile .pp-head');if(!head||head.querySelector('.follow-row'))return out;
    const team=payload?.player?.team||{},abbr=String(team.abbreviation||'').toUpperCase(),row=document.createElement('div');row.className='follow-row';
    const btn=(kind,item,label)=>{const b=document.createElement('button');b.type='button';b.className='follow-btn';const sync=()=>{const on=has(kind,item.name);b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));b.textContent=on?`✓ Following${kind==='teams'?' '+label:''}`:`＋ Follow ${label}`};sync();b.onclick=e=>{e.stopPropagation();const on=toggle(kind,item);sync();const hint=row.parentElement?.querySelector('.follow-hint');if(hint)hint.hidden=!(on&&kind==='players')};return b};
    row.appendChild(btn('players',{name:p.player,sport:p.sport||'NFL',team:abbr},'player'));
    if(abbr)row.appendChild(btn('teams',{name:abbr,full:team.full_name||'',sport:p.sport||'NFL'},abbr));
    const host=head.querySelector('div:not(.pp-photo)')||head;host.appendChild(row);
    const hint=document.createElement('p');hint.className='follow-hint';hint.hidden=true;hint.innerHTML=document.documentElement.classList.contains('alerts-on')?'We’ll alert you when a top sportsbook has a good-value price on this player.':'Turn on <button type="button" class="follow-hint-btn">pick alerts</button> to hear when a top sportsbook has a good-value price on this player.';
    hint.querySelector('.follow-hint-btn')?.addEventListener('click',()=>{document.getElementById('playerDialog')?.close?.();document.querySelector('[data-alerts-toggle]')?.click()});host.appendChild(hint)}catch{}return out};
  // Following list.
  const panel=document.createElement('section');panel.className='follow-panel';panel.id='followPanel';panel.setAttribute('aria-labelledby','followTitle');
  const esc=s=>htmlEscape(s);
  function drawPanel(){const v=read(),list=[...v.players.map(x=>({...x,kind:'players'})),...v.teams.map(x=>({...x,kind:'teams'}))];
    panel.classList.toggle('empty',!list.length);
    if(!list.length){panel.innerHTML=`<h2 id="followTitle">Following</h2><p class="follow-empty">Follow players and teams from their stats screen. They’ll be tagged on the board and listed here.</p>`;return}
    const rows=list.slice(0,12).map((x,i)=>{const theirs=(typeof props!=='undefined'?props:[]).filter(p=>x.kind==='players'?norm(p.player)===norm(x.name):x.full&&teamsOf(p).includes(String(x.full).toLowerCase()));
      const colors=window.BTGTeamColors?.({abbreviation:x.kind==='teams'?x.name:x.team},x.sport),style=colors?` style="background:linear-gradient(135deg,${colors[0]},${colors[1]})"`:'';
      const initials=x.kind==='teams'?x.name:String(x.name).split(' ').map(w=>w[0]).join('').slice(0,3);
      const sub=theirs.length?`${theirs.length} prop${theirs.length===1?'':'s'} on the board`:'Nothing on the board right now';
      return `<li><button type="button" class="follow-item" data-follow-i="${i}"${theirs.length?'':' disabled'}><span class="fi-badge"${style}>${esc(initials)}</span><span class="fi-text"><b>${esc(x.kind==='teams'?(x.full||x.name):x.name)}</b><small>${sub}</small></span></button><button type="button" class="fi-x" data-unfollow="${i}" aria-label="Unfollow ${esc(x.name)}">×</button></li>`}).join('');
    panel.innerHTML=`<h2 id="followTitle">Following</h2><ul class="follow-list">${rows}</ul>`;
    panel.querySelectorAll('[data-follow-i]').forEach(b=>b.onclick=()=>{const x=list[+b.dataset.followI],p=(props||[]).find(q=>x.kind==='players'?norm(q.player)===norm(x.name):teamsOf(q).includes(String(x.full).toLowerCase()));if(!p)return;if(x.kind==='players')openPlayerProfile(p);else window.BTGSheet?.prop?.(p)});
    panel.querySelectorAll('[data-unfollow]').forEach(b=>b.onclick=()=>{const x=list[+b.dataset.unfollow];toggle(x.kind,x)})}
  function refresh(){drawPanel();try{if(typeof render==='function')render()}catch{}}
  // Desktop rail: on wide screens the record, your bets, alerts and Following
  // sit in a sticky column beside the picks; on phones they stay in the flow.
  const board=document.querySelector('.workspace .board'),rail=document.createElement('aside');rail.className='desk-rail';rail.setAttribute('aria-label','Your corner');
  const parts=['heroBanner','pmHero','myRecord'].map(id=>document.getElementById(id)).filter(Boolean),marks=parts.map(el=>{const m=document.createComment('rail');el.before(m);return m});
  const official=document.getElementById('officialNow');
  // Nov 3 redesign: on wide screens the record card and the email box sit in a
  // right column beside the picks (it was one centered column from Oct 24).
  const wide=typeof matchMedia==='function'?matchMedia('(min-width:1180px)'):null;
  function place(){if(!board)return;if(wide?.matches){board.classList.add('has-rail');board.prepend(rail);parts.forEach(el=>rail.appendChild(el));rail.appendChild(panel)}else{board.classList.remove('has-rail');parts.forEach((el,i)=>marks[i].after(el));rail.remove();(document.getElementById('alertsHero')||official?.lastElementChild)?.after?.(panel)}}
  if(official&&!document.getElementById('alertsHero'))official.appendChild(panel);
  place();wide?.addEventListener?.('change',place);drawPanel();
  addEventListener('storage',e=>{if(e.key===KEY)refresh()});
  const baseBind=bindCards;bindCards=function(){baseBind();drawPanel()};
})();

// Board form and prices: each card shows how often the bet hit in the
// player's last 10 games (from /api/form, one cached request for the whole
// board), the prop sheet lists every book's price, and a "Good value" chip
// filters the board to the props that beat the fair price.
(()=>{
  if(typeof document.getElementById!=='function'||!document.getElementById('propList'))return;
  const normName=s=>String(s||'').toLowerCase().replace(/\b(jr|sr|ii|iii|iv)\b/g,'').replace(/[^a-z0-9]/g,'');
  const marketKey=s=>String(s||'').toLowerCase().replace(/^alternate\s+/,'').replace(/^field goals$/,'field goals made');
  let form={};
  function formFor(p){
    const f=form[normName(p.player)];if(!f||!f.m)return null;
    const want=marketKey(p.market),label=Object.keys(f.m).find(k=>marketKey(k)===want);if(!label)return null;
    const games=f.m[label].map((v,i)=>({v,d:f.d[i],o:f.o?.[i]||''})).filter(g=>g.v!==null&&g.v!==undefined);
    if(games.length<3)return null;
    const line=p.binary?.5:Number(p.line),marks=games.map(g=>({...g,hit:hitAgainstLine(p,g.v)}));
    const hits=marks.filter(g=>g.hit===true).length,avg=games.reduce((s,g)=>s+g.v,0)/games.length;
    return {games:marks,hits,n:games.length,avg,line};
  }
  window.BTGForm={get:formFor};
  // Official picks: "Over in 7 of last 10" under the pick, once form loads.
  let officialList=[];
  function officialForm(list){
    if(list)officialList=list;
    document.querySelectorAll('#officialNowList [data-on-form]').forEach(el=>{const r=officialList[+el.dataset.onForm];if(!r||r.kind!=='prop')return;
      const p={player:r.player,market:r.market,side:r.side,line:Number(r.line),binary:/anytime|first|last/i.test(r.market||'')},f=formFor(p);
      el.hidden=!f;if(f)el.textContent=formText(p,f)});
    document.querySelectorAll('#officialNowList [data-on-bars]').forEach(el=>{const r=officialList[+el.dataset.onBars];if(!r||r.kind!=='prop')return;
      const p={player:r.player,market:r.market,side:r.side,line:Number(r.line),binary:/anytime|first|last/i.test(r.market||'')},f=formFor(p);
      el.hidden=!f;if(f)el.innerHTML=`<div class="pc-mrow"><span>Last ${f.n} games · line ${htmlEscape(String(r.line))}</span><span><b class="g">${f.hits} of ${f.n}</b> ${htmlEscape(r.side.toLowerCase())}</span></div>${bars(p,f,true)}`});
  }
  window.btgOfficialForm=officialForm;
  const fmt=v=>Number.isInteger(v)?String(v):v.toFixed(1);
  function formText(p,f){
    const td=/anytime|first|last|scorer/i.test(p.market||'');
    if(p.binary||td)return p.side==='Under'?`No TD in ${f.hits} of last ${f.n}`:`Scored in ${f.hits} of last ${f.n}`;
    return `${p.side} in ${f.hits} of last ${f.n} · avg ${fmt(+f.avg.toFixed(1))}`;
  }
  // Ten small bars, oldest to newest: height is the stat, green when the bet hit.
  function bars(p,f,big=false){
    const list=[...f.games].reverse(),top=Math.max(f.line*1.6,...list.map(g=>g.v),1),H=big?64:18;
    const y=Math.max(1,Math.min(H,H*f.line/top));
    return `<span class="cf-bars${big?' cf-big':''}" style="--h:${H}px" aria-hidden="true">${p.binary?'':`<em style="bottom:${y.toFixed(1)}px"></em>`}${list.map(g=>`<i class="${g.hit===true?'hit':g.hit===false?'miss':'push'}" style="height:${Math.max(2,H*g.v/top).toFixed(1)}px" title="${htmlEscape(`${g.d||''} ${g.o} · ${fmt(g.v)}`.trim())}">${big?`<b>${htmlEscape(fmt(g.v))}</b>`:''}</i>`).join('')}</span>`;
  }
  // Book prices for each prop, kept from the odds feed (and the saved board).
  const baseNormalize=normalizeLiveProps;
  normalizeLiveProps=function(payload){
    const list=baseNormalize(payload),index=new Map();
    for(const event of Array.isArray(payload?.data)?payload.data:[])for(const book of event.bookmakers||[])for(const market of book.markets||[]){
      const label=marketLabels[String(market.key||'').replace(/_alternate$/,'')];if(!label)continue;
      for(const o of market.outcomes||[]){
        const name=String(o.name||'').toLowerCase(),side=name==='over'||name==='yes'?'Over':name==='under'||name==='no'?'Under':null,price=Number(o.price);
        if(!side||!o.description||!Number.isFinite(price))continue;
        const key=`${event.eventID||event.id}|${String(o.description).trim()}|${label}`,lines=index.get(key)||new Map();index.set(key,lines);
        const lineKey=Number.isFinite(Number(o.point))?Number(o.point):'b',at=lines.get(lineKey)||{Over:new Map(),Under:new Map()};lines.set(lineKey,at);
        const title=book.title||book.key,prev=at[side].get(title);if(prev===undefined||price>prev)at[side].set(title,price);
      }
    }
    return list.map(p=>{const lines=index.get(`${p.eventID}|${p.player}|${p.market}`);if(!lines)return p;const at=lines.get(p.binary?'b':Number(p.line))||(p.binary?lines.get(.5):null);if(!at)return p;
      const pack=m=>[...m].sort((a,b)=>b[1]-a[1]).map(([b,o])=>({b,o}));return {...p,books:{Over:pack(at.Over),Under:pack(at.Under)}}});
  };
  // Injury report: a small tag on the card (Q, D, OUT) and a line in the sheet.
  let injuries={};
  const injuryFor=p=>injuries[normName(p.player)]||null;
  const injuryTag=i=>i?`<em class="inj inj-${i.c}" title="${htmlEscape(`${i.s}${i.d?` · ${i.d}`:''}`)}">${i.c==='out'?'OUT':i.c==='doubtful'?'D':'Q'}</em>`:'';
  async function loadInjuries(){
    try{const r=await fetch('/api/injuries');const body=await r.json();if(!r.ok||!body?.players)return;injuries=body.players;if(Object.keys(injuries).length){render();window.BTGTagInjuries?.()}}catch{}
  }
  if(typeof fetch==='function'){loadInjuries();setInterval(loadInjuries,10*60000)}
  // Open official and prediction picks get the same Q / D / OUT tag.
  window.BTGTagInjuries=()=>document.querySelectorAll('.on-locked-row[data-on-player],.on-live-row[data-on-player],.on-locked-row[data-inj-player],.on-live-row[data-inj-player]').forEach(el=>{const b=el.querySelector('.on-who>b');if(!b)return;b.querySelector('.inj')?.remove();const i=injuries[normName(el.dataset.onPlayer||el.dataset.injPlayer||'')];if(i)b.insertAdjacentHTML('beforeend',injuryTag(i))});
  async function loadForm(){
    try{const r=await fetch('/api/form');const body=await r.json();if(!r.ok||!body?.players)return;form=body.players;if(Object.keys(form).length){render();officialForm()}}catch{}
  }
  if(typeof fetch==='function'){loadForm();setInterval(loadForm,30*60000)}

  // Cards: the form strip replaces the "in line with the fair price" line.
  const baseCard=card;
  card=function(p,rank=-1,featured=false){
    let html=baseCard(p,rank,featured);
    if(!html.includes('<p class="card-money">'))return html;
    html=html.replace(/<p class="card-why card-why-flip">[\s\S]*?<\/p>/,'');
    const inj=injuryFor(p);if(inj)html=html.replace(/(<header class="player prop-player"[\s\S]*?<strong>[^<]*)(<\/strong>)/,(m,a,b)=>`${a}${injuryTag(inj)}${b}`);
    // A stats button on every card: "Over in 7 of last 10 · avg 78.3 yds" (green when it
    // usually clears, red when it usually misses), opening the bet screen at the last-10 chart.
    const f=formFor(p),statsIcon='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>';
    if(!f)return html;
    const td=p.binary||/anytime|first|last|scorer/i.test(p.market||''),rate=f.n?f.hits/f.n:0,cls=f.n>=5?(rate>=.6?' good':rate<=.4?' bad':''):'';
    const m=String(p.market||'').toLowerCase(),unit=/yards/.test(m)?' yds':/reception/.test(m)?' rec':/completion/.test(m)?' comp':/attempt/.test(m)?' att':/touchdown/.test(m)?' TD':'';
    const lead=td?(p.side==='Under'?'No TD in':'Scored in'):`${p.side} in`,count=`<b class="cf-count${cls}">${f.hits} of last ${f.n}</b>`;
    return html.replace('<p class="card-money">',()=>`<button type="button" class="card-form cf-btn" data-card-stats title="${htmlEscape(formText(p,f))}">${statsIcon}<span>${htmlEscape(lead)} ${count}${td?'':` · avg ${htmlEscape(fmt(+f.avg.toFixed(1)))}${unit}`}</span><i aria-hidden="true">Stats ›</i></button><p class="card-money">`);
  };

  // The prop sheet: last 10 games as bars, and every book's price.
  const baseProp=window.BTGSheet?.prop;
  if(baseProp)window.BTGSheet.prop=p=>{
    baseProp(p);
    const host=document.getElementById('hitDialogBody');if(!host)return;
    const inj=injuryFor(p);
    if(inj){const line=document.createElement('p');line.className=`bs-injury inj-${inj.c}`;line.textContent=`${inj.s}${inj.d?` · ${inj.d}`:''}${inj.at&&Number.isFinite(Date.parse(inj.at))?` · updated ${new Date(inj.at).toLocaleDateString([],{weekday:'short'})}`:''}`;host.querySelector('.bs-game')?.after(line)}
    const offers=p.books?.[p.side]||[];
    if(offers.length>1){
      const mine=b=>typeof bookAllowed==='function'&&Array.isArray(preferences?.books)&&preferences.books.length&&bookAllowed(b);
      const table=document.createElement('div');table.className='bs-books';
      table.innerHTML=`<div class="bs-books-head"><span>${htmlEscape(p.binary?(p.side==='Over'?(p.overLabel||'Yes'):(p.underLabel||'No')):`${p.side} ${p.line}`)} at every book</span><small>${offers.length} books</small></div>${offers.map((x,i)=>`<div class="${i===0?'best':''}${mine(x.b)?' mine':''}"><span>${htmlEscape(x.b)}${mine(x.b)?' <em>your book</em>':''}</span><b>${htmlEscape(formatOdds(x.o))}${i===0?' <i>best</i>':''}</b></div>`).join('')}`;
      const after=host.querySelector('.bs-stats')||host.querySelector('.bs-why')||host.querySelector('.bs-money');after?.after(table);
      host.querySelector('[data-bs-row="0"]')?.closest('div')?.remove();
    }
    // Follow, under the main action.
    const start=Date.parse(p.startsAt||'');if(!(start>Date.now())||p.teamMarket)return;
    if(!window.BTGFollow)return;
    const extra=document.createElement('div');extra.className='bs-extra';
    const last=shortPlayerName(p.player),following=()=>window.BTGFollow?.has('players',p.player);
    extra.innerHTML=`${window.BTGFollow?`<button type="button" class="bs-btn bs-follow" aria-pressed="${following()}">${following()?'✓ Following':`Follow ${htmlEscape(last)}`}</button>`:''}<small>Follow to get alerts when a top book has good value on ${htmlEscape(last)}.</small>`;
    (host.querySelector('.bs-acts')||host.querySelector('.bsheet'))?.after(extra);
    const fol=extra.querySelector('.bs-follow');
    if(fol)fol.onclick=()=>{const on=window.BTGFollow.toggle('players',{name:p.player,sport:p.sport||'NFL'});fol.setAttribute('aria-pressed',String(on));fol.textContent=on?'✓ Following':`Follow ${last}`};
  };

  // "Good value" chip beside Popular: only the props that beat the fair price.
  let valueOnly=false;
  // In the prediction view a Good value prop also needs an app price, so the count matches what a tap shows.
  const isValue=p=>p.sport===LEAGUE&&propVerdict(p)?.key==='send'&&recommendationEligible(p)&&(!window.BTGPmBoard?.active?.()||window.BTGPmBoard.has(p));
  const goodValue=()=>props.filter(p=>isValue(p)&&(state.boardGame==='All'||gameName(p)===state.boardGame)).sort((a,b)=>(b.rawEdge||0)-(a.rawEdge||0));
  const baseVisible=visibleProps;
  visibleProps=function(){
    if(valueOnly&&state.view==='board'&&!['parlays','generator'].includes(document.body.dataset.mobilePage)){const list=goodValue();if(list.length){visiblePropTotal=list.length;return list}valueOnly=false}
    const list=baseVisible();
    // Popular: good value first, then fair, overpriced last (order kept within each).
    if(state.view!=='board'||state.boardMarket!=='All')return list;
    const rank=p=>({send:0,flip:1,read:2})[propVerdict(p)?.key]??1;
    return list.map((p,i)=>[p,i]).sort((a,b)=>rank(a[0])-rank(b[0])||a[1]-b[1]).map(x=>x[0]);
  };
  // After renderSportTabs, which moves the featured prop types up behind Popular.
  const baseTabs=renderSportTabs;
  renderSportTabs=function(){
    baseTabs();
    if(['parlays','generator'].includes(document.body.dataset.mobilePage))return;
    const bar=$('#propTypeTabs'),popular=bar?.querySelector('[data-board-market="All"]');if(!popular)return;
    const n=props.filter(isValue).length;
    if(!n){valueOnly=false;return}
    const chip=document.createElement('button');chip.type='button';chip.className=`sub-tab value-tab${valueOnly?' active':''}`;chip.innerHTML=`${icon('check')} Good value<b>${n}</b>`;
    if(valueOnly){bar.querySelectorAll('.sub-tab.active').forEach(b=>b!==chip&&b.classList.remove('active'))}
    popular.after(chip);
    // The count covers every game, so a tap while one game is picked widens to all games when that game has none.
    chip.onclick=()=>{valueOnly=!valueOnly;if(valueOnly){state.boardMarket='All';if(state.boardGame!=='All'&&!goodValue().length)state.boardGame='All'}propRenderLimit=24;window.btgCount?.('board:value');render()};
    bar.querySelectorAll('[data-board-market]').forEach(b=>b.addEventListener('click',()=>{valueOnly=false},{capture:true}));
  };
  const baseRender=render;
  render=function(){
    baseRender();
    const title=$('#viewTitle');if(!title)return;
    if(valueOnly&&state.view==='board')title.textContent='Good value right now';
    else if(title.textContent==='Today’s closest calls'){const soon=props.some(p=>{const t=Date.parse(p.startsAt||'');return Number.isFinite(t)&&t>Date.now()&&new Date(t).toDateString()===new Date().toDateString()});title.textContent=soon?'Today’s closest calls':'This week’s closest calls'}
  };
})();

// "Worth a look" (leans): props close to the official bar, and qualifying ones held back by the
// two-a-game limit. Shown under the picks, never counted in the record.
(()=>{
  if(typeof document.getElementById!=='function'||!document.getElementById('leansNow')||typeof fetch!=='function')return;
  const when=iso=>{const d=new Date(iso);return Number.isFinite(d.getTime())?d.toLocaleString([],{weekday:'short',hour:'numeric',minute:'2-digit'}):''};
  let leans=[];
  // "$100 wins $110 · pays $210" at the bet amount set in Settings, for both Just missed lists.
  // Prediction prices: what the bet pays back in total, as the apps show it.
  window.BTGPays=(odds,stake=wagerStake())=>{const o=Number(odds),d=o>=100?1+o/100:o<=-100?1+100/-o:null;return d?`${stakeText(stake)} ${pmPays(stake,d)}`:''};
  window.BTGWins=(odds,stake=wagerStake())=>{const o=Number(odds),d=o>=100?1+o/100:o<=-100?1+100/-o:null;return d?`${stakeText(stake)} ${bookPays(stake,d)}`:''};
  function row(l,i){
    const initials=String(l.player||'').split(' ').map(x=>x[0]||'').join('').slice(0,3);
    // Short stat names so player and bet share one line.
    const SHORT={'receptions':'rec','receiving yards':'rec yds','rushing yards':'rush yds','passing yards':'pass yds','passing touchdowns':'pass TDs','pass completions':'completions','pass attempts':'pass att','rush attempts':'rush att','rush + receiving yards':'rush+rec yds','interceptions thrown':'INTs','anytime touchdown':'anytime TD','points':'pts','rebounds':'reb','assists':'ast','3-pointers made':'threes','points + rebounds + assists':'PRA'};
    const m=String(l.market||'').toLowerCase(),bet=`${l.side} ${l.line} ${SHORT[m]||m}`;
    window.BTGShortMarket=x=>SHORT[String(x||'').toLowerCase()]||String(x||'').toLowerCase();
    const game=String(l.team||'').replace(' · @ ',' @ ').replace(' · vs ',' vs '),matchup=game&&typeof compactGameName==='function'?compactGameName(game):game;
    const p={player:l.player,market:l.market,side:l.side,line:Number(l.line)},f=window.BTGForm?.get?.(p);
    const form=f?`${l.side} in ${f.hits} of last ${f.n}`:'';
    return `<div class="on-row lean-row" role="button" tabindex="0" data-bet-i="${i}" aria-label="${htmlEscape(`Details for ${l.player}`)}"><span class="on-avatar"><span>${htmlEscape(initials)}</span><img loading="lazy" decoding="async" src="/api/player-photo?name=${encodeURIComponent(l.player||'')}${LEAGUE==='NBA'?'&sport=NBA':''}" alt="" onerror="this.remove()"></span><span class="on-who">${l.book?`<span class="on-kicker lean-kicker">${htmlEscape(l.book)}</span>`:''}<b>${htmlEscape(l.player)}</b><span>${htmlEscape(bet.charAt(0).toUpperCase()+bet.slice(1))}</span><small>${htmlEscape([matchup,when(l.gameTime)].filter(Boolean).join(' · '))}<em class="lean-win">${htmlEscape(window.BTGWins(l.odds))}</em></small>${form?`<i class="on-form" data-lean-form="${i}">${htmlEscape(form)}</i>`:''}<i class="on-wx" data-wx="${htmlEscape(l.eventId||'')}" hidden></i></span><span class="on-end"><button type="button" class="on-price" data-slip-price aria-label="Add to slip">${htmlEscape(formatOdds(l.odds))}</button></span></div>`;
  }
  function render(){
    // A lean that has since locked as an official pick (single or parlay leg) leaves the list.
    const official=new Set();(window.BTGOfficialRows?.()||[]).forEach(r=>{let legs=[];try{legs=JSON.parse(r.legs_json||'[]')}catch{}(legs.length?legs:[{player:r.player}]).forEach(l=>official.add(String(l.player||'').toLowerCase()))});
    const host=document.getElementById('leansNow'),now=Date.now(),list=leans.filter(l=>Date.parse(l.gameTime)>now&&!official.has(String(l.player||'').toLowerCase()));
    host.hidden=!list.length;if(!list.length)return;
    document.getElementById('leansCount').textContent=String(list.length);
    // Two show; the rest open with See all.
    const box=document.getElementById('leansList');box.classList.remove('open');
    box.innerHTML=list.map((l,i)=>i<2?row(l,i):row(l,i).replace('class="on-row lean-row','class="on-row lean-row lean-extra')).join('')+(list.length>2?`<button type="button" class="on-toggle" aria-expanded="false">See all ${list.length}</button>`:'');
    const more=box.querySelector(':scope>.on-toggle');if(more)more.onclick=()=>{const open=!box.classList.contains('open');box.classList.toggle('open',open);more.setAttribute('aria-expanded',String(open));more.textContent=open?'Show fewer':`See all ${list.length}`};
    bindBetRows(box,list,x=>openLeanSheet(x,false));
  }
  async function load(){try{const r=await fetch(`/api/leans${LEAGUE==='NBA'?'?sport=NBA':''}`);const body=await r.json();if(!r.ok||!Array.isArray(body?.leans))return;leans=body.leans;render()}catch{}}
  load();setInterval(load,5*60000);
  // A new bet amount in Settings repaints the amounts.
  document.addEventListener?.('btg:stake',()=>{if(leans.length)render()});
  // Form loads separately; repaint once it's in.
  let tries=0;const wait=setInterval(()=>{if(++tries>20||!leans.length){if(tries>20)clearInterval(wait);return}if(window.BTGForm?.get?.({player:leans[0].player,market:leans[0].market,side:leans[0].side,line:Number(leans[0].line)})){render();clearInterval(wait)}},1500);
})();

// First visit: a welcome sheet on why the site is worth it (we get the price
// before it moves, every pick is on the record, it's free) with alerts and
// account buttons. Shown once; the proof strip on home reopens it. Numbers
// come live from the season record and only show once there are enough picks.
(()=>{
  if(typeof document.getElementById!=='function')return;
  const dlg=document.getElementById('welcomeDialog'),strip=document.getElementById('whyStrip');if(!dlg||!strip)return;
  const KEY='btg-welcomed',seen=()=>{try{return localStorage.getItem(KEY)==='1'}catch{return true}},mark=()=>{try{localStorage.setItem(KEY,'1')}catch{}};
  const dec=o=>{o=Number(o);return o>=100?1+o/100:o<=-100?1+100/-o:null},fmt=o=>o>0?`+${o}`:String(o),set=(id,t)=>{const el=document.getElementById(id);if(el&&t)el.textContent=t};
  function paint(season){
    if(!season)return;
    if(season.tracked>=10){
      const beat=`${season.beat} of ${season.tracked} picks beat the kickoff price`;
      set('wdBeat',beat+(season.worse!=null&&season.worse<=2?`. Worse on ${season.worse===0?'none':`just ${season.worse}`}.`:''));
      {const wb=document.getElementById('whyBeat');if(wb){wb.dataset.sb=`${season.beat} of ${season.tracked} beat the kickoff price`;if(document.body.dataset.priceView!=='predictions')wb.textContent=wb.dataset.sb}}
      const a=dec(season.typicalOdds),c=dec(season.typicalClose),gain=a&&c?Math.round((a-c)*100):0;
      if(gain>=3)set('wdBeatSub',`Typical pick ${fmt(season.typicalOdds)}. Same bet at kickoff ${fmt(season.typicalClose)}. That’s $${gain} more on every $100 winner.`);
    }
    if(season.wins+season.losses>=10){const p=Math.round(season.profit||0);set('wdRecordSub',`Locked before the game, graded from box scores, losses included. Season: ${window.btgRecordText(season)}, singles at $100 and parlays at $25.`)}
  }
  // Where phone alerts can't work right now (iPhone outside the Home Screen,
  // the X / Instagram / Facebook in-app browsers, no push support), the sheet
  // leads with a one-field email sign-up instead of a button to a second pop-up.
  const ua=navigator.userAgent||'',inApp=/\bTwitter|Instagram|FBAN|FBAV|Snapchat|Line\//i.test(ua);
  const iphoneWeb=/iPhone|iPad|iPod/.test(ua)&&!(window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true);
  const pushOK=()=>!inApp&&!iphoneWeb&&'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
  let emailField=null;
  const emailHere=focus=>{if(emailField||!window.BTGEmailSub?.inline)return emailField;const acts=dlg.querySelector('.wd-actions'),btn=document.getElementById('wdEmail');
    const slot=document.createElement('div');slot.className='wd-email';btn?btn.replaceWith(slot):acts.prepend(slot);emailField=window.BTGEmailSub.inline(slot,'welcome');
    if(focus)emailField?.querySelector('input')?.focus();return emailField};
  const emailFirst=()=>{if(pushOK()||/\bemail-on/.test(document.documentElement.className))return;
    const acts=dlg.querySelector('.wd-actions'),alerts=document.getElementById('wdAlerts');emailHere(false);
    // Right under the headline, so it's on screen without scrolling the sheet.
    const slot=acts.querySelector('.wd-email'),lede=dlg.querySelector('.wd-lede');if(slot&&lede)lede.after(slot);if(alerts)alerts.hidden=true;
    // iPhone Safari: alerts work once the site is on the Home Screen, so offer the steps under the email field (in-app browsers can't).
    if(iphoneWeb&&!inApp&&slot&&!dlg.querySelector('.wd-a2hs')){const b=document.createElement('button');b.type='button';b.className='wd-a2hs';b.textContent='Or get phone alerts instead';
      b.onclick=()=>{window.btgCount?.('welcome:a2hs');const p=document.createElement('p');p.className='wd-a2hs-steps';p.innerHTML='On iPhone, alerts work from your Home Screen: tap <b>Share</b> at the bottom of Safari, then <b>Add to Home Screen</b>. Open Bet This Guy from there and tap <b>Turn on pick alerts</b>.';b.replaceWith(p)};slot.after(b)}
    const why=dlg.querySelector('.wd-why');if(why)why.textContent='We email each pick the moment it locks, with the price and the sportsbook. Free, no account, one-tap unsubscribe.'};
  const open=()=>{paint(window.BTG_SEASON);const on=document.documentElement.classList.contains('alerts-on');document.getElementById('wdAlerts').hidden=on;emailFirst();document.getElementById('wdAccount').classList.toggle('wd-primary',on);document.getElementById('wdAccount').classList.toggle('wd-secondary',!on);if(!dlg.open)dlg.showModal()};
  const close=how=>{mark();strip.hidden=false;if(dlg.open)dlg.close();if(how)window.btgCount?.(`welcome:${how}`)};
  addEventListener('btg:season',()=>paint(window.BTG_SEASON));paint(window.BTG_SEASON);
  // No sportsbooks where they are (California, Texas...): the welcome leads
  // with the prediction apps they can use; the proof stays our full record.
  const paintWhere=()=>{if(!window.BTGWhere?.noSportsbooks?.())return;const st=window.BTGWhere.stateName?.()||'your state';
    set('welcomeTitle',`No sportsbooks in ${st}? Bet our picks on prediction apps.`);
    const lede=dlg.querySelector('.wd-lede');if(lede)lede.textContent=`We find NFL and NBA player props priced wrong and show you the best price on the prediction apps open in ${st}, like Novig and ProphetX. One tap loads the bet.`};
  addEventListener('btg:where',paintWhere);paintWhere();
  strip.addEventListener('click',()=>{window.btgCount?.('welcome:reopen');open()});
  document.getElementById('welcomeX').onclick=()=>close('close');
  document.getElementById('wdSkip').onclick=()=>close('skip');
  dlg.addEventListener('cancel',()=>close('close'));
  dlg.addEventListener('click',e=>{if(e.target===dlg)close('close')});
  // The alerts button is also a pick-alerts toggle (handled with the others); this just closes the sheet.
  document.getElementById('wdAlerts').addEventListener('click',()=>close('alerts'));
  // Email opens its field right here (one step), not a second pop-up.
  document.getElementById('wdEmail')?.addEventListener('click',()=>{window.btgCount?.('welcome:email');if(!emailHere(true)){close('email');window.BTGEmailSub?.open('welcome')}});
  document.getElementById('wdAccount').onclick=()=>{close('account');window.BTGAuth?.open?.(window.BTGAuth?.hasAccount?.()?'account':'signup')};
  if(seen()){strip.hidden=false;return}
  // Not the moment the page opens: picks first. The sheet waits until the
  // visitor scrolls past the first screen or has been here 15 seconds.
  // Nov 3 (Tim): no pop-up. The email box under the record is the one ask; the proof strip still opens this sheet.
  strip.hidden=false;
})();

// Jump bar: Picks · Worth a look · Board, with the odds / predictions switch.
// Sticks under the header on phones; each link scrolls to its section.
(()=>{
  if(typeof document.getElementById!=='function'||typeof document.querySelector!=='function'||typeof MutationObserver!=='function')return;const bar=document.getElementById('jumpBar');if(!bar)return;
  const head=document.querySelector('.topbar'),setTop=()=>{const st=head&&getComputedStyle(head);bar.style.top=st&&['sticky','fixed'].includes(st.position)?`${Math.round(head.getBoundingClientRect().height)}px`:'0px'};
  setTop();addEventListener('resize',setTop);
  const target=k=>k==='picks'?(document.body.dataset.priceView==='predictions'&&!document.getElementById('pmPicksNow')?.hidden?'pmPicksNow':'officialNow'):k==='leans'?(document.body.dataset.priceView==='predictions'?'pmNow':'leansNow'):'propsSection';
  bar.querySelectorAll('[data-jump]').forEach(a=>a.onclick=e=>{e.preventDefault();const el=document.getElementById(target(a.dataset.jump));if(!el||el.hidden)return;const y=el.getBoundingClientRect().top+scrollY-(parseInt(bar.style.top)||0)-bar.offsetHeight-8;scrollTo({top:y,behavior:'smooth'})});
  // The middle link names whatever list sits there, and hides when it's empty.
  const sync=()=>{const pm=document.body.dataset.priceView==='predictions',l=bar.querySelector('[data-jump="leans"]'),el=document.getElementById(pm?'pmNow':'leansNow');if(l){l.textContent='Just missed';l.hidden=!el||el.hidden||el.closest('.desk-rail')!==null}};
  new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['data-price-view'],subtree:false});
  ['leansNow','pmNow'].forEach(id=>{const el=document.getElementById(id);if(el)new MutationObserver(sync).observe(el,{attributes:true,attributeFilter:['hidden']})});
  setInterval(sync,4000);sync();
})();

// Prediction markets by location. A home-screen switch shows prices as
// sportsbook odds or as prediction-market chances (the percent an exchange
// like Kalshi lists, from its price). It starts on prediction markets where
// sportsbooks aren't legal; the visitor's choice and state stay on this device.
// Prediction view: each pick shows the best exchange chance open in the
// visitor's state, plus exchange props priced under the sportsbooks' fair chance.
(()=>{
  if(typeof document.getElementById!=='function'||!document.getElementById('pmNow')||typeof fetch!=='function'||typeof MutationObserver!=='function')return;
  const LINKS={Kalshi:'https://kalshi.com',Polymarket:'https://polymarket.com',Novig:'https://novig.us',ProphetX:'https://www.prophetx.co',BetOpenly:'https://www.betopenly.com'};
  const APP_COLORS={Kalshi:'#10b981',Polymarket:'#3b82f6',Novig:'#8b5cf6',ProphetX:'#f97316',BetOpenly:'#eab308'};
  const chip=name=>`<span class="app-chip" style="--app:${APP_COLORS[name]||'#8a93a0'}"><i aria-hidden="true"></i>${htmlEscape(name||'')}</span>`;
  // Partner offers (/api/partners): an app's partner link and promo code, once one is live.
  let PARTNERS={};
  window.BTGApps={link:name=>PARTNERS[name]?.link||LINKS[name]||null,color:name=>APP_COLORS[name]||null,offer:name=>PARTNERS[name]||null};
  fetch('/api/partners').then(r=>r.ok?r.json():null).then(d=>{if(d?.success&&d.partners&&Object.keys(d.partners).length){PARTNERS=d.partners;try{render()}catch{}}}).catch(()=>{});
  const STATES={AL:'Alabama',AK:'Alaska',AZ:'Arizona',AR:'Arkansas',CA:'California',CO:'Colorado',CT:'Connecticut',DE:'Delaware',DC:'Washington, DC',FL:'Florida',GA:'Georgia',HI:'Hawaii',ID:'Idaho',IL:'Illinois',IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',ME:'Maine',MD:'Maryland',MA:'Massachusetts',MI:'Michigan',MN:'Minnesota',MS:'Mississippi',MO:'Missouri',MT:'Montana',NE:'Nebraska',NV:'Nevada',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NY:'New York',NC:'North Carolina',ND:'North Dakota',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VT:'Vermont',VA:'Virginia',WA:'Washington',WV:'West Virginia',WI:'Wisconsin',WY:'Wyoming'};
  const KEY='btg-state',VIEW='btg-price-view',dec=o=>o>0?1+o/100:1+100/-o,pct=o=>`${Math.round(100/dec(o))}%`;
  const stored=k=>{try{return localStorage.getItem(k)||''}catch{return ''}},store=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}};
  const when=iso=>{const d=new Date(iso);return Number.isFinite(d.getTime())?d.toLocaleString([],{weekday:'short',hour:'numeric',minute:'2-digit'}):''};
  let data=null;
  const view=()=>{const v=stored(VIEW);return v==='odds'||v==='predictions'?v:data?.mode==='predictions'?'predictions':'odds'};
  const picker=state=>`<label class="pm-where">Betting from <select data-pm-state aria-label="Your state"><option value="">Choose a state</option>${Object.entries(STATES).map(([k,v])=>`<option value="${k}"${k===state?' selected':''}>${htmlEscape(v)}</option>`).join('')}</select></label>`;
  const apps=d=>[...(d.exchanges||[]),...(d.predictions?.fanduel?['FanDuel Predicts']:[]),...(d.predictions?.draftkings?['DraftKings Predictions']:[])];
  const list=names=>names.length<2?names.join(''):`${names.slice(0,-1).join(', ')} and ${names.at(-1)}`;
  function paintPicks(){
    const pm=view()==='predictions';
    document.querySelectorAll('[data-pm]').forEach(el=>{
      // Upcoming picks use the latest prices; started and final ones the prices saved when they locked.
      const live=data?.picks?.[el.dataset.pm],atLock=data?.locked?.[el.dataset.pm],prices=live||atLock||[],lockedOnly=!live&&Boolean(atLock),pending=['locked','pending'].includes(el.dataset.pmStatus)||!el.dataset.pmStatus;
      const posted=Number(el.dataset.pmOdds),price=el.closest('.on-row')?.querySelector('.on-price');let text='';
      // Prediction view only lists picks with a prediction-market price.
      el.closest('.on-row')?.classList.toggle('pm-hide',pm&&Boolean(data)&&!prices.length);
      if(pm&&!prices.length&&!pending){if(price&&price.dataset.odds){price.textContent=price.dataset.odds;price.classList.remove('pm-price','pm-skip')}el.hidden=true;return}
      // good: still 1+ point under the pick's fair chance at that market.
      const good=prices.filter(p=>p.good),best=prices[0],fair=data?.fairs?.[el.dataset.pm],ok=Boolean(best?.good);
      if(price){if(!price.dataset.odds)price.dataset.odds=price.textContent;price.textContent=pm?(best?pct(best.odds):'—'):price.dataset.odds;price.classList.toggle('pm-price',pm);price.classList.toggle('pm-skip',pm&&Boolean(best)&&!ok);price.title=pm?(best?`${best.exchange}: ${pct(best.odds)} chance${fair!=null?`; fair chance ${Math.round(fair)}%`:''}`:'Not on prediction markets yet'):''}
      el.classList.remove('pm-ok','pm-bad');
      if(pm){
        if(!best)text=data?'Not on prediction markets yet':'';
        else if(lockedOnly)text=`At lock: ${prices.slice(0,3).map(p=>`${p.exchange} ${pct(p.odds)}`).join(' · ')}${ok?' (good value)':''}`;
        else if(ok){text=`✓ Good value: ${good.slice(0,3).map(p=>`${p.exchange} ${pct(p.odds)}`).join(' · ')}`;el.classList.add('pm-ok')}
        else{text=`Worse than fair here, skip: ${best.exchange} ${pct(best.odds)}${fair!=null?` vs fair ${Math.round(fair)}%`:''}`;el.classList.add('pm-bad')}
      }
      else if(data?.mode==='sportsbooks'&&best&&ok&&Number.isFinite(posted)&&dec(best.odds)>dec(posted))text=`Better on ${best.exchange}: ${pct(best.odds)}`;
      el.hidden=!text;el.textContent=text;
    });
    // Count and an empty note for the prediction view.
    const host=document.getElementById('officialNowList'),count=document.getElementById('officialNowCount');
    if(host&&count){const rows=[...host.querySelectorAll('.on-row')],shown=rows.filter(r=>!r.classList.contains('pm-hide'));if(!count.dataset.all||!pm)count.dataset.all=String(rows.length);count.textContent=pm&&data?String(shown.length||''):count.dataset.all==='0'?'':count.dataset.all;
      let note=document.getElementById('pmNoPicks');if(pm&&data&&rows.length&&!shown.length){if(!note){note=document.createElement('p');note.id='pmNoPicks';note.className='pm-empty';host.before(note)}note.textContent='None of this week’s picks are on prediction markets yet.';note.hidden=false}else if(note)note.hidden=true}
  }
  function row(v,i=0){
    const initials=String(v.player||'').split(' ').map(x=>x[0]||'').join('').slice(0,3),bet=`${v.side} ${v.line} ${window.BTGShortMarket?window.BTGShortMarket(v.market):String(v.market||'').toLowerCase()}`;
    const game=String(v.team||'').replace(' · @ ',' @ ').replace(' · vs ',' vs '),matchup=game&&typeof compactGameName==='function'?compactGameName(game):game;
    const price=`<button type="button" class="on-price pm-price" data-slip-price aria-label="Add to slip">${htmlEscape(pct(v.odds))}</button>`;
    const why=Number.isFinite(Number(v.fair))?`Hit chance ${Math.round(v.fair)}%`:`${Number(v.edge).toFixed(1)}% better than fair`;
    // Same compact row as the sportsbook Worth a look: player and bet, then
    // game · app · fair chance · what $100 wins at the app's after-fee price.
    return `<div class="on-row lean-row${i>=2?' lean-extra':''}" role="button" tabindex="0" data-bet-i="${i}" aria-label="${htmlEscape(`Details for ${v.player}`)}"><span class="on-avatar"><span>${htmlEscape(initials)}</span><img loading="lazy" decoding="async" src="/api/player-photo?name=${encodeURIComponent(v.player||'')}" alt="" onerror="this.remove()"></span><span class="on-who"><b>${htmlEscape(v.player)}</b><span>${htmlEscape(bet.charAt(0).toUpperCase()+bet.slice(1))}</span><small>${htmlEscape([matchup,when(v.gameTime),v.exchange].filter(Boolean).join(' · '))}<em class="lean-win">${htmlEscape([window.BTGWins?.(v.netOdds??v.odds)||''].filter(Boolean).join(' · '))}</em></small></span><span class="on-end">${price}</span></div>`;
  }
  // Prediction-market picks: their own card and record (after fees).
  const money=v=>`${v<0?'−':'+'}$${Math.abs(Math.round(v)).toLocaleString('en-US')}`;
  // Prediction picks and parlays use the official pick card: avatar, name, bet,
  // a meta line (matchup · time · app), one note line, and price over status.
  const pmStatus=r=>r.result==='won'?['won','Won']:r.result==='lost'?['lost','Lost']:r.result==='push'?['push','Push']:r.result==='void'?['push','Void']:Date.parse(r.gameTime)<=Date.now()?['live','Live']:['locked',`${typeof icon==='function'?icon('lock'):''} Locked`];
  const pmEnd=(r,st)=>{const t=pct(r.odds);return `<span class="on-end"><b class="on-price"${!r.result?' data-slip-price title="Add to slip"':''}>${htmlEscape(t)}</b><span class="on-tag on-${st[0]}">${st[1]}</span></span>`};
  // Prediction picks and parlays as records, so they open the same pick sheet
  // and show the same live line as sportsbook picks.
  const pctOf=o=>{o=Number(o);const d=o>=100?1+o/100:o<=-100?1+100/-o:null;return d?Math.round(100/d):null};
  function pmRecord(r){
    const leg=l=>({player:l.player,market:l.market,side:l.side,line:l.line,odds:l.odds??null,gameId:l.eventId||r.eventId,gameTime:l.gameTime||r.gameTime,team:l.team||r.team||'',book:r.exchange,result:l.result||null,...(l.voided?{voided:true,voidReason:l.voidReason}:{})});
    const done=['won','lost','push','void'].includes(r.result),res=r.result==='void'?'push':r.result||null;
    const sport=/NBA--/.test(`${r.id||''} ${r.eventId||''}`)?'NBA':'NFL';
    return r.parlay?{id:r.id,kind:'parlay',sport,combined_odds:r.odds,game_time:r.gameTime,posted_at:r.postedAt||r.gameTime,result:res,status:done?'final':'pending',legs_json:JSON.stringify(r.legs.map(leg)),pm:{exchange:r.exchange,pct:pctOf(r.odds)}}
      :{id:r.id,kind:'prop',sport,player:r.player,market:r.market,side:r.side,line:r.line,odds:r.odds,game_time:r.gameTime,posted_at:r.postedAt,result:res,status:done?'final':'pending',closing_odds:r.closeOdds??null,closing_captured_at:r.closeOdds!=null?r.gameTime:null,legs_json:JSON.stringify([{...leg(r),actualValue:r.actual??null,...(r.voidReason?{voided:true,voidReason:r.voidReason}:{})}]),pm:{exchange:r.exchange,odds:r.odds,net:r.netOdds??null,pct:pctOf(r.odds),fair:r.fair,now:r.nowOdds!=null?pctOf(r.nowOdds):null}};
  }
  let pmRows=[];
  const pmLiveSpan=i=>`<span class="on-live" data-pm-live="${i}" hidden></span>`;
  function updatePmLive(){document.querySelectorAll('[data-pm-live]').forEach(el=>{const line=window.BTGOfficialLive?.(pmRows[+el.dataset.pmLive]||{});el.hidden=!line;if(el.previousElementSibling)el.previousElementSibling.hidden=!!line;el.className=`on-live${line?.cls?' '+line.cls:''}`;el.innerHTML=line?line.html:'';
    const row=el.closest('.on-row'),tag=row?.querySelector('.on-tag'),r=pmRows[+el.dataset.pmLive]||{};if(row&&tag&&!['won','lost','push','void'].includes(r.result)){row.classList.toggle('on-live-now',!!line);row.classList.toggle('on-live-hit',line?.state==='hit');row.classList.toggle('on-live-miss',line?.state==='miss');if(line&&window.BTGLiveTag){tag.dataset.preLive??=tag.innerHTML;tag.className=`on-tag on-tag-${line.state}${line.count?' on-tag-count':''}`;tag.innerHTML=window.BTGLiveTag(line)}}})}
  (window.btgLiveHooks||=[]).push(updatePmLive);
  window.BTGPmGraded=()=>{try{return (data?.pmPicks||[]).filter(r=>['won','lost'].includes(r.result)).map(pmRecord)}catch{return []}};
  // Live tab (Nov 4, Tim): every pick of ours tonight, grouped under its game's
  // scoreboard, with won / live / lost / up next counted on top. Each pick shows
  // its number against the line ("1 so far · needs 3 more") and a progress bar.
  // Tap a pick for its sheet.
  const lvLogo=(t,sport)=>{const k=String(t?.abbreviation||'').toUpperCase();if(!k)return '';const fix={NBA:{GSW:'gs',NOP:'no',NYK:'ny',SAS:'sa',UTA:'utah',WAS:'wsh'},NFL:{WAS:'wsh',WSH:'wsh'}}[sport]?.[k]||k.toLowerCase();return `https://a.espncdn.com/combiner/i?img=/i/teamlogos/${sport==='NBA'?'nba':'nfl'}/500/${fix}.png&w=64&h=64`};
  const lvAbbr=t=>String(t?.abbreviation||'').toUpperCase()||String(typeof t==='string'?t:t?.name||'').split(' ').pop().slice(0,3).toUpperCase();
  const lvClock=g=>g.state==='final'?'Final':g.halftime?'Halftime':g.state!=='in_progress'?new Date(g.startsAt).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}):[g.period?(g.period>4?'OT':`Q${g.period}`):'',/^\d{1,2}:\d{2}$/.test(g.clock||'')?g.clock:''].filter(Boolean).join(' ')||'Live';
  const lvLegs=r=>{try{return JSON.parse(r.legs_json||'[]')}catch{return []}};
  const lvGame=(r,l)=>{try{return window.BTGLive?.gameOf?.({team:l.team,startsAt:l.gameTime||r.game_time})||null}catch{return null}};
  const lvProp=(r,l)=>statsProp({...l,sport:l.sport||recSport(r,undefined),eventId:l.eventId||r.event_id,player:l.player||r.player,market:l.market||r.market,line:l.line??r.line,side:l.side||r.side,gameTime:l.gameTime||r.game_time});
  const lvState=(r,l)=>{try{return window.BTGLive.legStatus(lvProp(r,l))}catch{return null}};
  const lvUnit=m=>window.BTGLive?.shortUnit?window.BTGLive.shortUnit(m):String(m||'').toLowerCase();
  function lvPicks(){const seen=new Set();return [...(window.BTGOfficialRows?.()||[]),...[...(data?.pmPicks||[]),...(data?.pmParlays||[])].map(pmRecord)].filter(r=>r&&!seen.has(r.id)&&seen.add(r.id)&&Date.now()-Date.parse(r.game_time)<10*3600000&&Date.parse(r.game_time)-Date.now()<20*3600000&&!(r.kind!=='parlay'&&lvLegs(r)[0]?.voided))}
  window.btgLivePickCount=game=>lvPicks().filter(r=>lvLegs(r).some(l=>String(lvGame(r,l)?.id)===String(game?.id))).length;
  function lvLine(prop,s){
    const line=Number(prop.line),v=s?.value,under=String(prop.side)==='Under',u=lvUnit(prop.market),need=Math.floor(line)+1;
    if(!s)return '';if(v==null)return s.loaded?'No stats yet':'Loading stats…';
    if(s.key==='hit')return under?`Stayed under · finished with ${v}`:`Cleared it · ${v} ${u}`;
    if(s.key==='miss')return under?`Went over · ${v} ${u}`:`Finished with ${v} · needed ${need}`;
    if(s.final)return `Push · ${v} ${u}`;
    const pace=lvPace(prop,s);
    return (under?`${v} so far · loses at ${need}`:`${v} so far · needs ${Math.max(0,need-v)} more`)+(pace!=null?` · on pace for ${pace}`:'');
  }
  // On pace (Nov 5, Tim): the count over the share of the game played, from 10% to 95% of regulation.
  function lvPace(prop,s){try{const g=window.BTGLive?.gameOf?.(prop),el=g&&g.state==='in_progress'?window.BTGLive.elapsed?.(g,String(prop.sport||'').toUpperCase()==='NBA'?'NBA':'NFL'):null;if(!(el>=.1&&el<=.95)||!Number.isFinite(Number(s?.value)))return null;const p=Number(s.value)/el;return p>=10?Math.round(p):+p.toFixed(1)}catch{return null}}
  // Closest to a decision first: an Over one stat away, then Overs by what's left, Unders, then decided picks.
  function lvKey(r){try{const legs=lvLegs(r);if(r.kind==='parlay'||!legs.length)return 50;const prop=lvProp(r,legs[0]),s=lvState(r,legs[0]);if(!s)return 90;if(s.key==='hit'||s.key==='miss'||s.final)return 80;const v=Number(s.value),need=Math.floor(Number(prop.line))+1;if(!Number.isFinite(v))return 60;return String(prop.side)==='Under'?40+Math.max(0,need-v)/100:Math.max(0,need-v)}catch{return 99}}
  window.btgLiveKey=lvKey;
  const lvBadge=k=>k==='hit'?'<b class="lp2-b hit">✓ Hit</b>':k==='miss'?'<b class="lp2-b miss">✗ Lost</b>':k==='final'?'<b class="lp2-b">Push</b>':k==='next'?'<b class="lp2-b next">Up next</b>':'<b class="lp2-b live"><i></i>Live</b>';
  // One pick's live state (single or parlay), null before its game starts: the
  // same number / line / bars as the Live tab, plus a one-line scoreboard.
  function lvFace(r){if(r.kind==='parlay')return `<span class="lp2-ph lp2-par">${lvLegs(r).length}×</span>`;const ini=String(r.player||'').split(' ').map(x=>x[0]||'').join('').slice(0,2),nba=String(r.sport||'').toUpperCase()==='NBA'||String(r.id||'').startsWith('nba|')||/NBA--/.test(String(r.id||''))||(typeof LEAGUE==='string'&&LEAGUE==='NBA');return `<span class="lp2-ph"><span>${htmlEscape(ini)}</span><img loading="lazy" decoding="async" src="/api/player-photo?name=${encodeURIComponent(r.player||'')}${nba?'&sport=NBA':''}" alt="" onerror="this.remove()"></span>`}
  function lvBlock(r){
    if(!r||!window.BTGLive?.legStatus)return null;const legs=lvLegs(r);if(!legs.length)return null;
    const st=legs.map(l=>({l,prop:lvProp(r,l),s:lvState(r,l),g:lvGame(r,l)}));if(!st.some(x=>x.s))return null;
    const parlay=r.kind==='parlay';let key;
    if(parlay){const hit=st.filter(x=>x.s?.key==='hit').length;key=st.some(x=>x.s?.key==='miss')?'miss':hit===st.length?'hit':'live'}
    else{const s=st[0].s;key=s?.key==='hit'?'hit':s?.key==='miss'?'miss':s?.final?'final':'live'}
    const g=st.find(x=>x.s)?.g,stale=!!window.BTGLive?.stale?.();
    const sb=g&&!parlay?`<div class="lv2-g"><span>${htmlEscape(lvAbbr(g.away))} <b>${htmlEscape(String(g.awayScore??'–'))}</b> – <b>${htmlEscape(String(g.homeScore??'–'))}</b> ${htmlEscape(lvAbbr(g.home))}</span><span>${g.state==='in_progress'&&!g.halftime?'<i></i>':''}${htmlEscape(lvClock(g))}${stale?' · update delayed':''}</span></div>`:'';
    const body=parlay?st.map(({l,prop,s})=>`<div class="lp2-leg ${s?.key||''}"><span>${htmlEscape(l.player)} · ${htmlEscape(`${l.side} ${l.line} ${lvUnit(l.market)}`)}</span><em>${htmlEscape(s?lvLine(prop,s):'Not started')}</em></div>`).join('')
      :(()=>{const {prop,s}=st[0];return `<div class="lp2-num"><strong>${s?.value==null?'–':htmlEscape(String(s.value))}<span>/ ${htmlEscape(String(r.line))}</span></strong><em>${htmlEscape(lvLine(prop,s))}</em></div>${window.BTGLive.pips?window.BTGLive.pips(prop,s||{},true):''}`})();
    return {key,badge:lvBadge(key),html:body+sb};
  }
  window.BTGLiveBlock=lvBlock;
  // Live cards act as buttons: Enter or Space opens them, as a tap does (Nov 5 accessibility audit).
  if(typeof document.addEventListener==='function')document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target?.matches?.('.lv2[role="button"]')){e.preventDefault();e.target.click()}});
  window.btgLiveOursLive=()=>{try{return lvPicks().filter(r=>lvBlock(r)?.key==='live').length}catch{return 0}};
  window.BTGLiveCard=(r,attr='')=>{const b=lvBlock(r);if(!b)return '';const parlay=r.kind==='parlay',legs=lvLegs(r);
    const where=r.pm?chip(r.pm.exchange):htmlEscape([...new Set(legs.map(l=>l.book).filter(Boolean))].join(', ')||'Sportsbook'),price=r.pm?`${r.pm.pct}%`:htmlEscape(typeof formatOdds==='function'?formatOdds(parlay?r.combined_odds:r.odds):'');
    return `<div class="lp2 lv2 ${b.key}" role="button" tabindex="0" ${attr}><div class="lp2-top">${lvFace(r)}<span class="lp2-who"><b>${htmlEscape(parlay?`${legs.length}-leg parlay`:r.player)}</b><small>${parlay?'':`${htmlEscape(`${r.side} ${r.line} ${lvUnit(r.market)}`)} · `}${where} ${price}</small></span><span class="lv2-badge">${b.badge}</span></div><div class="lv2-body">${b.html}</div></div>`};
  // Every 5s with the live board: redraw each live card in place.
  (window.btgLiveHooks||=[]).push(()=>document.querySelectorAll('.lv2[data-lv-kind]').forEach(el=>{const i=+el.dataset.lvI,r=el.dataset.lvKind==='pm'?pmRows[i]:(window.BTGOfficialRows?.()||[])[i],b=lvBlock(r);if(!b)return;
    el.className=`lp2 lv2 ${b.key}`;const bd=el.querySelector('.lv2-badge'),body=el.querySelector('.lv2-body');if(bd&&bd.innerHTML!==b.badge)bd.innerHTML=b.badge;if(body&&body.innerHTML!==b.html)body.innerHTML=b.html}));
  window.btgRenderLivePicks=()=>{
    const panel=document.getElementById('livePicksPanel'),host=document.getElementById('livePicksList');if(!panel||!host||!window.BTGLive?.gameOf)return;
    const list=lvPicks(),sport=typeof LEAGUE==='string'?LEAGUE:'NBA',groups=new Map(),next=[],cnt={hit:0,live:0,miss:0,next:0},items=[];
    for(const r of list){const legs=lvLegs(r);if(!legs.length)continue;const g=lvGame(r,legs[0]);
      const started=g&&['in_progress','final','suspended','delayed'].includes(g.state);
      const st=legs.map(l=>({l,prop:lvProp(r,l),s:lvState(r,l)}));
      let key='next';if(started){if(r.kind==='parlay'){const hit=st.filter(x=>x.s?.key==='hit').length;key=st.some(x=>x.s?.key==='miss')?'miss':hit===st.length?'hit':'live'}else{const s=st[0].s;key=s?.key==='hit'?'hit':s?.key==='miss'?'miss':s?.final?'final':'live'}}
      cnt[key==='final'?'live':key]++;const it={r,g,st,key,i:items.length};items.push(it);
      if(!started){next.push(it);continue}const gk=r.kind==='parlay'&&new Set(legs.map(l=>lvGame(r,l)?.id)).size>1?'parlays':String(g.id);
      if(!groups.has(gk))groups.set(gk,{g:gk==='parlays'?null:g,items:[]});groups.get(gk).items.push(it)}
    for(const gr of groups.values()){gr.items.sort((a,b)=>lvKey(a.r)-lvKey(b.r));gr.key=Math.min(...gr.items.map(x=>lvKey(x.r)))}
    panel.hidden=!items.length;if(!items.length){host.innerHTML='';return}
    const title=document.getElementById('livePicksTitle');if(title)title.textContent='Our picks tonight';
    const row=it=>{const {r,st,key}=it,parlay=r.kind==='parlay',where=r.pm?chip(r.pm.exchange):htmlEscape(lvLegs(r)[0]?.book||'Sportsbook'),price=r.pm?`${r.pm.pct}%`:htmlEscape(typeof formatOdds==='function'?formatOdds(parlay?r.combined_odds:r.odds):'');
      const ini=String(r.player||'').split(' ').map(x=>x[0]||'').join('').slice(0,2);
      const face=parlay?`<span class="lp2-ph lp2-par">${st.length}×</span>`:`<span class="lp2-ph"><span>${htmlEscape(ini)}</span><img loading="lazy" decoding="async" src="/api/player-photo?name=${encodeURIComponent(r.player||'')}${sport==='NBA'?'&sport=NBA':''}" alt="" onerror="this.remove()"></span>`;
      if(parlay){const hit=st.filter(x=>x.s?.key==='hit').length;
        return `<button type="button" class="lp2 ${key}" data-live-pick="${it.i}"><div class="lp2-top">${face}<span class="lp2-who"><b>${st.length}-leg parlay</b><small>${where} · ${price} · ${hit} of ${st.length} hit</small></span>${lvBadge(key)}</div>${st.map(({l,prop,s})=>`<div class="lp2-leg ${s?.key||''}"><span>${htmlEscape(l.player)} · ${htmlEscape(`${l.side} ${l.line} ${lvUnit(l.market)}`)}</span><em>${htmlEscape(s?lvLine(prop,s):'Not started')}</em></div>`).join('')}</button>`}
      const {prop,s}=st[0],gtime=it.g&&it.g.state!=='in_progress'&&it.g.state!=='final'?lvClock(it.g):new Date(r.game_time).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
      return `<button type="button" class="lp2 ${key}" data-live-pick="${it.i}"><div class="lp2-top">${face}<span class="lp2-who"><b>${htmlEscape(r.player)}</b><small>${htmlEscape(`${r.side} ${r.line} ${lvUnit(r.market)}`)} · ${where} ${price}</small></span>${lvBadge(key)}</div>${key==='next'?`<div class="lp2-num"><em>Starts ${htmlEscape(gtime)}</em></div>`:`<div class="lp2-num"><strong>${s?.value==null?'–':htmlEscape(String(s.value))}<span>/ ${htmlEscape(String(r.line))}</span></strong><em>${htmlEscape(lvLine(prop,s))}</em></div>${window.BTGLive.pips?window.BTGLive.pips(prop,s||{},true):''}`}</button>`};
    const team=(t,score,win)=>`<span class="lp2-tm${win?' w':''}"><span class="lp2-lg">${lvLogo(t,sport)?`<img src="${lvLogo(t,sport)}" alt="" loading="lazy" onerror="this.remove()">`:''}</span><b>${htmlEscape(lvAbbr(t))}</b><strong>${htmlEscape(String(score??'–'))}</strong></span>`;
    const head=g=>{const a=Number(g.awayScore),h=Number(g.homeScore),done=g.state==='final';return `<div class="lp2-sb">${team(g.away,g.awayScore,done&&a>h)}<span class="lp2-clk">${g.state==='in_progress'&&!g.halftime?'<i></i>':''}${htmlEscape(lvClock(g))}</span>${team(g.home,g.homeScore,done&&h>a)}</div>`};
    const tile=(n,label,cls)=>`<div class="lp2-t ${cls}"><b>${n}</b><span>${label}</span></div>`;
    host.innerHTML=`<div class="lp2-sum">${tile(cnt.hit,'Won','hit')}${tile(cnt.live,'Live','live')}${tile(cnt.miss,'Lost','miss')}${tile(cnt.next,'Up next','next')}</div>`
      +[...groups.values()].sort((x,y)=>(x.g?.state==='final')-(y.g?.state==='final')||x.key-y.key).map(gr=>`<section class="lp2-game">${gr.g?head(gr.g):'<div class="lp2-sb lp2-sb-p">Parlays across games</div>'}${gr.items.map(row).join('')}</section>`).join('')
      +(next.length?`<section class="lp2-game lp2-next"><div class="lp2-sb lp2-sb-p">Up next</div>${next.sort((a,b)=>String(a.r.game_time).localeCompare(String(b.r.game_time))).map(row).join('')}</section>`:'');
    host.querySelectorAll('[data-live-pick]').forEach(b=>b.onclick=()=>window.BTGOpenPick?.(items[+b.dataset.livePick].r));
  };
  function bindPmRows(){document.querySelectorAll('[data-pm-i]').forEach(el=>{el.onclick=e=>{const r=pmRows[+el.dataset.pmI];if(e.target.closest('[data-slip-price]')&&r&&(r.legs||r.kind==='parlay'?addParlayToSlip(r):addBetToSlip(r)))return;window.BTGOpenPick?.(r)};el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}});updatePmLive()}
  // What the stake wins at the posted (after-fee) price; once graded, what it did.
  function pmWin(odds,stake,result,money){const o=Number(odds),d=o>=100?1+o/100:o<=-100?1+100/-o:null;if(!d)return '';const win=Math.round(stake*(d-1));
    if(result==='won')return `Won +$${Number.isFinite(Number(money))?Math.round(Number(money)):win}`;if(result==='lost')return `Lost −$${stake}`;if(result==='push'||result==='void')return 'Push · $0';return `$${stake} pays $${Math.round(stake*d)}`}
  // Nov 4 (Tim): open prediction picks use the same compact card as the sportsbook.
  function pmCard(r){
    const ini=String(r.player||'').split(' ').map(x=>x[0]||'').join('').slice(0,2),idx=pmRows.push(pmRecord(r))-1;
    const game=String(r.team||'').replace(' · @ ',' @ ').replace(' · vs ',' vs '),matchup=game&&typeof compactGameName==='function'?compactGameName(game):game;
    const t=Date.parse(r.gameTime)-Date.now(),cd=t>24*3600000?new Date(r.gameTime).toLocaleString([],{weekday:'short',hour:'numeric',minute:'2-digit'}):t>0?`Starts in ${Math.floor(t/3600000)?`${Math.floor(t/3600000)}h `:''}${Math.floor(t%3600000/60000)}m`:'Starting';
    const when=new Date(r.gameTime).toLocaleString([],{weekday:'short',hour:'numeric',minute:'2-digit'}),price=htmlEscape(pct(r.odds)),app=htmlEscape(r.exchange||'the app');
    const bet=/touchdown/i.test(r.market||'')&&Number(r.line)===.5?`${r.side==='Under'?'No ':''}${r.market}`:`${r.side} ${r.line} ${String(r.market||'').toLowerCase()}`;
    const edge=Number(r.edge),fair=Number(r.fair);
    return `<div class="pc pc2 pm-card" role="button" tabindex="0" data-pm-i="${idx}" data-pick-id="${htmlEscape(r.id||'')}" data-inj-player="${htmlEscape(r.player||'')}" aria-label="${htmlEscape(`Details for ${r.player}`)}">
      <div class="pc-head"><span class="pc-tag pm-tag">Prediction pick · ${app}</span><span class="pc-cd">${typeof icon==='function'?icon('clock'):''} ${htmlEscape(cd)}</span></div>
      <div class="pc-main"><span class="pc-ph"><span>${htmlEscape(ini)}</span><img loading="lazy" decoding="async" src="/api/player-photo?name=${encodeURIComponent(r.player||'')}${LEAGUE==='NBA'?'&sport=NBA':''}" alt="" onerror="this.remove()"></span><div class="pc-mid"><b class="pc-name">${htmlEscape(r.player||'')}</b><span class="pc-bet">${htmlEscape(bet)}</span><span class="pc-game">${htmlEscape([matchup,when].filter(Boolean).join(' · '))}</span></div>
        <button type="button" class="pc-price pm-price" data-slip-price aria-label="Add to slip at ${price}"><b>${price}</b><small>＋ Slip</small></button></div>
      ${window.BTGWhyLine?window.BTGWhyLine(r):''}
      <p class="pc-edge">${app} · ${htmlEscape(pmWin(r.netOdds??r.odds,wagerStake(),null))}${r.open===false?` · not offered in ${htmlEscape(data?.stateName||'your state')}`:''}</p>
    </div>`;
  }
  // Busy prediction night (4+ to play): the top pick's card, then one row each by kickoff.
  function pmRowLite(r){
    const ini=String(r.player||'').split(' ').map(x=>x[0]||'').join('').slice(0,2),idx=pmRows.push(pmRecord(r))-1,w=r.why?.boxes?.[0];
    const bet=`${r.side} ${r.line} ${typeof unitOf==='function'?unitOf(r.market):String(r.market||'').toLowerCase()}`,when=new Date(r.gameTime).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
    return `<div class="pr2 pm-row2" role="button" tabindex="0" data-pm-i="${idx}" data-pick-id="${htmlEscape(r.id||'')}"><span class="pr2-ph"><span>${htmlEscape(ini)}</span><img loading="lazy" decoding="async" src="/api/player-photo?name=${encodeURIComponent(r.player||'')}${LEAGUE==='NBA'?'&sport=NBA':''}" alt="" onerror="this.remove()"></span><span class="pr2-t"><b>${htmlEscape(r.player||'')}</b><span>${htmlEscape(bet)} · ${htmlEscape(when)}</span>${w?`<em class="pr2-why">✓ ${htmlEscape(w.big)} ${htmlEscape(String(w.label).toLowerCase())}</em>`:''}</span><span class="pr2-q pm-q" data-slip-price><b>${htmlEscape(pct(r.odds))}</b><small>${htmlEscape(r.exchange||'')}</small></span></div>`;
  }
  function pmBusy(list){
    const open=list.filter(r=>!r.result&&!r.voidReason&&Date.parse(r.gameTime)>Date.now()),rest=list.filter(r=>!open.includes(r));
    if(open.length<4)return null;
    const top=[...open].sort((a,b)=>(Number(b.edge)||0)-(Number(a.edge)||0))[0],others=open.filter(r=>r!==top).sort((a,b)=>String(a.gameTime).localeCompare(String(b.gameTime)));
    return `<div class="pd-wrap"><div class="pd-sum"><div><b>${open.length}</b><span>picks to play</span></div><div><b>${new Set(open.map(r=>r.exchange)).size}</b><span>app${new Set(open.map(r=>r.exchange)).size===1?'':'s'}</span></div><div><b>${new Set(open.map(r=>r.eventId)).size}</b><span>games</span></div></div>${pmCard(top)}<div class="pd-game">${others.map(pmRowLite).join('')}</div></div>${rest.map(pickRow).join('')}`;
  }
  function pickRow(r){
    if(!r.result&&!r.voidReason&&Date.parse(r.gameTime)>Date.now())return pmCard(r);
    if(!r.result&&!r.voidReason&&window.BTGLiveCard){const rec=pmRecord(r),idx=pmRows.length,html=window.BTGLiveBlock?.(rec)?window.BTGLiveCard(rec,`data-pm-i="${idx}" data-pick-id="${htmlEscape(r.id||'')}" data-lv-kind="pm" data-lv-i="${idx}"`):'';if(html){pmRows.push(rec);return html}}
    const initials=String(r.player||'').split(' ').map(x=>x[0]||'').join('').slice(0,3),bet=/touchdown/i.test(r.market||'')&&Number(r.line)===.5?`${r.side==='Under'?'No ':''}${r.market}`:`${r.side} ${r.line} ${String(r.market||'').toLowerCase()}`;
    const game=String(r.team||'').replace(' · @ ',' @ ').replace(' · vs ',' vs '),matchup=game&&typeof compactGameName==='function'?compactGameName(game):game,st=pmStatus(r);
    const note=r.voidReason?`${r.voidReason} · bet voided · stake back`:[pmWin(r.netOdds??r.odds,r.result?100:wagerStake(),r.result),`Hit chance ${Math.round(r.fair)}%`,r.open===false?`not offered in ${data?.stateName||'your state'}`:''].filter(Boolean).join(' · ');
    const idx=pmRows.push(pmRecord(r))-1;
    return `<div class="on-row on-${st[0]}-row pm-pick" role="button" tabindex="0" data-pm-i="${idx}" data-pick-id="${htmlEscape(r.id||'')}" data-inj-player="${htmlEscape(r.player||'')}" aria-label="${htmlEscape(`Details for ${r.player}`)}"><span class="on-avatar"><span>${htmlEscape(initials)}</span><img loading="lazy" decoding="async" src="/api/player-photo?name=${encodeURIComponent(r.player||'')}" alt="" onerror="this.remove()"></span><span class="on-who"><b>${htmlEscape(r.player)}${r.result?'':newTag(r.postedAt,r.gameTime)}</b><span>${htmlEscape(bet.charAt(0).toUpperCase()+bet.slice(1))}</span><small>${htmlEscape([matchup,when(r.gameTime)].filter(Boolean).join(' · '))} · ${chip(r.exchange)}</small><i class="on-pm ${r.result==='lost'?'pm-lost':r.result==='push'||r.result==='void'?'pm-push':'pm-ok'}">${htmlEscape(note)}</i>${pmLiveSpan(idx)}</span>${pmEnd(r,st)}</div>`;
  }
  function parlayRow(r){
    const st=pmStatus(r),same=r.legs.some(l=>l.sameGame);
    const legs=r.legs.map(l=>`${l.result==='won'?'✓ ':l.result==='lost'?'✗ ':''}${l.player} ${l.side} ${l.line} ${String(l.market||'').toLowerCase()}${l.voided?' (ruled out, void)':''}`).join(' + ');
    const note=[pmWin(r.odds,r.result?25:parlayStake(),r.result,r.money),same?'same game':'',r.open===false?`not offered in ${data?.stateName||'your state'}`:''].filter(Boolean).join(' · ');
    const idx=pmRows.push(pmRecord(r))-1;
    return `<div class="on-row on-${st[0]}-row pm-pick" role="button" tabindex="0" data-pm-i="${idx}" data-pick-id="${htmlEscape(r.id||'')}" aria-label="Details for this parlay"><span class="on-avatar on-parlay">${typeof icon==='function'?icon('layers'):''}</span><span class="on-who"><b>${r.legs.length}-leg parlay${r.result?'':newTag(r.postedAt,r.gameTime)}</b><span>${htmlEscape(legs)}</span><small>${htmlEscape(when(r.gameTime))} · ${chip(r.exchange)}</small><i class="on-pm ${r.result==='lost'?'pm-lost':r.result==='push'||r.result==='void'?'pm-push':'pm-ok'}">${htmlEscape(note)}</i>${pmLiveSpan(idx)}</span>${pmEnd(r,st)}</div>`;
  }
  // Prediction view's record bar: the prediction record (after fees), singles
  // and parlays apart, tap for every graded pick; the sportsbook record is a tap away.
  function renderPmHero(v){
    const hero=document.getElementById('pmHero');if(!hero)return;
    const money=v=>Math.round(v)===0?'$0':`${v<0?'−':'+'}$${Math.abs(Math.round(v)).toLocaleString('en-US')}`;hero.hidden=v!=='predictions'||!data||data.mode==='unknown';if(hero.hidden)return;
    // NBA view: the NBA prediction record on its own (no sportsbook lead, no parlays).
    const nbaRec=typeof LEAGUE!=='undefined'&&LEAGUE==='NBA';
    const rec=data.pmRecord||{wins:0,losses:0,pushes:0,profit:0},pr=nbaRec?{wins:0,losses:0,pushes:0,profit:0}:data.pmParlayRecord||{wins:0,losses:0,pushes:0,profit:0};
    const w=rec.wins+pr.wins,l=rec.losses+pr.losses,pu=(rec.pushes||0)+(pr.pushes||0),net=(rec.profit||0)+(pr.profit||0);
    const title=document.getElementById('pmHeroTitle'),panel=document.getElementById('pmHeroPicks');
    if(!w&&!l){title.innerHTML=`${nbaRec?'NBA prediction record':'Prediction record'} <b>First picks grading now</b>`;panel.hidden=true;hero.classList.remove('open');return}
    // The prediction view shows the prediction record only; the sportsbook record lives on the Sportsbook view.
    // Nov 3 redesign: the same record card as the sportsbook view, for the apps.
    {let rc=document.getElementById('pmRecCard');if(!rc){rc=document.createElement('a');rc.id='pmRecCard';rc.className='rc pm-rc';hero.prepend(rc)}rc.href='/trust#predictions';hero.classList.add('has-rc');
      rc.innerHTML=window.BTGRecordCard?window.BTGRecordCard({lede:'We only bet when the app <em>gets the price wrong.</em>',eye:`${nbaRec?'NBA':'NFL'} prediction apps · every official pick`,profit:net,wins:w,losses:l,pushes:pu,sub:nbaRec?'singles at $100, after each app’s fee':'singles at $100, parlays at $25, after each app’s fee',curve:data.pmCurve||[],beat:rec.beat,tracked:rec.tracked,chips:['Novig · ProphetX','Losses included','Free']}):''}
    setTimeout(()=>window.BTGPlaceTop?.(),0);
    const lead='';
    title.hidden=true;
    title.innerHTML=`${lead}<button type="button" class="hero-toggle${lead?' pm-second':''}" id="pmHeroToggle" aria-expanded="${!panel.hidden}" aria-controls="pmHeroPicks">Every graded pick${lead&&w+l<20?'<em class="pm-new">new</em>':''}<i aria-hidden="true"><svg class="ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></i></button>`;
    const stat=(value,label,tone='')=>`<div><strong class="${tone}">${htmlEscape(value)}</strong><span>${htmlEscape(label)}</span></div>`;
    const graded=[...(data.pmPicks||[]),...(data.pmParlays||[])].filter(r=>['won','lost','push'].includes(r.result)).sort((a,b)=>String(b.gameTime).localeCompare(String(a.gameTime)));
    const tag={won:['g','check','Hit'],lost:['r','over','Lost'],push:['n','fair','Push']};
    const items=graded.map((r,i)=>{const [cls,ic,txt]=tag[r.result],title=r.parlay?`${r.legs.length}-leg parlay`:r.player,detail=r.parlay?r.legs.map(x=>x.player).join(' + '):`${r.side} ${r.line} ${String(r.market||'').toLowerCase()}`;
      return `<li><button type="button" data-pm-hero="${i}"><span class="hp-tag ${cls}">${typeof icon==='function'?icon(ic):''}${txt}</span><span class="hp-name"><strong>${htmlEscape(title)}</strong><small>${htmlEscape(detail)}</small></span><span class="hp-num"><b>${htmlEscape(pct(r.odds))}</b><small>${chip(r.exchange)}</small></span></button></li>`}).join('');
    panel.innerHTML=`<div class="pm-hero-stats">${stat(`${rec.wins}–${rec.losses}`,`singles · ${money(rec.profit||0)}`,(rec.profit||0)>=0?'up':'down')}${nbaRec?'':stat(`${pr.wins}–${pr.losses}`,`parlays · ${money(pr.profit||0)}`,(pr.profit||0)>=0?'up':'down')}${rec.tracked?stat(`${rec.beat} of ${rec.tracked}`,'beat the kickoff price'):stat(String(w+l+pu),'plays graded')}</div><p class="pm-hero-note">${nbaRec?'After each app’s fee. Singles at $100. NBA’s own record, kept apart from football and from our sportsbook picks.':'After each app’s fee. Singles at $100, parlays at $25. Its own record, separate from our sportsbook picks.'} Past results don’t guarantee future ones.</p>${items?`<ul>${items}</ul>`:''}<p class="pm-hero-links"><a href="/trust#predictions">Every prediction pick →</a><button type="button" data-pm-to-odds>Sportsbook record →</button></p>`;
    panel.querySelectorAll('[data-pm-hero]').forEach(b=>b.onclick=()=>window.BTGOpenPick?.(pmRecord(graded[+b.dataset.pmHero])));
    panel.querySelector('[data-pm-to-odds]')?.addEventListener('click',()=>{store(VIEW,'odds');render();resync()});
    const toggle=document.getElementById('pmHeroToggle');toggle.onclick=()=>{const open=panel.hidden;panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));hero.classList.toggle('open',open);if(open)window.btgCount?.('hero:picks')};
  }
  // Proof strip: in prediction view its first item speaks for the prediction picks.
  let whyDefault=null;
  function paintWhy(v){const el=document.getElementById('whyBeat');if(!el)return;if(whyDefault===null)whyDefault=el.textContent;
    const rec=data?.pmRecord;el.textContent=v==='predictions'?(rec?.tracked>=10?`${rec.beat} of ${rec.tracked} beat the app’s kickoff price`:'Prices after each app’s fee'):(el.dataset.sb||whyDefault)}
  function renderPicks(v){
    renderPmHero(v);paintWhy(v);
    const host=document.getElementById('pmPicksNow');if(!host)return;pmRows=[];
    // This week only, like the sportsbook picks: the pick week starts Tuesday noon UTC
    // (the server sends five days, so Monday night's picks would linger into Wednesday).
    const weekStart=(()=>{const d=new Date(Date.now()-12*3600000);d.setUTCHours(0,0,0,0);d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+5)%7);return d.getTime()+12*3600000})(),night=t=>new Date(t-6*3600000).toISOString().slice(0,10),
      // NBA: tonight and later nights only, like the NBA sportsbook picks.
      thisWeek=r=>LEAGUE==='NBA'?night(Date.parse(r.gameTime))>=night(Date.now()):Date.parse(r.gameTime)>=weekStart;
    // Still to play, newest posted first; then in play and graded, by kickoff.
    const nowT=Date.now(),order=(a,b)=>{const ga=a.result?2:Date.parse(a.gameTime)<=nowT?1:0,gb=b.result?2:Date.parse(b.gameTime)<=nowT?1:0;return ga-gb||(ga===0?String(b.postedAt||'').localeCompare(String(a.postedAt||'')):String(a.gameTime).localeCompare(String(b.gameTime)))};
    const list=(data?.pmPicks||[]).filter(thisWeek).sort(order),parlays=(data?.pmParlays||[]).filter(thisWeek).sort(order),rec=data?.pmRecord,pr=data?.pmParlayRecord;host.hidden=v!=='predictions'||!data||data.mode==='unknown';
    const ph=document.getElementById('pmParlaysNow');if(ph)ph.hidden=true;if(host.hidden)return;
    const pl=document.getElementById('pmParlaysList'),pcount=document.getElementById('pmParlaysCount');
    if(pl)pl.innerHTML=parlays.length?parlays.map(parlayRow).join(''):'<div class="on-empty"><strong>No parlays yet this week.</strong><span>They post when two or more props that just missed line up on one app.</span></div>';
    if(pcount)pcount.textContent=parlays.length?String(parlays.length):'';
    const pc=document.getElementById('pmPicksCount');if(pc)pc.textContent=list.length?String(list.length):'';
    // The record lives in the bar at the top; this line explains the prices.
    document.getElementById('pmPicksRecord').textContent='Bet at this price or better. Tap a pick for details.';
    // NBA: picks for a later night under their own day heading, after tonight's.
    const tonight=night(Date.now()),laterOf=r=>LEAGUE==='NBA'&&!r.result&&night(Date.parse(r.gameTime))>tonight,now_=list.filter(r=>!laterOf(r)),later=list.filter(laterOf);
    const dayHead=n=>{const d=new Date(`${n}T12:00:00Z`),next=new Date(Date.parse(`${tonight}T12:00:00Z`)+86400000).toISOString().slice(0,10);return `<p class="on-group on-group-later">${d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'})}${n===next?' · tomorrow':''}</p>`};
    const laterHtml=[...new Set(later.map(r=>night(Date.parse(r.gameTime))))].sort().map(n=>dayHead(n)+later.filter(r=>night(Date.parse(r.gameTime))===n).map(pickRow).join('')).join('');
    // Nov 9 (Tim): the same pick list as the sportsbook pages (cards, rows, Live now, Final).
    const recs=list.map(r=>{const x=pmRecord(r);x.why=r.why;x.pm.net=r.netOdds??r.odds;try{const legs=JSON.parse(x.legs_json);if(legs[0])legs[0].edge=r.edge;x.legs_json=JSON.stringify(legs)}catch{}return x});
    pmRows=recs;
    const empty='<div class="on-empty"><strong>'+(LEAGUE==='NBA'?'No NBA picks yet tonight.':'No picks yet this week.')+'</strong><span>They post when an app’s price beats the sportsbooks’ fair chance by 2+ points after its fee, at 48% or higher, and his own numbers back it. Some nights nothing qualifies, and we pass.</span></div>';
    if(window.BTGPickBox)window.BTGPickBox(document.getElementById('pmPicksList'),recs,{empty});
    focusPick();window.BTGTagInjuries?.();
  }
  // Board: every prop's best prediction-market chance in the visitor's state.
  const boardPrices=new Map(),boardWanted=new Set();let boardTimer=null;
  async function loadBoard(id){
    if(!id||boardWanted.has(id))return;boardWanted.add(id);
    try{const st=stored(KEY),r=await fetch(`/api/predictions/board?event=${encodeURIComponent(id)}${st?`&state=${encodeURIComponent(st)}`:''}`);const body=await r.json();const m=new Map();for(const p of body?.prices||[])m.set(`${String(p[0]).toLowerCase().replace(/[^a-z]/g,'')}|${p[1]}|${p[2]}|${p[3]}`,{exchange:p[4],odds:p[5]});boardPrices.set(id,m)}catch{boardPrices.set(id,new Map())}
    paintBoard();
    // The list and the tab counts are filtered by these prices: redraw once a game's arrive.
    clearTimeout(pmRedraw);pmRedraw=setTimeout(()=>{try{if(view()==='predictions')window.render?.()}catch{}},120);
  }
  let pmRedraw=null;
  // Prediction view: a prop is on the board only with a prediction-app price in
  // the visitor's state (and on the chosen app). Used for the list and the tab
  // counts alike, so a count never promises props the list then hides.
  // Where the visitor is betting from: no legal sportsbooks there (California,
  // say) means a sportsbook link can't load a bet, so the slip says Open.
  window.BTGWhere={noSportsbooks:()=>Boolean(data&&data.mode!=='unknown'&&data.sportsbooks===false),stateName:()=>data?.stateName||'',stateCode:()=>String(data?.state||'').toLowerCase()};
  window.BTGPmBoard={
    active:()=>view()==='predictions',
    // The app price shown for a board prop (best in the visitor's state, or the app chosen in Settings).
    hit(p){const hit=boardPrices.get(p?.eventID)?.get(`${String(p.player).toLowerCase().replace(/[^a-z]/g,'')}|${p.market}|${p.side}|${Number(p.line)}`);return hit&&(!appFilter||hit.exchange===appFilter)?hit:null},
    has(p){const id=p?.eventID;if(!id)return false;if(!boardPrices.has(id)){loadBoard(id);return false}
      const hit=boardPrices.get(id).get(`${String(p.player).toLowerCase().replace(/[^a-z]/g,'')}|${p.market}|${p.side}|${Number(p.line)}`);
      return Boolean(hit&&(!appFilter||hit.exchange===appFilter))}
  };
  // Games in progress: prediction prices move with the game, so reload them every 2 minutes (kept on screen while reloading).
  setInterval(()=>{if(view()!=='predictions'||typeof props==='undefined')return;const now=Date.now();
    for(const id of [...boardPrices.keys()]){const kick=Date.parse(props.find(p=>p.eventID===id)?.startsAt||'');if(kick<=now&&now-kick<4.5*3600000){boardWanted.delete(id);loadBoard(id)}}},120000);
  // Which app's prices the board shows: chosen in Settings ("Prediction app"),
  // best of every app by default. Each card says which app has that price.
  let appFilter=stored('btg-pm-app');
  function paintAppFilter(){
    document.getElementById('pmAppFilter')?.remove();
    const sel=document.getElementById('stPmApp');if(!sel)return;
    const names=[...new Set([...(data?.exchanges||[]),...[...boardPrices.values()].flatMap(m=>[...m.values()].map(h=>h.exchange))])].sort();
    if(appFilter&&names.length&&!names.includes(appFilter)){appFilter='';store('btg-pm-app','')}
    const want=['',...names].join('|');if(sel.dataset.names!==want){sel.dataset.names=want;sel.innerHTML=['',...names].map(n=>`<option value="${htmlEscape(n)}">${n?htmlEscape(n):'Any app (best price)'}</option>`).join('')}
    sel.value=appFilter||'';document.getElementById('stPmAppRow')?.toggleAttribute('hidden',!names.length);
    if(!sel.dataset.bound){sel.dataset.bound='1';sel.onchange=()=>{appFilter=sel.value;store('btg-pm-app',appFilter);paintBoard();try{window.render?.()}catch{}}}
  }
  function paintBoard(){
    const pm=view()==='predictions';
    paintAppFilter();
    document.querySelectorAll('#propList .prop-card[data-id]').forEach(cardEl=>{
      const b=cardEl.querySelector('.mockup-pick b');if(!b)return;if(!b.dataset.odds)b.dataset.odds=b.textContent;
      let note=cardEl.querySelector('.pm-board');
      // The payout line follows the price shown: the app's price in this view.
      const moneyEl=cardEl.querySelector('.card-money>span'),moneyText=moneyEl?[...moneyEl.childNodes].find(n=>n.nodeType===3):null;
      if(moneyText&&cardEl.dataset.money==null)cardEl.dataset.money=moneyText.textContent;
      if(!pm){b.textContent=b.dataset.odds;b.classList.remove('pm-price');cardEl.classList.remove('pm-hide','pm-card');note?.remove();if(moneyText&&cardEl.dataset.money!=null)moneyText.textContent=cardEl.dataset.money;return}
      const p=typeof props!=='undefined'?props.find(x=>x.id===+cardEl.dataset.id):null;if(!p){cardEl.classList.add('pm-hide');return}
      const id=p.eventID;if(id&&!boardPrices.has(id)){cardEl.classList.add('pm-hide');loadBoard(id);return}
      const hit=boardPrices.get(id)?.get(`${String(p.player).toLowerCase().replace(/[^a-z]/g,'')}|${p.market}|${p.side}|${Number(p.line)}`);
      // No prediction-market price: the prop doesn't show in this view.
      cardEl.classList.toggle('pm-hide',!hit||Boolean(appFilter&&hit.exchange!==appFilter));if(!hit)return;
      b.textContent=pct(hit.odds);b.classList.add('pm-price');cardEl.classList.add('pm-card');
      if(moneyText){const o=Number(hit.odds),d=o>=100?1+o/100:o<=-100?1+100/-o:null,stake=Number(String(cardEl.dataset.money||'').match(/\$([\d,.]+)/)?.[1]?.replace(/,/g,''))||100;if(d)moneyText.textContent=`$${stake} pays $${Math.round(stake*d)}`}
      if(!note){note=document.createElement('small');note.className='pm-board';const line=cardEl.querySelector('.card-money');if(line)line.append(note);else cardEl.querySelector('.mockup-pick')?.after(note)}
      const fair=Number(p.fairChance);note.innerHTML=`Best price on ${chip(hit.exchange)}${Number.isFinite(fair)&&fair>0?` · hit chance ${Math.round(fair)}%`:''}`;
    });
  }
  const boardNote=()=>{const host=document.getElementById('propList');if(!host)return;const cards=host.querySelectorAll('.prop-card'),shown=[...cards].filter(c=>!c.classList.contains('pm-hide')).length;let n=document.getElementById('pmBoardEmpty');const want=view()==='predictions'&&cards.length&&!shown&&[...boardPrices.keys()].length;if(want&&!n){n=document.createElement('p');n.id='pmBoardEmpty';n.className='pm-empty';n.textContent='None of these props are on prediction markets right now. Prediction markets list receptions, yards, passing TDs, anytime TDs, rush attempts and completions.';host.after(n)}if(n)n.hidden=!want};
  setInterval(boardNote,1500);
  const boardHost=document.getElementById('propList');if(boardHost)new MutationObserver(()=>{clearTimeout(boardTimer);boardTimer=setTimeout(paintBoard,60)}).observe(boardHost,{childList:true});
  document.addEventListener?.('btg:stake',()=>{if(data)render()});
  function render(){
    const banner=document.getElementById('pmBanner'),section=document.getElementById('pmNow'),toggle=document.getElementById('priceView');
    const d=data||{mode:'unknown'},v=view(),now=Date.now(),pickKeys=new Set((d.pmPicks||[]).map(r=>`${r.eventId||r.event_id||''}|${String(r.player||'').toLowerCase()}`)),value=(d.value||[]).filter(x=>Date.parse(x.gameTime)>now&&!pickKeys.has(`${x.eventId}|${String(x.player||'').toLowerCase()}`)),names=apps(d);
    document.body.dataset.priceView=v;
    if(toggle)toggle.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===v)));
    if(banner){
      const show=d.mode==='predictions'||(v==='predictions'&&d.state);banner.hidden=!show;
      // One line: in odds view a button switches to prediction prices; in prediction view, which apps and how to read them.
      const apps3=names.length>3?`${names.slice(0,3).join(', ')} +${names.length-3} more`:list(names);
      if(show)banner.innerHTML=v==='predictions'?`<p><b>${htmlEscape(d.stateName||'')}:</b> ${htmlEscape(apps3||'no prediction markets right now')}. Lower % is a better price. 18+ or 21+ by app.</p>${picker(d.state)}`:`<p><b>No sportsbooks in ${htmlEscape(d.stateName||'')} yet.</b> Bet these on prediction markets.</p><button type="button" class="pm-switch" data-pm-switch>See prices</button>`;
      banner.querySelector('[data-pm-switch]')?.addEventListener('click',()=>{store(VIEW,'predictions');render();resync()});
    }
    // Hidden when it has nothing to show (the state picker lives in the banner then).
    // The state picker lives in Settings.
    const ss=document.getElementById('settingsState');if(ss)ss.innerHTML=picker(d.state).replace(/<label class="pm-where">Betting from /,'<label class="pm-where">');
    const sn=document.getElementById('settingsStateNote');if(sn)sn.textContent=d.state?`Apps here: ${names.length?list(names):'none right now'}`:'Decides which prediction apps we show';
    section.hidden=v!=='predictions'||(!value.length&&d.mode!=='unknown');
    if(!section.hidden){
      document.getElementById('pmCount').textContent=value.length?String(value.length):'';
      const pmBox=document.getElementById('pmList');pmBox.classList.remove('open');
      pmBox.innerHTML=value.length?value.map((v,i)=>row(v,i)).join('')+(value.length>2?`<button type="button" class="on-toggle" aria-expanded="false">See all ${value.length}</button>`:''):`<p class="pm-empty">${d.mode==='unknown'?'Choose your state to see prediction-market prices.':'No prediction-market prices beat the sportsbooks right now. Prices are checked every 30 minutes.'}</p>`;
      document.getElementById('pmWhere').innerHTML=d.mode==='unknown'?picker(d.state):'';
      {const more=pmBox.querySelector(':scope>.on-toggle');if(more)more.onclick=()=>{const open=!pmBox.classList.contains('open');pmBox.classList.toggle('open',open);more.setAttribute('aria-expanded',String(open));more.textContent=open?'Show fewer':`See all ${value.length}`}}
      bindBetRows(pmBox,value,x=>openLeanSheet(x,true));
    }
    document.querySelectorAll('[data-pm-state]').forEach(sel=>sel.onchange=()=>{store(KEY,sel.value);boardPrices.clear();boardWanted.clear();load().then(resync)});
    paintPicks();renderPicks(v);paintBoard();
    // NBA: prediction picks are NFL-only so far, so the prediction view shows
    // where NBA stands on the apps (checked every 6 hours) instead of NFL picks.
    if(LEAGUE==='NBA'){
      // NBA prediction picks and their own record bar show once there are any; parlays and the NFL lists stay hidden.
      const nbaPm=(d.pmPicks||[]).length>0;
      document.body.classList.toggle('nba-pm-on',nbaPm);
      (nbaPm?['pmParlaysNow']:['pmHero','pmPicksNow','pmParlaysNow','pmNow']).forEach(id=>{const el=document.getElementById(id);if(el)el.hidden=true});
      let note=document.getElementById('pmNbaNote');
      if(v==='predictions'){
        if(!note){note=document.createElement('section');note.id='pmNbaNote';note.className='official-now pm-nba-note';const anchor=document.getElementById('officialNow');(anchor||document.querySelector('main')).before(note)}
        const apps=Object.keys(d.nbaApps?.apps||{}),stateApps=apps.filter(a=>!d.state||names.includes(a));
        note.innerHTML=nbaPm?'':`<div class="on-head"><h2>NBA on prediction apps</h2></div><div class="on-empty"><strong>${apps.length?`${htmlEscape(list(apps))} ${apps.length===1?'lists':'list'} NBA player props.`:'Prediction apps don’t list NBA player props yet.'}</strong><span>${apps.length?`NBA prediction picks start once we’ve priced them against the sportsbooks${stateApps.length||!d.state?'':`; none of these apps are open in ${htmlEscape(d.stateName||'your state')} yet`}. Until then, our NBA picks are on the Sportsbook side.`:'We check Novig, ProphetX and the rest every few hours. Until they list NBA props, our NBA picks are on the Sportsbook side.'}</span></div><p class="pm-nba-switch"><button type="button" class="on-toggle" data-view-odds>See today’s NBA picks and props</button></p>`;
        note.querySelector('[data-view-odds]')?.addEventListener('click',()=>{store(VIEW,'odds');render();resync()});
        note.hidden=nbaPm;document.getElementById('officialNow')?.setAttribute('hidden','');document.getElementById('parlaysNow')?.setAttribute('hidden','');
      }else{document.body.classList.remove('nba-pm-empty');if(note)note.hidden=true;const on=document.getElementById('officialNow');if(on&&on.dataset.nbaHidden!=='1')on.removeAttribute('hidden');const pn=document.getElementById('parlaysNow');if(pn&&pn.dataset.empty!=='1')pn.removeAttribute('hidden')}
    }
  }
  // Alerts follow the switch: the phone's alerts are re-saved with the new choice.
  window.BTGPriceView={view,state:()=>stored(KEY)||data?.state||'',set:v=>{store(VIEW,v==='predictions'?'predictions':'odds');render();resync()}};
  const resync=()=>{try{window.BTGSyncAlertBooks?.()}catch{}};
  document.getElementById('priceView')?.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{store(VIEW,b.dataset.view);render();resync()});
  // The last answer is kept on the phone and shown at once on the next visit
  // (up to 6 hours old), then replaced by the fresh one, the way the sportsbook
  // picks arrive with the page.
  const cacheKey=()=>`btg-pm-last:${typeof LEAGUE!=='undefined'&&LEAGUE==='NBA'?'NBA':'NFL'}|${stored(KEY)||''}`;
  try{const saved=JSON.parse(localStorage.getItem(cacheKey())||'null');if(saved?.body?.success&&Date.now()-saved.at<6*3600000){data=saved.body;render()}}catch{}
  async function load(){try{const st=stored(KEY),q=new URLSearchParams();if(st)q.set('state',st);if(typeof LEAGUE!=='undefined'&&LEAGUE==='NBA')q.set('league','NBA');const r=await fetch(`/api/predictions${q.toString()?`?${q}`:''}`);const body=await r.json();if(!r.ok||!body?.success)return;data=body;try{localStorage.setItem(cacheKey(),JSON.stringify({at:Date.now(),body}))}catch{}render();try{dispatchEvent(new Event('btg:where'))}catch{}}catch{}}
  const host=document.getElementById('officialNowList');if(host)new MutationObserver(paintPicks).observe(host,{childList:true});
  render();load();setInterval(load,10*60000);
})();

// Weather on picks: a short note when it could matter (wind 15+ mph, gusts
// 25+, rain chance 50%+, or freezing), from the stadium forecast.
(()=>{
  if(typeof document.getElementById!=='function'||typeof fetch!=='function'||typeof MutationObserver!=='function')return;
  let games={};
  const note=w=>{if(!w)return '';const out=[];if(w.wind>=15||w.gust>=25)out.push(`Wind ${w.wind} mph${w.gust>=25?`, gusts ${w.gust}`:''}`);if(w.precip>=50)out.push(`Rain ${w.precip}%`);if(w.temp!=null&&w.temp<=32)out.push(`${w.temp}°F`);return out.join(' · ')};
  const paint=()=>document.querySelectorAll('[data-wx]').forEach(el=>{const w=games[el.dataset.wx],t=note(w);el.hidden=!t;if(t){el.textContent=t;el.title=w?`Forecast at ${w.stadium}: ${w.temp}°F, wind ${w.wind} mph, rain ${w.precip}%`:''}});
  const load=async()=>{try{const r=await fetch('/api/weather');const body=await r.json();if(r.ok&&body?.games){games=body.games;paint()}}catch{}};
  for(const id of ['officialNowList','leansList']){const el=document.getElementById(id);if(el)new MutationObserver(paint).observe(el,{childList:true})}
  load();setInterval(load,15*60000);
})();

// Email alerts without an account: an address and a confirm link
// (/api/email-subscribe). Opened from the welcome sheet, Settings and the
// iPhone alerts button (iPhones only allow web notifications from the Home Screen).
(()=>{
  if(typeof document.getElementById!=='function')return;
  const dlg=document.getElementById('emailDialog');if(!dlg||typeof fetch!=='function')return;
  const $=id=>document.getElementById(id),status=(t,cls='')=>{const el=$('emailSubStatus');el.textContent=t;el.className=`email-status ${cls}`};
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent||'');
  window.BTGEmailSub={open(source){window.btgCount?.('email:open');$('emailIphoneNote').hidden=!(ios||source==='iphone');{const n=$('emailBlockedNote');if(n)n.hidden=!['alerts:denied','alerts:unsupported'].includes(source)}status('');$('emailSubSend').disabled=false;if(typeof dlg.showModal==='function')dlg.showModal();else dlg.setAttribute('open','');setTimeout(()=>{try{$('emailSubInput').focus()}catch{}},60)}};
  const close=()=>dlg.close?.();$('emailDialogX').onclick=close;dlg.addEventListener('click',e=>{if(e.target===dlg)close()});
  const valid=email=>/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email);
  // My books (Nov 25, Tim): right after a new sign-up, "Which books do you use?" chips; their pick
  // emails then list picks at those books first (/api/email-subscribe/books, a one-hour key).
  let prefs=null;
  const booksStep=after=>{if(!prefs?.key||!after?.parentNode||after.parentNode.querySelector('.em-books'))return;
    const box=document.createElement('div');box.className='em-books';
    box.innerHTML=`<p>Which sportsbooks do you use? We’ll put picks at your books first.</p><div class="emb-chips">${(prefs.books||[]).map(b=>`<button type="button" class="emb-chip" aria-pressed="false" data-book="${htmlEscape(b)}">${htmlEscape(b)}</button>`).join('')}</div><button type="button" class="emb-save">Save</button><p class="emb-msg" role="status" hidden></p>`;
    after.after(box);window.btgCount?.('email:books-shown');
    box.querySelectorAll('.emb-chip').forEach(c=>c.onclick=()=>c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')==='true'?'false':'true'));
    box.querySelector('.emb-save').onclick=async()=>{const books=[...box.querySelectorAll('.emb-chip[aria-pressed="true"]')].map(c=>c.dataset.book),m=box.querySelector('.emb-msg');m.hidden=false;
      try{const r=await fetch('/api/email-subscribe/books',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({key:prefs.key,books})}),d=await r.json().catch(()=>({}));if(!r.ok||!d.success)throw new Error(d.error||'Couldn’t save that. Try again.');
        m.textContent=books.length?`Saved: ${books.join(', ')} first.`:'Saved.';box.querySelectorAll('button').forEach(b=>b.disabled=true)}catch(error){m.textContent=error.message}}};
  const send=async(email,nba=true)=>{const r=await fetch('/api/email-subscribe',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email,nba})}),d=await r.json().catch(()=>({}));
    if(!r.ok||!d.success)throw new Error(d.error||'We couldn’t sign you up. Try again in a minute.');
    prefs=d.prefsKey?{key:d.prefsKey,books:Array.isArray(d.books)?d.books:[]}:null;
    try{localStorage.setItem('btg-email-sub','1')}catch{}
    return d.welcome?'You’re in. Each new pick lands in your inbox the moment it locks. (We sent a welcome email; not there? Check spam.)':d.active?'You’re already on the list. New picks will land in your inbox.':'Almost done: tap the confirm link we emailed you. Not there in a minute? Check spam.'};
  $('emailSubForm').addEventListener('submit',async e=>{e.preventDefault();const email=$('emailSubInput').value.trim();
    if(!valid(email)){status('Enter a full email address, like you@example.com.','err');return}
    $('emailSubSend').disabled=true;status('Sending…');
    try{status(await send(email,$('emailSubNba').checked),'ok');booksStep($('emailSubForm'))}
    catch(error){status(error.message,'err');$('emailSubSend').disabled=false}});
  // One-field sign-up placed right where someone already is (the alerts
  // banner, the bet screen), so email takes one step instead of a pop-up.
  window.BTGEmailSub.inline=(host,source)=>{
    const form=document.createElement('form');form.className='em-inline';form.noValidate=true;
    form.innerHTML='<input type="email" name="email" autocomplete="email" inputmode="email" placeholder="Your email" aria-label="Your email" required><button type="submit">Email me picks</button><p class="em-msg" role="status" hidden></p>';
    const input=form.querySelector('input'),button=form.querySelector('button'),msg=form.querySelector('.em-msg'),say=(t,cls)=>{msg.hidden=false;msg.textContent=t;msg.className=`em-msg ${cls}`};
    form.addEventListener('submit',async e=>{e.preventDefault();const email=input.value.trim();
      if(!valid(email)){say('Enter a full email address, like you@example.com.','err');input.focus();return}
      button.disabled=true;say('Sending…','');window.btgCount?.(`email:inline-${source}`);
      try{say(await send(email),'ok');input.disabled=true;button.textContent='✓ You’re in';document.documentElement.classList.add('email-on');try{localStorage.setItem('btg-email-sub','1')}catch{};booksStep(form)}
      catch(error){say(error.message,'err');button.disabled=false}});
    host.appendChild(form);return form};
})();
// The bet slip as a placing helper: each leg's best price at the viewer's
// books with a button to open that book, the whole parlay priced at every
// book that carries all its legs, a partner code once one is live, and one
// tap to add this week's official picks.
(function(){
  if(typeof document.getElementById!=='function'||!document.getElementById('slip')||typeof renderSlip!=='function')return;
  const dec=o=>o>0?1+o/100:1+100/-o,amer=d=>d>=2?Math.round((d-1)*100):Math.round(-100/(d-1));
  const usd=n=>`$${n.toLocaleString('en-US',{maximumFractionDigits:2,minimumFractionDigits:n%1?2:0})}`;
  const offersFor=leg=>{const p=leg.current||leg.p,list=(p?.books?.[leg.side]||[]).filter(x=>Number(x.o)&&x.b);return list.length?list:(p?.bestBook?[{b:p.bestBook,o:leg.odds}]:[])};
  const picked=()=>Array.isArray(preferences?.books)&&preferences.books.length>0;
  const bestAt=leg=>{const all=offersFor(leg),mine=all.filter(x=>bookAllowed(x.b));return (mine.length?mine:all)[0]||null};
  // Where to bet each slip leg: every licensed book's (or, for a prediction
  // pick, every app's) price with the link that opens that bet in its app.
  // Fetched once per game and market when the slip shows (/api/bet-links).
  const APPS=new Set(['kalshi','polymarket','novig','prophetx','betopenly']),linkReq=new Map(),nk=v=>String(v||'').toLowerCase().replace(/[^a-z]/g,'');
  const marketKeysFor=label=>{const base=Object.keys(marketLabels).filter(k=>/^player_/.test(k)&&!/_alternate$/.test(k)&&marketLabels[k]===label);return [...new Set(base.flatMap(k=>[k,`${k}_alternate`]))].slice(0,3)};
  // The state the visitor picked, else the one we detected (BetMGM and BetRivers links need it).
  const stateCode=()=>{let s='';try{s=String(localStorage.getItem('btg-state')||'').toLowerCase()}catch{}return s||window.BTGWhere?.stateCode?.()||''};
  const wagerAmt=()=>Math.max(1,Math.round(Number(String($('#wager')?.value||'').replace(/[^0-9.]/g,''))||100));
  // Links can carry {state}, {wager} and (BetRivers, Kambi coupons) {pickType}; one we
  // can't fill opens the book's home page instead.
  const fillLink=u=>{if(!u)return null;const st=stateCode();if(/\{state\}/.test(u)&&!st)return null;const out=String(u).replace(/\{state\}/g,st).replace(/\{wager(Amount)?\}/g,String(wagerAmt())).replace(/\{pickType\}/g,'single');return /\{[a-zA-Z]+\}/.test(out)?null:out};
  function linkRows(leg){
    const p=leg.current||leg.p,keys=marketKeysFor(p?.market);if(!p?.eventID||!keys.length)return null;
    const k=`${p.eventID}|${keys.join(',')}`;
    if(!linkReq.has(k)){const st=stateCode(),entry={rows:null};linkReq.set(k,entry);
      fetch(`/api/bet-links?event=${encodeURIComponent(p.eventID)}&markets=${keys.join(',')}${st?`&state=${encodeURIComponent(st.toUpperCase())}`:''}`).then(r=>r.json()).catch(()=>({})).then(d=>{entry.rows=Array.isArray(d?.rows)?d.rows:[];try{paintLegs();paintBooks()}catch{}})}
    const rows=linkReq.get(k).rows;if(!rows)return null;
    return rows.filter(x=>nk(x[2])===nk(p.player)&&x[3]===leg.side&&(p.binary?x[4]==null||Number(x[4])===.5:Number(x[4])===Number(p.line)));
  }
  function placesFor(leg){
    const rows=linkRows(leg),mine=b=>picked()&&bookAllowed(b);
    if(leg.pm){
      const apps=(rows||[]).filter(x=>APPS.has(x[0])&&Number(x[5])>-1900).map(x=>({name:x[1],odds:Number(x[5]),url:fillLink(x[6])||window.BTGApps?.link?.(x[1]),deep:Boolean(fillLink(x[6]))}));
      if(!apps.some(a=>nk(a.name)===nk(leg.pm.exchange)))apps.push({name:leg.pm.exchange,odds:leg.pm.odds,url:window.BTGApps?.link?.(leg.pm.exchange),deep:false});
      const seen=new Set();return apps.filter(a=>a.url).sort((a,b)=>dec(b.odds)-dec(a.odds)).filter(a=>{const k=nk(a.name);if(seen.has(k))return false;seen.add(k);return true});
    }
    const books=(rows||[]).filter(x=>!APPS.has(x[0])),home=window.BTGWhere?.noSportsbooks?.();
    const list=books.length?books.map(x=>{const deep=!home&&fillLink(x[6]);return {name:x[1],odds:Number(x[5]),url:deep||sportsbookDestination(x[1]),deep:Boolean(deep)}}):offersFor(leg).map(x=>({name:x.b,odds:Number(x.o),url:sportsbookDestination(x.b),deep:false}));
    // A book can price the same line in its main and alternate markets: list it once, at its better price (Nov 3).
    const best=new Map();for(const x of list.filter(x=>x.url).sort((a,b)=>dec(b.odds)-dec(a.odds))){const k=nk(x.name);if(!best.has(k))best.set(k,x)}
    return [...best.values()].map(x=>({...x,mine:mine(x.name)})).sort((a,b)=>(b.mine-a.mine)||dec(b.odds)-dec(a.odds));
  }

  const noBooksNote=(pm,app)=>!pm&&window.BTGWhere?.noSportsbooks?.()?`<p class="slip-nobooks">Sportsbooks don’t take bets in ${htmlEscape(window.BTGWhere.stateName()||'your state')}, so these only open the book.${app?' Use the purple button to bet it on a prediction app.':' This bet isn’t on a prediction app at this line.'}</p>`:'';
  const pickLinks=(places,pm,bet='',app=false)=>`${noBooksNote(pm,app)}<p class="slip-where">${pm?'Bet it on':'Bet it at'}${places[0]?`<span>${usd(wagerAmt())} ${pm?'pays':'wins'} ${usd(Math.round(wagerAmt()*(dec(places[0].odds)-(pm?0:1))))}</span>`:''}</p><div class="slip-picks">${places.slice(0,5).map((o,i)=>`<a class="slip-pick${i===0?' best':''}" href="${htmlEscape(o.url)}" target="_blank" rel="noopener sponsored" data-book="${htmlEscape(normalizeBookName(o.name))}" data-bet="${htmlEscape(bet)}" data-app="${htmlEscape(o.name)}" data-deep="${o.deep?1:0}"><span>${htmlEscape(o.name)}${o.mine?' <em>your book</em>':''}</span><b>${pm?`${Math.round(100/dec(o.odds))}%`:htmlEscape(formatOdds(o.odds))}</b><i>${o.deep?'Bet ›':'Open ›'}</i></a>`).join('')}</div>`;
  const openLink=book=>{const url=sportsbookDestination(book);return url?`<a class="slip-open" href="${htmlEscape(url)}" target="_blank" rel="noopener sponsored">Open ${htmlEscape(book)}</a>`:''};
  // iPhone home-screen app: links open in a browser panel that loads the
  // book's website, never its app. Hand the tap to Safari (/go), where one
  // more tap opens the app with the bet in its slip. Older iPhones that
  // can't switch to Safari open the link as before.
  const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1),iosHome=()=>isIOS()&&(window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true);
  document.addEventListener('click',e=>{
    const a=e.target.closest?.('a.slip-pick,a.slip-step');if(!a)return;
    // No bet link at this book (Fanatics, say): copy the bet to paste in its search.
    if(a.dataset.deep==='0'&&a.dataset.bet){try{navigator.clipboard?.writeText(a.dataset.bet)?.catch?.(()=>{});slipToast(`${icon('check')} Copied “${htmlEscape(a.dataset.bet)}”: paste it in the ${htmlEscape(a.dataset.app||'book')} search`)}catch{}window.btgCount?.('slip:copy')}
    let left=false;const away=()=>{left=true};
    // Novig: its web links never open the app; on iPhone its novigapp://
    // link opens the app on the bet (the website if the app isn't there).
    if(/(^|\.)novig\.com$/.test(a.hostname)&&isIOS()){e.preventDefault();window.btgCount?.('go:novig');document.addEventListener('visibilitychange',away,{once:true});
      location.href=`novigapp://${a.pathname.replace(/^\//,'')}${a.search}`;
      setTimeout(()=>{document.removeEventListener('visibilitychange',away);if(!left&&document.visibilityState==='visible')window.open(a.href,'_blank','noopener')},1500);return}
    if(!iosHome())return;
    e.preventDefault();window.btgCount?.('go:safari');
    const q=new URLSearchParams({u:a.href,b:a.dataset.app||'',t:a.dataset.bet||''});
    document.addEventListener('visibilitychange',away,{once:true});
    location.href=`x-safari-https://${location.host}/go?${q}`;
    setTimeout(()=>{document.removeEventListener('visibilitychange',away);if(!left&&document.visibilityState==='visible')window.open(a.href,'_blank','noopener')},1500);
  },true);
  // A sportsbook bet can move to a prediction app: the same player, side and
  // line at an app open in the visitor's state (best price first). For
  // someone in a state without sportsbooks (California), it's the way to bet it.
  function appOptions(leg){
    const rows=linkRows(leg),seen=new Map();
    for(const x of rows||[])if(APPS.has(x[0])&&Number(x[5])>-1900){const o=Number(x[5]);if(!seen.has(x[1])||dec(o)>dec(seen.get(x[1])))seen.set(x[1],o)}
    const hit=window.BTGPmBoard?.hit?.({...leg.p,side:leg.side});if(hit&&!seen.has(hit.exchange))seen.set(hit.exchange,Number(hit.odds));
    return [...seen].map(([exchange,odds])=>({exchange,odds})).sort((a,b)=>dec(b.odds)-dec(a.odds));
  }
  const toPmButton=(a,kind,n)=>`<button type="button" class="slip-topm${window.BTGWhere?.noSportsbooks?.()?' main':''}" data-topm="${kind}">${kind==='all'?`Bet this parlay on ${htmlEscape(a.exchange)} instead`:'Bet it on a prediction app instead'}<b>${htmlEscape(a.exchange)} ${Math.round(100/(kind==='all'?a.d:dec(a.odds)))}% ›</b></button>`;
  function moveToApp(legs,exchange){
    for(const leg of legs){const a=appOptions(leg).find(x=>x.exchange===exchange);if(!a)continue;leg.pm={exchange,odds:a.odds};leg.odds=a.odds}
    renderSlip();window.btgCount?.('slip:topm');
    try{slipToast(`${icon('check')} Moved to ${htmlEscape(exchange)} · now in prediction app prices`)}catch{}
  }
  function paintLegs(){
    $$('#slipLegs .slip-leg').forEach(el=>{
      el.querySelector('.slip-book')?.remove();
      const leg=state.slip[Number(el.querySelector('[data-remove-slip]')?.dataset.removeSlip)];if(!leg||leg.unavailable||leg.changed)return;
      const places=placesFor(leg),apps=leg.pm?[]:appOptions(leg);if(!places.length&&!apps.length)return;
      const row=document.createElement('div');row.className='slip-book slip-places';row.innerHTML=(apps.length?toPmButton(apps[0],'leg'):'')+(places.length?pickLinks(places,Boolean(leg.pm),`${leg.p.player} ${leg.p.binary?(leg.side==='Over'?'Yes':'No'):`${leg.side} ${leg.p.line}`} ${leg.p.market||''}`.trim(),apps.length>0):'');
      row.querySelectorAll('[data-book]').forEach(a=>a.addEventListener('click',()=>window.btgCount?.('book:'+a.dataset.book)));
      row.querySelector('[data-topm]')?.addEventListener('click',()=>{moveToApp([leg],apps[0].exchange)});
      el.append(row);
    });
  }
  // A parlay only pays at a book that offers every leg, so price it per book.
  // Parlay tab: where the whole parlay pays most. A book's row opens to one
  // button per leg; each tap adds that leg to the book's own slip, where the
  // legs are placed together as a parlay.
  // Novig's app takes several bets in one link: events/<id>,<id>/<partner>/<amount>
  // (its link table splits the first part on commas). One tap loads the parlay.
  // One link for the whole parlay, where the book's or app's link can hold
  // several bets: Novig (its app splits events/<id>,<id>/<partner>/<amount>
  // on commas), DraftKings (?outcomes=<id>+<id>) and FanDuel
  // (addToBetslip?marketId[0]=…&selectionId[0]=…). DraftKings and FanDuel
  // formats aren't confirmed on a phone yet.
  function oneLink(v){
    if(!v.legs.every(x=>x.deep))return null;
    const urls=v.legs.map(x=>{try{return new URL(x.url)}catch{return null}});if(urls.some(u=>!u))return null;
    const name=normalizeBookName(v.name),host=re=>urls.every(u=>re.test(u.hostname));
    if(name==='novig'&&host(/(^|\.)novig\.com$/)){
      const parts=urls.map(u=>u.pathname.match(/^\/events\/([^/]+)\/([^/]+)\/([^/]+)$/));if(parts.some(m=>!m))return null;
      const wager=Math.max(0,Number(String($('#wager')?.value||'').replace(/[^0-9.]/g,''))||0)||parts[0][3];
      return `https://novig.com/events/${parts.map(m=>m[1]).join(',')}/${parts[0][2]}/${encodeURIComponent(wager)}`;
    }
    if(name==='draftkings'&&host(/^sportsbook\.draftkings\.com$/)){
      const ids=urls.map(u=>u.searchParams.get('outcomes'));if(ids.some(x=>!x))return null;
      return `https://sportsbook.draftkings.com/?outcomes=${ids.map(encodeURIComponent).join('+')}`;
    }
    if(name==='fanduel'&&host(/^sportsbook\.fanduel\.com$/)){
      const sel=urls.map(u=>[u.searchParams.get('marketId'),u.searchParams.get('selectionId')]);if(sel.some(([m,x])=>!m||!x))return null;
      return `https://sportsbook.fanduel.com/addToBetslip?${sel.map(([m,x],k)=>`marketId[${k}]=${encodeURIComponent(m)}&selectionId[${k}]=${encodeURIComponent(x)}`).join('&')}`;
    }
    return null;
  }
  function paintBooks(){
    const summary=$('#parlaySummary');if(!summary)return;
    let box=$('#slipBooks');if(!box){box=document.createElement('div');box.id='slipBooks';box.className='slip-books';($('#shareParlay')||summary.lastChild).before(box)}
    const legs=state.slip;if(legs.length<2||legs.some(l=>l.unavailable||l.changed)){box.hidden=true;return}
    const wager=Math.max(0,Number(String($('#wager')?.value||'').replace(/[^0-9.]/g,''))||0),same=new Set(legs.map(l=>l.p.eventID)).size<legs.length;
    const pm=legs.some(l=>l.pm);
    // Every leg on one app: the whole parlay can move there in one tap.
    let allApp=null;if(!pm){const opts=legs.map(appOptions),names=opts[0].map(a=>a.exchange).filter(n=>opts.every(o=>o.some(a=>a.exchange===n)));
      allApp=names.map(n=>({exchange:n,d:opts.reduce((d,o)=>d*dec(o.find(a=>a.exchange===n).odds),1)})).sort((a,b)=>b.d-a.d)[0]||null}
    const allBtn=()=>{if(!allApp)return;box.insertAdjacentHTML('afterbegin',toPmButton(allApp,'all'));box.querySelector('[data-topm="all"]').onclick=()=>moveToApp(legs,allApp.exchange)};
    if(pm&&!legs.every(l=>l.pm)){box.hidden=false;box.innerHTML='<p class="slip-books-none">These legs mix a prediction app and sportsbooks, and a parlay has to be on one. Bet them as singles, or keep the legs from one place.</p>';return}
    // Every place that has every leg, with that leg's price and link there.
    const places=new Map();
    legs.forEach((leg,i)=>placesFor(leg).forEach(x=>{const k=normalizeBookName(x.name);if(!places.has(k))places.set(k,{name:x.name,mine:x.mine,legs:[]});places.get(k).legs[i]=x}));
    const full=[...places.values()].filter(v=>legs.every((_,i)=>v.legs[i])).map(v=>({...v,d:v.legs.reduce((d,x)=>d*dec(x.odds),1)})).sort((a,b)=>(b.mine-a.mine)||b.d-a.d);
    if(!full.length){box.hidden=false;box.innerHTML=`<p class="slip-books-none">No single ${pm?'app':'book'} lists every leg at these lines. Try fewer legs.</p>`;allBtn();return}
    const legName=l=>`${l.p.player} ${l.p.binary?(l.side==='Over'?'Yes':'No'):`${l.side} ${l.p.line}`}`;
    box.hidden=false;
    box.innerHTML=`<div class="slip-books-head"><span>Bet this parlay at</span><small>${wager?`${usd(wager)} ${pm?'pays':'wins'}`:'Odds'}</small></div>${full.slice(0,5).map((v,i)=>`<details class="slip-pbook${i===0?' best':''}"${i===0?' open':''}><summary><span>${htmlEscape(v.name)}${v.mine?' <em>your book</em>':''}</span><b>${pm?`${Math.round(100/v.d)}%`:htmlEscape(formatOdds(amer(v.d)))}${wager?` · ${usd(Math.round(wager*(v.d-(pm?0:1))))}`:''}</b><i aria-hidden="true">›</i></summary>
      <div class="slip-steps">${(()=>{const all=oneLink(v),home=pm?window.BTGApps?.link?.(v.name):sportsbookDestination(v.name),url=all||home;return url?`<a class="slip-step slip-all" href="${htmlEscape(url)}" target="_blank" rel="noopener sponsored" data-book="${htmlEscape(normalizeBookName(v.name))}" data-bet="${htmlEscape(`${legs.length}-leg parlay`)}" data-app="${htmlEscape(v.name)}"><span>${icon('layers')}</span><strong>${all?`Load all ${legs.length} legs into ${htmlEscape(v.name)}`:`Open ${htmlEscape(v.name)}`}</strong><i>${all?'Bet ›':'Open ›'}</i></a>`:''})()}
      <small>${oneLink(v)?`One tap puts every leg in your ${htmlEscape(v.name)} slip with your amount. Check it there and place it as a parlay.`:`${htmlEscape(v.name)} can’t take a whole parlay from a link yet. Open it and add the ${legs.length} legs to one parlay there.`}${pm?' The app’s parlay price can differ a little after its fee.':''}</small></div></details>`).join('')}${same?'<small>Same-game legs: books price these lower than the multiplied odds.</small>':''}`;
    allBtn();
    box.querySelectorAll('[data-book]').forEach(a=>a.addEventListener('click',()=>{a.classList.add('done');window.btgCount?.('book:'+a.dataset.book)}));
  }
  // Two or more legs: a Parlay tab and a Bet singles tab. A premade parlay
  // opens on Parlay; legs added one at a time open on Bet singles.
  function paintTabs(){
    const slip=$('#slip'),legsBox=$('#slipLegs');if(!slip||!legsBox)return;
    let tabs=$('#slipTabs');if(!tabs){tabs=document.createElement('div');tabs.id='slipTabs';tabs.className='slip-tabs';tabs.setAttribute('role','tablist');legsBox.before(tabs)}
    const many=state.slip.length>1;if(!state.slip.length)state.slipMode=null;
    const mode=many?(state.slipMode||'singles'):'single';
    // The wager box starts at the default for what's on screen: the parlay bet
    // on the Parlay tab, the regular bet otherwise (an amount typed stays until the tab changes).
    const kind=mode==='parlay'?'parlay':'single',w=$('#wager');
    if(w&&slip.dataset.wagerKind&&slip.dataset.wagerKind!==kind){w.value=String(kind==='parlay'?parlayStake():wagerStake());w.dispatchEvent(new Event('input',{bubbles:true}))}
    slip.dataset.wagerKind=kind;
    tabs.hidden=!many;slip.classList.toggle('mode-parlay',mode==='parlay');slip.classList.toggle('mode-singles',mode==='singles');
    if(many){tabs.innerHTML=`<button type="button" role="tab" aria-selected="${mode==='parlay'}" data-slip-mode="parlay">Parlay <small>${state.slip.length} legs</small></button><button type="button" role="tab" aria-selected="${mode==='singles'}" data-slip-mode="singles">Bet singles <small>${state.slip.length} bets</small></button>`;
      tabs.querySelectorAll('[data-slip-mode]').forEach(b=>b.onclick=()=>{state.slipMode=b.dataset.slipMode;renderSlip()})}
  }

  function paintPartner(){
    const summary=$('#parlaySummary');if(!summary)return;
    let row=$('#slipPartner');const offer=window.BTGApps?.offer?.('Novig');
    if(!offer?.code){if(row)row.hidden=true;return}
    if(!row){row=document.createElement('p');row.id='slipPartner';row.className='slip-partner';$('#slipBooks')?.after(row)}
    row.hidden=!state.slip.length;
    row.innerHTML=`Prefer a prediction app? Novig code <b>${htmlEscape(offer.code)}</b>${offer.offer?`: ${htmlEscape(offer.offer)}`:''}. <a href="${htmlEscape(offer.link||'https://novig.us')}" target="_blank" rel="noopener sponsored">Open Novig</a> <small class="slip-disclose">We earn a commission if you sign up. It never changes our picks.</small>`;
  }
  // This week's official singles still to play, matched to live props.
  function weekPicks(){
    const rows=window.BTGOfficialRows?.()||[],now=Date.now();
    return rows.filter(r=>r.kind!=='parlay'&&!r.result&&Date.parse(r.game_time)>now).map(r=>{
      let legs=[];try{legs=JSON.parse(r.legs_json||'[]')}catch{}const game=r.game_id||legs[0]?.gameId,kick=Date.parse(r.game_time);
      // Same game by id; older rows without one match on kickoff time.
      const same=props.filter(q=>q.player===r.player&&q.market===r.market&&(game?q.eventID===game:Math.abs(Date.parse(q.startsAt)-kick)<3*3600000));
      const p=same.find(q=>q.line===Number(r.line))||same[0];return p?{p,side:r.side}:null;
    }).filter(Boolean);
  }
  function addPicks(){
    const list=weekPicks();let added=0;
    for(const {p,side} of list){const key=slipSelectionKey(p,side);if(state.slip.some(x=>x.key===key))continue;if(state.slip.length>=preferences.maxParlayLegs)break;state.slip=state.slip.filter(x=>savedPropKey(x.p)!==savedPropKey(p));state.slip.push({key,p,side,odds:side==='Over'?p.over:p.under});added++}
    window.btgCount?.('slip:addpicks');render();
    if(innerWidth<=720&&typeof showMobilePage==='function')showMobilePage('slip',true);
    return added;
  }
  function paintAdd(){
    const n=weekPicks().length;
    const empty=$('#slipEmpty');if(empty){let b=empty.querySelector('.slip-addall');if(!b&&n){b=document.createElement('button');b.type='button';b.className='slip-addall';b.onclick=addPicks;empty.append(b)}if(b){b.hidden=!n;b.textContent=`Add this week’s ${n} pick${n===1?'':'s'}`}}
    const head=document.querySelector('#officialNow .on-head');if(head){let b=head.querySelector('.on-addall');if(!b&&n){b=document.createElement('button');b.type='button';b.className='on-addall';b.onclick=addPicks;head.append(b)}if(b){b.hidden=!n;b.textContent='＋ Add all to slip'}}
  }
  const base=renderSlip;
  renderSlip=function(){base.apply(this,arguments);try{paintTabs();paintLegs();paintBooks();paintPartner();paintAdd()}catch(error){console.warn('slip helper',error)}};
  $('#wager')?.addEventListener('input',()=>{try{paintLegs();paintBooks()}catch{}});
  $('#wager')?.addEventListener('input',()=>{try{paintBooks()}catch{}});
  window.BTGSlip={weekPicks,addPicks,paintAdd};
  setTimeout(()=>{try{paintAdd()}catch{}},2500);
})();

// The tab bar on Results and the other pages links More to /?more=1: open the sheet.
(()=>{try{if(typeof location==='undefined'||new URLSearchParams(location.search).get('more')!=='1')return;const sheet=document.getElementById('moreSheet');if(sheet?.showModal&&!sheet.open)setTimeout(()=>sheet.showModal(),300);const url=new URL(location.href);url.searchParams.delete('more');history.replaceState(history.state,'',url)}catch{}})();
// Audit 2 on home: the board opens collapsed (six props, no tab rows) with a
// "Browse every prop" button; an empty picks week sells the alerts instead
// of a blank box; the engine line sits under the record.
(()=>{
  if(typeof document.getElementById!=='function'||!document.getElementById('propList'))return;
  // Nov 3 redesign: no preview cards; the board opens from one button (a player
  // search or filter shows its results straight away).
  const body=document.body,list=document.getElementById('propList'),filtered=()=>{const c=document.getElementById('playerFilterClear');return Boolean(c&&!c.hidden)||Boolean(typeof selectedPlayer!=='undefined'&&selectedPlayer)};
  body.classList.add('board-collapsed');
  // "See all" sits in the board's heading row, beside the title.
  const btn=document.createElement('button');btn.type='button';btn.className='board-browse';btn.id='boardBrowse';
  (document.getElementById('propsSection')||list).append(btn);
  function paint(){
    const cards=[...list.querySelectorAll(':scope>.prop-card')];
    const SHOW=filtered()?99:0;cards.forEach((c,i)=>c.classList.toggle('board-extra',i>=SHOW));body.classList.toggle('board-shut',body.classList.contains('board-collapsed')&&!SHOW);
    const total=Math.max(cards.length,Number(typeof visiblePropTotal!=='undefined'?visiblePropTotal:0)||0);
    // Until someone opens the board only tonight's props are loaded (Nov 5): no count, never hidden for it.
    const all=typeof parlayUniverseReady==='undefined'||parlayUniverseReady;
    btn.hidden=!body.classList.contains('board-collapsed')||(all&&total<=SHOW);
    btn.innerHTML=`<b>Browse all ${all&&total?`${total} `:''}props</b><small>Every prop tonight, priced against the market</small><span class="bb-go" aria-hidden="true">›</span>`;btn.setAttribute('aria-label',all&&total?`Browse every prop (${total})`:'Browse every prop');
  }
  btn.onclick=()=>{body.classList.remove('board-collapsed','board-shut');btn.hidden=true;window.btgCount?.('board:browse')};
  if(typeof MutationObserver==='function')new MutationObserver(paint).observe(list,{childList:true});
  paint();
  // Engine line under the record.
  const engine=document.getElementById('engineStatus'),hero=document.getElementById('heroBanner');
  if(engine&&hero&&innerWidth<=1179)hero.after(engine);
  // Empty week: the alerts pitch replaces the empty box (and the separate alerts bar).
  const picks=document.getElementById('officialNowList');
  function empty(){
    const box=picks?.querySelector(':scope>.on-empty');body.classList.toggle('picks-empty',Boolean(box));
    if(!box||box.dataset.pitch)return;box.dataset.pitch='1';
    const s=window.BTG_SEASON,NBAv=document.documentElement.dataset.league==='NBA';
    const rec=s&&s.wins+s.losses>=5?`Season ${window.btgRecordText(s)}. `:'';
    box.classList.add('on-pitch');
    const preNba=NBAv&&Date.now()<Date.parse('2026-10-20T14:00:00Z');
    box.innerHTML=`<strong>${preNba?'NBA picks start opening night, Tue Oct 20.':NBAv?'No NBA picks yet tonight.':'No picks yet this week.'}</strong><span>${htmlEscape(rec)}${preNba?'Same rules as our football picks: posted only when a price beats the market, every pick graded in public.':NBAv?'They post as soon as a price qualifies, often the day before.':'Picks usually post Wednesday to Saturday, the moment a price qualifies.'}<em class="on-pitch-on"> Your alerts are on.</em></span>`;
    box.querySelector('.on-pitch-email')?.addEventListener('click',()=>{window.btgCount?.('email:pitch');window.BTGEmailSub?.open('pitch')});
    box.querySelector('.on-pitch-btn')?.addEventListener('click',()=>{window.btgCount?.('empty:alerts');(document.querySelector('[data-alerts-banner]')||document.querySelector('[data-alerts-toggle]'))?.click()});
  }
  if(picks&&typeof MutationObserver==='function'){new MutationObserver(empty).observe(picks,{childList:true});empty()}
})();
// From the weekly pages' "Turn on alerts" (/?alerts=1): bring the alerts bar
// back (even if dismissed) and point at it; the tap itself turns them on.
(()=>{try{
  if(typeof location==='undefined'||new URLSearchParams(location.search).get('alerts')!=='1')return;
  const url=new URL(location.href);url.searchParams.delete('alerts');history.replaceState(history.state,'',url);
  setTimeout(()=>{
    if(document.documentElement.classList.contains('alerts-on'))return;
    const bar=document.getElementById('alertsHero');
    if(bar){bar.hidden=false;document.body.classList.remove('picks-empty');bar.classList.add('alerts-hero-pulse');bar.scrollIntoView({block:'center',behavior:'smooth'});window.btgCount?.('alerts:fromweek')}
    else document.querySelector('[data-alerts-toggle]')?.focus();
  },600);
}catch{}})();

// Prediction view: the board lists only props with a prediction-app price
// (window.BTGPmBoard), the same set the tab counts use.
(()=>{if(typeof visibleProps!=='function')return;const base=visibleProps;visibleProps=function(){const list=base.apply(this,arguments);return window.BTGPmBoard?.active?.()?list.filter(p=>window.BTGPmBoard.has(p)):list}})();

// Prediction view with nothing on the board: say why (prices load about two
// days before each game) instead of "No props match these filters".
(()=>{if(typeof render!=='function'||typeof document.getElementById!=='function')return;const base=render;
  render=function(){const out=base.apply(this,arguments);try{const box=document.getElementById('emptyState');if(!box)return out;
    if(!box.dataset.plain)box.dataset.plain=box.innerHTML;
    const pm=window.BTGPmBoard?.active?.(),empty=!box.hidden;
    // NBA prediction view: the board shows once any NBA game has app prices
    // (they load per game); until then its filters would only show an empty list.
    const nbaPm=pm&&typeof LEAGUE!=='undefined'&&LEAGUE==='NBA';document.body.classList.toggle('nba-pm-empty',nbaPm&&!(typeof props!=='undefined'&&props.some(p=>p.sport==='NBA'&&window.BTGPmBoard.has(p))));
    const preNba=typeof LEAGUE!=='undefined'&&LEAGUE==='NBA'&&Date.now()<Date.parse('2026-10-20T14:00:00Z');
    if(empty&&preNba&&!(typeof props!=='undefined'&&props.length)){box.innerHTML='<strong>NBA props open before opening night, Tue Oct 20.</strong><span>Sportsbooks post player props about a day before tip-off.</span>'}
    else if(pm&&empty){const soon=(typeof props!=='undefined'?props:[]).filter(p=>p.sport===state.boardSport&&Date.parse(p.startsAt)>Date.now()).map(p=>Date.parse(p.startsAt)).sort((a,b)=>a-b)[0];
      const ahead=(typeof LEAGUE!=='undefined'&&LEAGUE==='NBA'?36:96)*3600000;box.innerHTML=`<strong>No prediction app prices for these props yet.</strong><span>We load prediction app prices ${ahead<96*3600000?'about a day and a half':'about 4 days'} before each game${soon&&soon-Date.now()>ahead?`; the next game’s load ${new Date(soon-ahead).toLocaleDateString([],{weekday:'long'})}`:''}, and the apps don’t list every prop. Switch to Sportsbook to see every prop now.</span>`}
    else if(box.innerHTML!==box.dataset.plain)box.innerHTML=box.dataset.plain}catch{}return out};
  window.render=render})();

// One name for the board in every view (NFL or NBA, sportsbook or prediction
// apps). A player search, movement and the Good value filter keep their own titles.
(()=>{
  const BOARD_TITLES=new Set(['Top props this week','Top props today','Today’s closest calls','This week’s closest calls','No one’s earned a Bet This Guy yet']);
  const base=render;
  render=function(...args){const out=base.apply(this,args);const t=typeof document.getElementById==='function'?document.getElementById('viewTitle'):null;if(t&&BOARD_TITLES.has(t.textContent))t.textContent='More props';return out};
  window.render=render;
  // Nov 5 (Tim, faster first load): while the board is collapsed, renders that
  // land close together (one per data arrival at load: 7 on an NFL day, about
  // 0.9s on a slow phone) run once, 300ms after the last. Opening the board,
  // a player filter or any other page renders straight away.
  {const full=render;let timer=null;
   render=function(...args){
     const idle=document.body?.classList?.contains('board-collapsed')&&!(typeof selectedPlayer!=='undefined'&&selectedPlayer)&&(innerWidth>720||document.body.dataset.mobilePage==='props');
     clearTimeout(timer);timer=null;
     if(!idle)return full.apply(this,args);
     timer=setTimeout(()=>{timer=null;full()},300);
   };
   window.render=render;
   if(typeof document.getElementById==='function')document.getElementById('boardBrowse')?.addEventListener('click',()=>{if(timer){clearTimeout(timer);timer=null;full()}});}
})();

// Speed (Oct 25). The other league's page is fetched in the background
// (speculation rules prefetch: HTML only, no scripts run), so a switch skips the
// server wait in browsers that support it. And real load times, as anonymous
// daily counts by bucket: how long until the picks show (perf:picks:*) and, after
// a league switch, from the tap (perf:switch:*).
(()=>{
  if(typeof document.createElement!=='function'||typeof performance==='undefined')return;
  try{if(HTMLScriptElement.supports?.('speculationrules')&&typeof LEAGUE!=='undefined'){const other=LEAGUE==='NBA'?'NFL':'NBA',u=new URL(location.href);u.searchParams.set('league',other);u.hash='';
    const rules=document.createElement('script');rules.type='speculationrules';rules.textContent=JSON.stringify({prefetch:[{urls:[u.pathname+u.search],eagerness:'eager'}]});document.head.appendChild(rules)}}catch{}
  const bucket=ms=>ms<1000?'<1s':ms<2000?'1-2s':ms<4000?'2-4s':'4s+';
  let switchAt=0;try{switchAt=Number(sessionStorage.getItem('btg-switch-at'))||0;sessionStorage.removeItem('btg-switch-at')}catch{}
  const start=Date.now();
  const check=()=>{const shown=[...document.querySelectorAll('#officialNowList,#pmPicksList')].some(el=>el.children.length&&!el.closest('[hidden]'));
    if(shown){window.btgCount?.(`perf:picks:${bucket(performance.now())}`);if(switchAt&&Date.now()-switchAt<60000)window.btgCount?.(`perf:switch:${bucket(Date.now()-switchAt)}`);return}
    if(Date.now()-start<20000)setTimeout(check,100)};
  if(!document.prerendering)check();
})();

// Quick bet amounts under the slip's wager (Nov 3 redesign).
(()=>{if(typeof document.getElementById!=='function')return;const box=document.getElementById('stakeChips'),w=document.getElementById('wager');if(!box||!w)return;
  const mark=()=>box.querySelectorAll('[data-stake]').forEach(b=>b.classList.toggle('on',Number(b.dataset.stake)===Number(String(w.value).replace(/[^0-9.]/g,''))));
  box.addEventListener('click',e=>{const b=e.target.closest('[data-stake]');if(!b)return;w.value=b.dataset.stake;w.dispatchEvent(new Event('input',{bubbles:true}));w.dispatchEvent(new Event('change',{bubbles:true}));mark();window.btgCount?.('slip:stake-chip')});
  w.addEventListener('input',mark);mark()})();

// Phone slip bar (Nov 3 redesign): with picks in the slip, a bar above the
// bottom menu shows the count and opens the slip.
(()=>{if(typeof document.getElementById!=='function'||typeof renderSlip!=='function')return;
  const bar=document.createElement('button');bar.type='button';bar.id='slipBar';bar.className='slip-bar';bar.hidden=true;document.body.appendChild(bar);
  bar.onclick=()=>{window.btgCount?.('slip:bar');document.querySelector('.mobile-nav [data-page-link="slip"]')?.click()};
  const paint=()=>{const n=Array.isArray(state?.slip)?state.slip.length:0,page=document.body.dataset.mobilePage||'props';
    bar.hidden=!n||page==='slip'||innerWidth>720;if(bar.hidden)return;
    const names=state.slip.slice(0,2).map(x=>String(x.player||'').split(' ').slice(-1)[0]).filter(Boolean).join(', ');
    bar.innerHTML=`<span><b>Slip · ${n} pick${n===1?'':'s'}</b>${names?` · ${htmlEscape(names)}${n>2?'…':''}`:''}</span><span class="sb-go">${n>1?'Bet them':'Bet it'} ›</span>`};
  const base=renderSlip;renderSlip=function(){const out=base.apply(this,arguments);try{paint()}catch{}return out};
  addEventListener('resize',paint);if(typeof MutationObserver==='function')new MutationObserver(paint).observe(document.body,{attributes:true,attributeFilter:['data-mobile-page']});
  setTimeout(paint,800)})();

// Settings: one-tap bet amounts under Default bet and Default parlay bet (Nov 3 redesign).
(()=>{if(typeof document.getElementById!=='function')return;
  for(const [id,amounts] of [['typicalWager',[25,50,100,250]],['parlayWager',[10,25,50,100]]]){const input=document.getElementById(id);if(!input)continue;
    const host=input.closest('.st-row')||input.parentElement,box=document.createElement('div');box.className='st-chips';box.setAttribute('role','group');box.setAttribute('aria-label','Quick amounts');
    box.innerHTML=amounts.map(v=>`<button type="button" data-v="${v}">$${v}</button>`).join('');host.after(box);
    const mark=()=>box.querySelectorAll('button').forEach(b=>b.classList.toggle('on',Number(b.dataset.v)===Number(input.value||input.placeholder)));
    box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;input.value=b.dataset.v;input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));mark()});
    input.addEventListener('input',mark);document.getElementById('settingsDialog')?.addEventListener('toggle',mark);setTimeout(mark,1000)}})();

// My bets (Nov 3 redesign): "I bet this" on a pick saves it on this device at
// the default bet; results fill in from our graded record. More > My bets.
(()=>{if(typeof document.getElementById!=='function')return;
  const KEY='btg-mybets',load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v:[]}catch{return []}},save=list=>{try{localStorage.setItem(KEY,JSON.stringify(list.slice(-300)))}catch{}};
  const dec=o=>{o=Number(o);return o>0?1+o/100:o<0?1+100/-o:null},am=o=>{o=Number(o);return o>0?`+${o}`:`−${Math.abs(o)}`},mny=v=>window.btgMoney?window.btgMoney(v):`$${Math.round(v)}`;
  const rows=()=>[...(Array.isArray(window.BTG_HOME)?window.BTG_HOME:[]),...(Array.isArray(window.BTG_REC_ROWS)?window.BTG_REC_ROWS:[])];
  const resultOf=b=>{if(b.result)return b.result;const r=rows().find(x=>x.id===b.pickId);return r&&['won','lost','push'].includes(r.result)?r.result:null};
  const net=b=>{const res=resultOf(b),d=dec(b.odds);return res==='won'&&d?b.stake*(d-1):res==='lost'?-b.stake:0};
  const legsOf=r=>{try{return JSON.parse(r.legs_json||'[]')}catch{return []}};
  function add(r){const list=load();if(list.some(b=>b.pickId===r.id))return;const parlay=r.kind==='parlay',l=legsOf(r)[0]||{};
    const stake=parlay?Math.max(1,Number(preferences?.parlayWager)||25):Math.max(1,typeof wagerStake==='function'?wagerStake():100);
    const entry={id:`b${Date.now()}`,pickId:r.id,parlay,player:parlay?legsOf(r).map(x=>String(x.player||'').split(' ').slice(-1)[0]).join(' + ')+' parlay':r.player,bet:parlay?`${legsOf(r).length} legs`:`${r.side} ${r.line} ${String(r.market||'').toLowerCase()}`,odds:Number(parlay?r.combined_odds:r.odds),book:l.book||'',stake,at:Date.now(),game:r.game_time||''};list.push(entry);save(list);
    // Signed in: the account's tracker keeps it (and grades it) on every device.
    if(window.BTGAuth?.isSignedIn?.()&&!parlay)window.BTGAuth.trackParlay?.({wager:stake,source:'board',legs:[{player:r.player,market:r.market,side:r.side,line:Number(r.line),odds:Number(r.odds),eventId:l.gameId||r.event_id||'',team:l.team||'',gameStart:r.game_time||''}]}).then(res=>{const id=res?.bet?.id;if(id){save(load().map(b=>b.id===entry.id?{...b,serverId:id}:b))}}).catch(()=>{});
    followAsk(r);
    window.btgCount?.('mybets:add');if(typeof slipToast==='function')slipToast(`${icon('check')} Tracking in My bets · $${stake} at ${am(parlay?r.combined_odds:r.odds)}`)}
  const has=id=>load().some(b=>b.pickId===id);
  const dlg=document.getElementById('myBetsDialog'),body=document.getElementById('myBetsBody');
  let server=[];
  const fromServer=b=>({id:'s'+b.id,serverId:b.id,player:b.title||'Tracked bet',bet:'',odds:Number(b.american_odds),book:b.sportsbook||'',stake:Math.round(Number(b.stake_cents)/100),at:Date.parse(b.created_at)||0,result:['won','lost','push'].includes(b.result)?b.result:null,server:true});
  function render(){const local=load(),ids=new Set(local.map(b=>b.serverId).filter(Boolean)),list=[...local,...server.filter(b=>!ids.has(b.id)).map(fromServer)].sort((a,b)=>b.at-a.at);
    for(const b of list){const r=resultOf(b);if(r&&!b.result)b.result=r}save(list);
    const done=list.filter(b=>b.result),w=done.filter(b=>b.result==='won').length,l=done.filter(b=>b.result==='lost').length,profit=done.reduce((t,b)=>t+net(b),0);
    let compare='';if(list.length){const since=Math.min(...list.map(b=>b.at)),ours=rows().filter(x=>/^official\|/.test(x.id||'')&&['won','lost','push'].includes(x.result)&&Date.parse(x.posted_at||x.game_time||'')>=since-86400000);
      const seen=new Set(),uniq=ours.filter(x=>!seen.has(x.id)&&seen.add(x.id));
      if(uniq.length){const all=uniq.reduce((t,x)=>{const d=dec(x.kind==='parlay'?x.combined_odds:x.odds),s=x.kind==='parlay'?25:100;return t+(x.result==='won'&&d?s*(d-1):x.result==='lost'?-s:0)},0),followed=uniq.filter(x=>list.some(b=>b.pickId===x.id)).length;
        compare=`<p class="mb-compare">You tracked ${followed} of our ${uniq.length} graded picks since you started. Betting all of them would have made <b class="${all>=0?'pos':'neg'}">${mny(all)}</b> (singles $100, parlays $25).</p>`}}
    body.innerHTML=list.length?`<div class="mb-kpis"><div><b class="${profit>=0?'pos':'neg'}">${mny(profit)}</b><span>your profit · ${done.length} graded</span></div><div><b>${w}–${l}</b><span>won–lost${list.length>done.length?` · ${list.length-done.length} open`:''}</span></div></div>${compare}
      <div class="mb-list">${list.map(b=>{const r=b.result,n=net(b),rec=!r&&b.pickId?[...rows(),...(window.BTGOfficialRows?.()||[])].find(x=>x.id===b.pickId):null,lv=rec?window.BTGLiveBlock?.(rec):null;return `<div class="mb-row${lv?' mb-live-row':''}" data-id="${htmlEscape(b.id)}"><div class="mb-t"><b>${htmlEscape(b.player)}</b><span>${htmlEscape(b.bet)}${b.book?` · ${htmlEscape(b.book)}`:''} · $<input class="mb-stake" type="number" inputmode="decimal" min="1" value="${b.stake}" aria-label="Amount bet"> at ${am(b.odds)}</span></div><div class="mb-m ${r==='won'?'pos':r==='lost'?'neg':''}">${r?mny(n):'Open'}<small>${r==='won'?'Won':r==='lost'?'Lost':r==='push'?'Push':'Not graded yet'}</small></div><button type="button" class="mb-x" aria-label="Remove">×</button>${lv?`<div class="mb-live">${lv.badge}${lv.html}</div>`:''}</div>`}).join('')}</div>
      <p class="mb-fine">${window.BTGAuth?.isSignedIn?.()?'Saved to your account, on every device.':'Saved on this device. <button type="button" class="mb-signin">Sign in</button> to keep them on every device.'} Amounts are what you tell us; change any amount above.</p>`
      :`<div class="mb-empty"><b>No bets tracked yet</b><span>Tap “I bet this” on any official pick and it lands here. We grade it with the pick, so you see your own record next to ours.</span></div>`;
    body.querySelector('.mb-signin')?.addEventListener('click',()=>{dlg.close();window.BTGAuth?.open?.('signup')});
    body.querySelectorAll('.mb-row').forEach(row=>{const id=row.dataset.id;row.querySelector('.mb-x').onclick=()=>{const gone=load().find(b=>b.id===id);save(load().filter(b=>b.id!==id));if(gone?.pickId&&!load().some(b=>b.pickId===gone.pickId)){followRemote(gone.pickId,false);window.BTGAuth?.follow?.(gone.pickId,false)}render()};
      row.querySelector('.mb-stake').onchange=e=>{const v=Math.max(1,Number(e.target.value)||1);save(load().map(b=>b.id===id?{...b,stake:v}:b));render()}})}
  function open(){render();if(dlg&&!dlg.open)dlg.showModal?.();window.btgCount?.('mybets:open');if(window.BTGAuth?.isSignedIn?.())window.BTGAuth.serverBets?.().then(list=>{server=Array.isArray(list)?list:[];if(dlg?.open)render()}).catch(()=>{})}
  dlg?.querySelector('.mb-close')?.addEventListener('click',()=>dlg.close());dlg?.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  document.querySelector('[data-more-action="mybets"]')?.addEventListener('click',()=>{document.getElementById('moreSheet')?.close?.();open()});
  // Nov 24: no more "I bet this", so More > My bets shows only for someone who already saved bets.
  {const b=document.querySelector('[data-more-action="mybets"]');if(b&&!load().length)b.hidden=true}
  // Live ticks redraw My bets while it's open (not while an amount is being typed).
  (window.btgLiveHooks||=[]).push(()=>{if(dlg?.open&&!document.activeElement?.classList?.contains('mb-stake')&&dlg.querySelector('.mb-live-row'))render()});
  // After "I bet this" (Nov 5, Tim): notifications on, follow the pick; push possible here,
  // offer it once a session ("a ping when this one settles"); otherwise the email ask.
  async function followAsk(r){
    if(window.BTGAuth?.isSignedIn?.()&&/^(official|nba|pm)\|/.test(String(r.id||'')))window.BTGAuth.follow?.(r.id,true);
    let sub=null;try{sub=await window.BTGPush?.current?.()}catch{}
    if(sub){followRemote(r.id,true);return}
    let asked=false;try{asked=sessionStorage.getItem('btg-follow-ask')==='1'}catch{}
    if(asked||!/^(official|nba|pm)\|/.test(String(r.id||''))||!window.BTGPush?.possible?.()){window.BTGEmailAsk?.('mybets');return}
    try{sessionStorage.setItem('btg-follow-ask','1')}catch{}
    const el=document.createElement('div');el.className='ask-after follow-ask';el.setAttribute('role','dialog');el.setAttribute('aria-label','Get a notification when this bet settles');
    el.innerHTML='<button type="button" class="aa-x" aria-label="Close">×</button><b>Get a ping when this one settles?</b><span>One notification with the result. Turn off anytime in More.</span><button type="button" class="aa-on">Turn on notifications</button>';
    document.body.appendChild(el);window.btgCount?.('follow:ask-shown');
    el.querySelector('.aa-x').onclick=()=>{el.remove();window.btgCount?.('follow:ask-close')};
    el.querySelector('.aa-on').onclick=async()=>{const b=el.querySelector('.aa-on');b.disabled=true;b.textContent='Turning on…';
      try{const on=await window.BTGPush.on();if(on){followRemote(r.id,true);window.btgCount?.('follow:ask-on');el.innerHTML='<b>You’re set.</b><span>We’ll ping you when it settles.</span>';setTimeout(()=>el.remove(),3500);return}}catch{}
      el.remove()};
    setTimeout(()=>el.isConnected&&!el.contains(document.activeElement)&&el.remove(),25000);
  }
  // A phone with notifications on follows the pick: one push when it's graded (Nov 5, Tim).
  function followRemote(pickId,on){try{if(!pickId||!/^(official|nba|pm)\|/.test(pickId)||!navigator.serviceWorker?.ready)return;navigator.serviceWorker.ready.then(reg=>reg.pushManager?.getSubscription?.()).then(sub=>{if(!sub)return;window.btgCount?.(on?'follow:on':'follow:off');return fetch('/api/alerts/follow',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({endpoint:sub.endpoint,pickId,on})})}).catch(()=>{})}catch{}}
  window.BTGMyBets={add,has,open,render}})();

// More sheet (Nov 3 redesign): alerts open the chooser; theme is a segmented control.
(()=>{if(typeof document.getElementById!=='function')return;const sheet=document.getElementById('moreSheet');if(!sheet)return;
  sheet.querySelector('[data-more-action="alerts"]')?.addEventListener('click',()=>{sheet.close();if(window.BTGChooseAlerts)window.BTGChooseAlerts();else document.querySelector('[data-alerts-toggle]')?.click()});
  const seg=sheet.querySelector('.ms-seg'),paint=()=>{const t=typeof themeMode==='function'?themeMode():'dark';seg?.querySelectorAll('[data-ms-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.msTheme===t)))};
  seg?.addEventListener('click',e=>{const b=e.target.closest('[data-ms-theme]');if(!b||typeof setTheme!=='function')return;setTheme(b.dataset.msTheme);paint();try{paintSegments()}catch{}});
  sheet.addEventListener('toggle',paint);document.getElementById('mobileMoreBtn')?.addEventListener('click',()=>setTimeout(paint,50));paint()})();

// Email ask after an action (Nov 4, Tim): right after "+ Slip" or "I bet this",
// one short line with an email field. Once a session, and never once signed up.
(()=>{if(typeof document.getElementById!=='function')return;
  const done=()=>/\b(email-on|alerts-on)\b/.test(document.documentElement.className)||(()=>{try{return localStorage.getItem('btg-email-sub')==='1'}catch{return false}})();
  let asked=false;try{asked=sessionStorage.getItem('btg-ask-after')==='1'}catch{}
  window.BTGEmailAsk=src=>{if(asked||done()||!window.BTGEmailSub?.inline)return;asked=true;try{sessionStorage.setItem('btg-ask-after','1')}catch{}
    setTimeout(()=>{const el=document.createElement('div');el.className='ask-after';el.setAttribute('role','dialog');el.setAttribute('aria-label','Get the next pick by email');
      el.innerHTML='<button type="button" class="aa-x" aria-label="Close">×</button><b>Want the next pick the second it locks?</b><span>Free, by email. One-tap unsubscribe.</span>';
      document.body.appendChild(el);window.BTGEmailSub.inline(el,'after');el.querySelector('.aa-x').onclick=()=>{el.remove();window.btgCount?.('email:after-close')};
      window.btgCount?.('email:after-shown');setTimeout(()=>el.isConnected&&!el.contains(document.activeElement)&&el.remove(),20000)},1400)};
  const base=typeof addBetToSlip==='function'?addBetToSlip:null;
  if(base){addBetToSlip=function(){const out=base.apply(this,arguments);if(out)window.BTGEmailAsk('slip');return out}}})();

// Click tracking, pick to book (Nov 4, Tim): every tap that leaves for a
// sportsbook or app counts as book:<name>; adds and opens count as funnel:<step>.
(()=>{if(typeof document.addEventListener!=='function')return;
  const HOSTS=[['draftkings','draftkings'],['fanduel','fanduel'],['betmgm','betmgm'],['caesars','caesars'],['fanatics','fanatics'],['betrivers','betrivers'],['espnbet','espnbet'],['hardrock','hardrock'],['bet365','bet365'],['novig','novig'],['prophetx','prophetx'],['kalshi','kalshi'],['polymarket','polymarket'],['onyx','onyx'],['betopenly','betopenly']];
  const bookOf=href=>{try{const h=new URL(href,location.href).hostname.toLowerCase();if(h.endsWith('betthisguy.com'))return null;return (HOSTS.find(([k])=>h.includes(k))||[])[1]||null}catch{return null}};
  document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;const b=bookOf(a.getAttribute('href'));if(b)window.btgCount?.(`book:${b}`)},true);
  if(typeof addBetToSlip==='function'){const base=addBetToSlip;addBetToSlip=function(){const out=base.apply(this,arguments);if(out===true)window.btgCount?.('funnel:slip-add');return out}}
  if(window.BTGSheet?.open){const base=window.BTGSheet.open;window.BTGSheet.open=function(){window.btgCount?.('funnel:sheet-open');return base.apply(this,arguments)}}
  if(window.BTGMyBets?.add){const base=window.BTGMyBets.add;window.BTGMyBets.add=function(){window.btgCount?.('funnel:i-bet');return base.apply(this,arguments)}}
  // window.open to a book (deep links from the slip and sheet)
  const wo=window.open;window.open=function(url){const b=url&&bookOf(url);if(b)window.btgCount?.(`book:${b}`);return wo.apply(this,arguments)};
})();

// Slip legs in a game update with the live board (Nov 4).
(window.btgLiveHooks||=[]).push(()=>{try{if(typeof renderSlip==='function'&&(state.slip||[]).some(leg=>window.BTGLive?.legStatus?.({...leg.p,side:leg.side}))&&!document.querySelector('#slipLegs')?.contains(document.activeElement))renderSlip()}catch{}});
// Visitors from X (Nov 25, Tim: drive the Thanksgiving traffic): the bio link (utm_source=xbio),
// links in our posts (utm_source=xpost) or any x.com / t.co visit get a short block at the top of
// the home page: what we are, the closing-price record and the record, and one button to the
// email box (or phone alerts). Shown for the whole visit; counts funnel:x-landing and -tap.
(()=>{if(typeof document==='undefined'||typeof document.getElementById!=='function'||typeof location==='undefined')return;
  let fromX=false;try{const src=typeof btgSource==='function'?btgSource():null;fromX=['src:xbio','src:xpost','src:x'].includes(src)||sessionStorage.getItem('btg-from-x')==='1';if(fromX)sessionStorage.setItem('btg-from-x','1')}catch{}
  const hero=document.getElementById('heroBanner');if(!fromX||!hero||document.getElementById('xWelcome'))return;
  const box=document.createElement('section');box.id='xWelcome';box.className='x-welcome';box.setAttribute('aria-label','Welcome from X');
  const league=typeof LEAGUE!=='undefined'&&LEAGUE==='NBA'?'NBA':'NFL';
  box.innerHTML=`<p class="xw-eye">WELCOME FROM X</p><h2 class="xw-title">Locked before the game. Graded in public.</h2><div class="xw-chips" data-xw-chips></div><p class="xw-sub">Every pick posts the second it locks, with the price and the sportsbook. Losses included.</p><button type="button" class="xw-btn" data-xw-go>Get every pick the second it locks</button>`;
  hero.prepend(box);window.btgCount?.('funnel:x-landing');
  const paint=s=>{const el=box.querySelector('[data-xw-chips]');if(!el||!s)return;const chips=[];
    if(Number(s.tracked)>=20)chips.push(`<span class="xw-chip hl">${Math.round(100*Number(s.beat)/Number(s.tracked))}% beat the closing price</span>`);
    if(Number.isFinite(Number(s.wins)))chips.push(`<span class="xw-chip">${league} ${Number(s.wins)}–${Number(s.losses)}</span>`);
    el.innerHTML=chips.join('')};
  paint(window.BTG_SEASON);addEventListener('btg:season',()=>paint(window.BTG_SEASON));
  box.querySelector('[data-xw-go]').onclick=()=>{window.btgCount?.('funnel:x-landing-tap');
    const em=document.getElementById('heroEmail'),input=em?.querySelector('input');
    if(em&&input){em.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>input.focus({preventScroll:true}),400)}
    else document.querySelector('#heroBanner [data-alerts-toggle]')?.click()};
})();
