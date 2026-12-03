// Pick graphics for X: SVG drawn in records.js, turned into a PNG here.
import { Resvg, initWasm } from "@resvg/resvg-wasm";
import resvgWasm from "@resvg/resvg-wasm/index_bg.wasm";
const XCARD_FONTS = __XFONTS_PAYLOAD__;
const X_POST_IMAGES = __XIMAGES_PAYLOAD__;
let resvgReady = null;
async function renderCardPng(svg) {
  resvgReady ||= initWasm(resvgWasm);
  await resvgReady;
  const fontBuffers = XCARD_FONTS.map(b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0)));
  const png = new Resvg(svg, { fitTo: { mode: "original" }, font: { fontBuffers, loadSystemFonts: false, defaultFontFamily: "BTG Inter SB" } }).render().asPng();
  return png;
}

const STATIC = {
  "/": ["text/html; charset=utf-8", __HTML_PAYLOAD__],
  "/index.html": ["text/html; charset=utf-8", __HTML_PAYLOAD__],
  "/app": ["text/html; charset=utf-8", __HTML_PAYLOAD__],
  "/about": ["text/html; charset=utf-8", __LANDING_PAYLOAD__],
  "/landing.css": ["text/css; charset=utf-8", __LANDING_CSS_PAYLOAD__],
  "/legal": ["text/html; charset=utf-8", __LEGAL_PAYLOAD__],
  "/trust": ["text/html; charset=utf-8", __TRUST_PAYLOAD__],
  "/app.js": ["text/javascript; charset=utf-8", __APP_PAYLOAD__],
  "/stats.js": ["text/javascript; charset=utf-8", __STATS_PAYLOAD__],
  "/movement.js": ["text/javascript; charset=utf-8", __MOVEMENT_PAYLOAD__],
  "/live.js": ["text/javascript; charset=utf-8", __LIVE_CLIENT__],
  "/live.css": ["text/css; charset=utf-8", __LIVE_CSS__],
  "/auth.css": ["text/css; charset=utf-8", __AUTH_CSS__],
  "/auth.js": ["text/javascript; charset=utf-8", __AUTH_CLIENT__],
  "/supabase.js": ["text/javascript; charset=utf-8", __SUPABASE_CLIENT__],
  "/styles.css": ["text/css; charset=utf-8", __STYLES_PAYLOAD__],
  "/theme-blue.css": ["text/css; charset=utf-8", __THEME_PAYLOAD__],
  "/nfl.css": ["text/css; charset=utf-8", __NFL_PAYLOAD__],
  "/performance.css": ["text/css; charset=utf-8", __PERFORMANCE_PAYLOAD__],
};
const LOGO = __LOGO_PAYLOAD__;
const ICONS = __ICONS_PAYLOAD__;
const API_BASE = "https://api.the-odds-api.com/v4";
// Credits left on the odds plan, from the last successful odds pull (null until one happens).
let oddsCreditsLeft = null;
// Only state-licensed US sportsbooks are used anywhere on the site: prices,
// fair-price math, alerts and history. Offshore books (Bovada, BetOnline and
// similar) are dropped as soon as odds arrive.
const LICENSED_BOOKS = new Set(["draftkings", "fanduel", "betmgm", "williamhill_us", "fanatics", "betrivers", "espnbet", "hardrockbet", "ballybet", "betparx"]);
// Official picks lock only at the five biggest licensed books.
const OFFICIAL_BOOKS = new Set(["draftkings", "fanduel", "betmgm", "williamhill_us", "fanatics"]);
const licensedOnly = data => data && Array.isArray(data.bookmakers) ? { ...data, bookmakers: data.bookmakers.filter(book => LICENSED_BOOKS.has(book.key)) } : data;
const BDL_BASE = "https://api.balldontlie.io";
const BDL_SPORTS = {
  NFL: { slug: "nfl", stats: "/nfl/v1/stats" },
  NCAAF: { slug: "ncaaf", stats: "/ncaaf/v1/player_stats" },
  MLB: { slug: "mlb", stats: "/mlb/v1/stats" },
  NBA: { slug: "nba", stats: "/nba/v1/stats" },
  NCAAB: { slug: "ncaab", stats: "/ncaab/v1/player_stats" },
  NHL: { slug: "nhl", stats: null },
};
const SPORTS = [
  { key: "americanfootball_nfl", label: "NFL", markets: ["player_anytime_td", "player_1st_td", "player_last_td", "player_tds", "player_tds_over", "player_assists", "player_pass_yds", "player_pass_yds_q1", "player_pass_tds", "player_pass_completions", "player_pass_attempts", "player_pass_interceptions", "player_pass_longest_completion", "player_pass_rush_yds", "player_pass_rush_reception_tds", "player_pass_rush_reception_yds", "player_rush_yds", "player_rush_attempts", "player_rush_longest", "player_rush_tds", "player_receptions", "player_reception_yds", "player_reception_longest", "player_reception_tds", "player_rush_reception_yds", "player_rush_reception_tds", "player_kicking_points", "player_field_goals", "player_pats", "player_sacks", "player_solo_tackles", "player_tackles_assists", "player_defensive_interceptions"], expandedMarkets: ["player_assists_alternate", "player_field_goals_alternate", "player_kicking_points_alternate", "player_pass_attempts_alternate", "player_pass_completions_alternate", "player_pass_interceptions_alternate", "player_pass_longest_completion_alternate", "player_pass_rush_yds_alternate", "player_pass_rush_reception_tds_alternate", "player_pass_rush_reception_yds_alternate", "player_pass_tds_alternate", "player_pass_yds_alternate", "player_pats_alternate", "player_receptions_alternate", "player_reception_longest_alternate", "player_reception_tds_alternate", "player_reception_yds_alternate", "player_rush_attempts_alternate", "player_rush_longest_alternate", "player_rush_reception_tds_alternate", "player_rush_reception_yds_alternate", "player_rush_tds_alternate", "player_rush_yds_alternate", "player_sacks_alternate", "player_solo_tackles_alternate", "player_tackles_assists_alternate"] },
];
// NBA has its own feed (/api/props?sport=NBA, /api/schedule?sport=NBA) so the
// NFL board, its caches and the NFL pick job are unchanged by it.
const NBA_SPORT = { key: "basketball_nba", label: "NBA",
  markets: ["player_points", "player_rebounds", "player_assists", "player_threes", "player_points_rebounds_assists", "player_points_rebounds", "player_points_assists", "player_rebounds_assists", "player_blocks", "player_steals", "player_blocks_steals", "player_turnovers", "player_double_double", "player_triple_double"],
  expandedMarkets: ["player_points_alternate", "player_rebounds_alternate", "player_assists_alternate", "player_threes_alternate", "player_points_rebounds_assists_alternate", "player_points_rebounds_alternate", "player_points_assists_alternate", "player_rebounds_assists_alternate", "player_blocks_alternate", "player_steals_alternate", "player_turnovers_alternate"],
  movementMarkets: ["player_points", "player_rebounds", "player_assists", "player_threes", "player_points_rebounds_assists"] };
SPORTS[0].movementMarkets = ["player_pass_yds", "player_rush_yds", "player_reception_yds", "player_receptions", "player_pass_tds", "player_anytime_td"];
const SPORTS_BY_LABEL = Object.fromEntries([...SPORTS, NBA_SPORT].map(sport => [sport.label, sport]));
// ?sport=NBA selects the NBA feed; anything else is the NFL feed as before.
const feedSports = request => new URL(request.url).searchParams.get("sport") === "NBA" ? [NBA_SPORT] : SPORTS;
const feedSuffix = sports => sports[0] === NBA_SPORT ? "-nba" : "";
const runtimeFeedCache = new Map();

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra },
  });
}

function cacheKey(request, name) {
  const url = new URL(request.url);
  url.pathname = `/__feed-cache/${name}`;
  url.search = "";
  return new Request(url.toString(), { method: "GET" });
}

function cachedForClient(response, state) {
  const headers = new Headers(response.headers);
  headers.set("cache-control", "private, max-age=60");
  headers.set("x-feed-cache", state);
  return new Response(response.clone().body, { status: response.status, headers });
}

function cacheAge(response) {
  const storedAt = Date.parse(response?.headers.get("x-cache-stored") || "");
  return Number.isFinite(storedAt) ? Date.now() - storedAt : Infinity;
}

async function readFeedCache(request, name) {
  const key = cacheKey(request, name);
  let edgeCache = null;
  // Cloudflare response streams belong to the request that created them.
  // Persist bytes/headers, never a live Response, across isolate requests.
  const memory = runtimeFeedCache.get(name);
  let response = memory ? new Response(memory.body,{status:memory.status,headers:memory.headers}) : null;
  try {
    edgeCache = globalThis.caches?.default || null;
    const edgeResponse = edgeCache ? await edgeCache.match(key) : null;
    if (edgeResponse) response = edgeResponse;
  } catch {
    edgeCache = null;
  }
  const cache = {
    async put(_key, value) {
      runtimeFeedCache.set(name, {body:await value.clone().text(),status:value.status,headers:[...value.headers]});
      if(runtimeFeedCache.size>32)runtimeFeedCache.delete(runtimeFeedCache.keys().next().value);
      if (edgeCache) {
        try { await edgeCache.put(key, value.clone()); } catch {}
      }
    },
  };
  return { cache, key, response };
}

function storedResponse(body, maxAgeSeconds) {
  return new Response(body, {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": `public, max-age=${maxAgeSeconds}`,
      "x-cache-stored": new Date().toISOString(),
    },
  });
}

function providerMessage(body, fallback) {
  try { return JSON.parse(body)?.message || fallback; } catch { return fallback; }
}

async function fetchSportEvents(sport, apiKey) {
  const query = new URLSearchParams({ apiKey, dateFormat: "iso" });
  const response = await fetch(`${API_BASE}/sports/${sport.key}/events?${query}`, { headers: { accept: "application/json" } });
  const body = await response.text();
  if (!response.ok) throw new Error(providerMessage(body, `${sport.label} schedule is unavailable.`));
  const events = JSON.parse(body);
  return (Array.isArray(events) ? events : []).map(event => ({ ...event, sport_label: sport.label }));
}

async function fetchEventOdds(sport, eventId, apiKey, expanded = false) {
  const query = new URLSearchParams({
    apiKey,
    regions: "us",
    markets: [...sport.markets, ...(expanded ? sport.expandedMarkets || [] : [])].join(","),
    oddsFormat: "american",
    dateFormat: "iso",
  });
  let lastError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const response = await fetch(`${API_BASE}/sports/${sport.key}/events/${eventId}/odds?${query}`, { headers: { accept: "application/json" } });
    const body = await response.text();
    if (response.ok) {
      const left = response.headers.get("x-requests-remaining");
      if (left !== null && Number.isFinite(Number(left))) oddsCreditsLeft = Number(left);
      return { ...licensedOnly(JSON.parse(body)), sport_label: sport.label, eventID: `${sport.label}--${eventId}` };
    }
    const error = new Error(providerMessage(body, `Props are not available for this ${sport.label} game.`));
    error.status = response.status;
    lastError = error;
    if (response.status !== 429 && response.status < 500) break;
    await new Promise(resolve => setTimeout(resolve, 180 * (attempt + 1)));
  }
  throw lastError;
}

function scheduleRecord(event) {
  return {
    eventID: `${event.sport_label}--${event.id}`,
    leagueID: event.sport_label,
    sportID: event.sport_key,
    teams: {
      away: { names: { short: event.away_team, medium: event.away_team } },
      home: { names: { short: event.home_team, medium: event.home_team } },
    },
    status: { startsAt: event.commence_time, live: Date.parse(event.commence_time) <= Date.now() },
  };
}

async function allUpcomingEvents(apiKey, sports = SPORTS) {
  const results = await Promise.allSettled(sports.map(sport => fetchSportEvents(sport, apiKey)));
  const events = results.flatMap(result => result.status === "fulfilled" ? result.value : []);
  const errors = results.filter(result => result.status === "rejected").map(result => result.reason?.message).filter(Boolean);
  return { events, errors };
}

async function liveProps(request, env, ctx) {
  if (!env.THE_ODDS_API_KEY) return json({ success: false, error: "Live feed is not configured." }, 503);
  const sports = feedSports(request);
  const saved = await readFeedCache(request, `the-odds-api-live-props-nfl-v10${feedSuffix(sports)}`);
  if (saved.response && cacheAge(saved.response) < 10 * 60 * 1000) return cachedForClient(saved.response, "fresh");
  try {
    const now = Date.now();
    const { events, errors: scheduleErrors } = await allUpcomingEvents(env.THE_ODDS_API_KEY, sports);
    const slate = sports.flatMap(sport => events
      .filter(event => {
        const starts = Date.parse(event.commence_time);
        return event.sport_label === sport.label && Number.isFinite(starts) && starts >= now - 4 * 60 * 60 * 1000 && starts <= now + 7 * 24 * 60 * 60 * 1000;
      })
      .sort((a, b) => Date.parse(a.commence_time) - Date.parse(b.commence_time)));
    // Keep the opening request comfortably below the Worker memory ceiling.
    // The complete schedule is still returned by /api/schedule, and the client
    // loads any remaining game's full board through /api/event when selected or
    // when the parlay pool is expanded.
    const openingSlate = slate.slice(0, 6);
    const boards = [];
    for (let index = 0; index < openingSlate.length; index += 3) {
      boards.push(...await Promise.allSettled(openingSlate.slice(index, index + 3).map(event => fetchEventOdds(SPORTS_BY_LABEL[event.sport_label], event.id, env.THE_ODDS_API_KEY))));
    }
    let data = boards.flatMap(result => result.status === "fulfilled" ? [result.value] : []);
    const propErrors = boards.filter(result => result.status === "rejected").map(result => result.reason?.message).filter(Boolean);
    if (saved.response && propErrors.length) {
      try {
        const previous = await saved.response.clone().json();
        const currentIDs = new Set(data.map(event => event.eventID));
        const stillScheduled = new Set(slate.map(event => `${event.sport_label}--${event.id}`));
        data = [...data, ...(previous.data || []).filter(event => stillScheduled.has(event.eventID) && !currentIDs.has(event.eventID))];
      } catch {}
    }
    if (!data.length && (scheduleErrors.length || propErrors.length)) {
      if (saved.response) return cachedForClient(saved.response, "stale");
      return json({ success: false, error: propErrors[0] || scheduleErrors[0] || "Current props are unavailable." }, 502);
    }
    const coverage = { scheduledGames: slate.length, loadedGames: data.length, failedGames: propErrors.length, complete: data.length >= slate.length && !scheduleErrors.length };
    if(env.DB)ctx.waitUntil(Promise.all(data.map(event=>saveMovementSnapshot(event,env))).catch(()=>{}));
    const body = JSON.stringify({ success: true, data, updatedAt: new Date().toISOString(), partial: scheduleErrors.length + propErrors.length + Math.max(0, slate.length - openingSlate.length), coverage });
    const stored = storedResponse(body, 6 * 60 * 60);
    stored.headers.set("x-feed-updated", new Date().toISOString());
    if (saved.cache && saved.key) ctx.waitUntil(saved.cache.put(saved.key, stored.clone()));
    return cachedForClient(stored, "miss");
  } catch (error) {
    if (saved.response) return cachedForClient(saved.response, "stale");
    return json({ success: false, error: error?.message || "The live odds service is temporarily unavailable." }, 502);
  }
}

async function futureSchedule(request, env, ctx) {
  if (!env.THE_ODDS_API_KEY) return json({ success: false, error: "Live feed is not configured." }, 503);
  const sports = feedSports(request);
  const saved = await readFeedCache(request, `the-odds-api-future-schedule-v1${feedSuffix(sports)}`);
  if (saved.response && cacheAge(saved.response) < 6 * 60 * 60 * 1000) return cachedForClient(saved.response, "fresh");
  try {
    const { events, errors } = await allUpcomingEvents(env.THE_ODDS_API_KEY, sports);
    const data = events.filter(event => Date.parse(event.commence_time) > Date.now() - 4 * 60 * 60 * 1000).map(scheduleRecord);
    if (!data.length && errors.length) throw new Error(errors[0]);
    const stored = storedResponse(JSON.stringify({ success: true, data, updatedAt: new Date().toISOString(), partial: errors.length }), 7 * 24 * 60 * 60);
    if (saved.cache && saved.key) ctx.waitUntil(saved.cache.put(saved.key, stored.clone()));
    return cachedForClient(stored, "miss");
  } catch (error) {
    if (saved.response) return cachedForClient(saved.response, "stale");
    return json({ success: false, error: error?.message || "Future schedules are temporarily unavailable." }, 502);
  }
}

// Provider-cost guards. Real visitors request games from the site's own schedule,
// so a paid Odds API lookup for an unknown event ID is either a brand-new listing
// or abuse; those, and uncached player-stat lookups, are rate limited per visitor
// IP with Cloudflare's rate-limit bindings. Internal calls (the scheduler and
// shared movement on its own behalf) carry no visitor IP and are never limited.
async function allowProviderCall(request, limiter) {
  const visitor = request.headers.get("cf-connecting-ip") || "";
  if (!visitor || !limiter) return true;
  try { return (await limiter.limit({ key: visitor })).success; } catch { return true; }
}

async function scheduledEventIDs(request, env, ctx, sportLabel = "NFL") {
  try {
    const response = await futureSchedule(new Request(new URL(sportLabel === "NBA" ? "/api/schedule?sport=NBA" : "/api/schedule", request.url)), env, ctx);
    if (!response.ok) return null;
    return new Set(((await response.json()).data || []).map(event => event.eventID));
  } catch {
    return null;
  }
}

// Only visitor requests on the deployed Worker (which has the limiter) pay for
// the schedule check; scheduled events are never limited.
async function allowEventLookup(request, env, ctx, eventID) {
  if (!request.headers.get("cf-connecting-ip") || !env.UNKNOWN_EVENT_LIMITER) return true;
  const known = await scheduledEventIDs(request, env, ctx, eventID.split("--")[0]);
  if (known?.has(eventID)) return true;
  return allowProviderCall(request, env.UNKNOWN_EVENT_LIMITER);
}

function tooManyRequests(saved) {
  if (saved?.response) return cachedForClient(saved.response, "stale");
  return json({ success: false, error: "Too many new lookups right now. Try again in a minute." }, 429, { "retry-after": "60" });
}

// opts.maxAge (internal callers only, never from a URL): reuse cached pre-game
// odds for at most this long. The pick job asks for fresher prices on games
// that start soon.
async function eventProps(request, env, ctx, opts = {}) {
  if (!env.THE_ODDS_API_KEY) return json({ success: false, error: "Live feed is not configured." }, 503);
  const eventID = new URL(request.url).searchParams.get("eventID") || "";
  const splitAt = eventID.indexOf("--");
  const label = eventID.slice(0, splitAt);
  const providerEventID = eventID.slice(splitAt + 2);
  const sport = SPORTS_BY_LABEL[label];
  if (!sport || !/^[A-Za-z0-9_-]{4,100}$/.test(providerEventID)) return json({ success: false, error: "Choose a valid future game." }, 400);
  const inPlay = new URL(request.url).searchParams.get("live") === "1";
  const movement = new URL(request.url).searchParams.get("movement") === "1";
  const saved = await readFeedCache(request, `the-odds-api-event-expanded-v3-${movement ? "movement-" : inPlay ? "live-" : ""}${eventID}`);
  // Pre-game odds are reused for 9 minutes, so the pick job (every 10 minutes)
  // always pulls fresh prices instead of every other run hitting the cache.
  if (saved.response && cacheAge(saved.response) < (inPlay || movement ? 60000 : Math.min(540000, opts.maxAge || 540000))) return cachedForClient(saved.response, "fresh");
  if (!await allowEventLookup(request, env, ctx, eventID)) return tooManyRequests(saved);
  try {
    const selectedSport = movement ? {...sport, markets:sport.movementMarkets,expandedMarkets:[]} : sport;
    const data = await fetchEventOdds(selectedSport, providerEventID, env.THE_ODDS_API_KEY, !movement);
    if(env.DB)ctx.waitUntil(saveMovementSnapshot(data,env).catch(()=>{}));
    // Books can suspend or remove in-play markets. Never resurrect the opening
    // board, or prices whose provider timestamp has stopped updating.
    if (inPlay) data.bookmakers = (data.bookmakers || []).map(book => ({ ...book, markets: (book.markets || []).filter(market => {
      const updated = Date.parse(market.last_update || book.last_update || "");
      return Number.isFinite(updated) && Date.now() - updated < 180000;
    }) })).filter(book => book.markets.length);
    const stored = storedResponse(JSON.stringify({ success: true, data: [data], updatedAt: new Date().toISOString() }), 60 * 60);
    if (saved.cache && saved.key) ctx.waitUntil(saved.cache.put(saved.key, stored.clone()));
    return cachedForClient(stored, "miss");
  } catch (error) {
    if (saved.response && !inPlay && !movement) return cachedForClient(saved.response, "stale");
    return json({ success: false, error: error?.message || "That game’s props are temporarily unavailable." }, error?.status === 429 ? 429 : 502);
  }
}

// The stats feed calls the Clippers "LA Clippers"; the odds feed "Los Angeles Clippers".
const TEAM_NAME_ALIASES = { laclippers: "losangelesclippers" };
function normalizedName(value) {
  const key = String(value || "").toLowerCase().replace(/\b(jr|sr|ii|iii|iv)\b/g, "").replace(/[^a-z0-9]/g, "");
  return TEAM_NAME_ALIASES[key] || key;
}

function playerLabel(player) {
  return player?.full_name || [player?.first_name, player?.last_name].filter(Boolean).join(" ") || player?.name || "Player";
}

function playerTeamLabel(player) {
  const team = player?.team || {};
  return team.full_name || team.name || team.abbreviation || player?.team_name || "";
}

function selectPlayer(players, requestedName, teamHint) {
  const wanted = normalizedName(requestedName);
  const wantedTeam = normalizedName(teamHint);
  return players.filter(player => wanted && normalizedName(playerLabel(player)) === wanted).sort((a, b) => {
    const score = player => {
      const name = normalizedName(playerLabel(player));
      const team = normalizedName(playerTeamLabel(player));
      return (name === wanted ? 100 : name.includes(wanted) || wanted.includes(name) ? 60 : 0) + (wantedTeam && (wantedTeam.includes(team) || team.includes(wantedTeam)) ? 20 : 0);
    };
    return score(b) - score(a);
  })[0] || null;
}

async function bdlRequest(path, apiKey, signal) {
  const response = await fetch(`${BDL_BASE}${path}`, { headers: { accept: "application/json", Authorization: apiKey }, signal });
  const body = await response.text();
  if (!response.ok) {
    let provider = "";
    try { provider = JSON.parse(body)?.error || JSON.parse(body)?.message || ""; } catch {}
    const error = new Error(response.status === 429 ? "Player stats are busy. Try again in a moment." : response.status === 401 ? "The player-stats connection needs to be renewed." : response.status === 403 ? "Player stats for this sport are not included in the current plan." : provider || "Recent player stats are temporarily unavailable.");
    error.status = response.status;
    throw error;
  }
  return JSON.parse(body);
}

// BALLDONTLIE serves the NBA under /v1 (its original API); newer sports use
// /<sport>/v1. Try /v1 first and fall back to /nba/v1 once if that 404s.
let nbaPrefix = null;
async function nbaRequest(path, apiKey, signal) {
  if (nbaPrefix) return bdlRequest(`${nbaPrefix}${path}`, apiKey, signal);
  try { const payload = await bdlRequest(`/v1${path}`, apiKey, signal); nbaPrefix = "/v1"; return payload; }
  catch (error) { if (error.status !== 404) throw error; const payload = await bdlRequest(`/nba/v1${path}`, apiKey, signal); nbaPrefix = "/nba/v1"; return payload; }
}
// The same request for any sport: NBA through nbaRequest, others by slug.
const sportRequest = (sport, path, apiKey, signal) => sport === "NBA" ? nbaRequest(path, apiKey, signal) : bdlRequest(`/${BDL_SPORTS[sport].slug}/v1${path}`, apiKey, signal);
// NBA game status: "Final", a quarter ("3rd Qtr", "Half", "OT"), or the
// scheduled tip-off time.
function nbaGameState(game) {
  const text = String(game?.status || "");
  if (/final/i.test(text)) return "final";
  if (/postponed/i.test(text)) return "postponed";
  if (/cancel/i.test(text)) return "canceled";
  if (/qtr|quarter|half|\bOT\b|overtime/i.test(text) || (Number(game?.period) > 0 && !/^\d{4}-\d{2}-\d{2}T/.test(text) && !/\b(am|pm)\b/i.test(text))) return "in_progress";
  return "scheduled";
}
const nbaTipoff = game => { const t = Date.parse(game?.datetime || (/^\d{4}-\d{2}-\d{2}T/.test(String(game?.status || "")) ? game.status : "") || ""); return Number.isFinite(t) ? t : null; };
// NBA seasons are named for the year they start (2026-27 is 2026).
const nbaSeason = (date = new Date()) => date.getUTCMonth() >= 8 ? date.getUTCFullYear() : date.getUTCFullYear() - 1;

// BALLDONTLIE's `search` matches the first-name or last-name field, so a full
// display name can return nothing. Search the surname first; a common one
// (Johnson, Williams) can crowd the player out of the results, so try the
// first name next. selectPlayer() then matches the full name and team.
async function findStatsPlayer(sportLabel, name, team, apiKey) {
  const parts = String(name).replace(/\b(Jr\.?|Sr\.?|II|III|IV)\b/gi, "").trim().split(/\s+/).filter(Boolean);
  for (const term of [...new Set([parts.at(-1) || name, parts.length > 1 ? parts[0] : null].filter(Boolean))]) {
    const payload = await sportRequest(sportLabel, `/players?${new URLSearchParams({ search: term, per_page: "100" })}`, apiKey);
    const player = selectPlayer(Array.isArray(payload?.data) ? payload.data : [], name, team);
    if (player) return player;
  }
  return null;
}

// opts.maxAge: the oldest cached copy to accept (the player-form fill asks
// for one newer than the last slate, so it never reuses pre-game stats).
async function playerStats(request, env, ctx, opts = {}) {
  if (!env.BALLDONTLIE_API_KEY) return json({ success: false, error: "Player stats are not connected." }, 503);
  const url = new URL(request.url);
  const sportLabel = String(url.searchParams.get("sport") || "").toUpperCase();
  const name = String(url.searchParams.get("player") || "").trim();
  const team = String(url.searchParams.get("team") || "").trim();
  const config = BDL_SPORTS[sportLabel];
  if (!config || !/^[\p{L}\p{M}][\p{L}\p{M} .'’-]{1,89}$/u.test(name) || team.length > 60) return json({ success: false, error: "Choose a valid player." }, 400);
  if (/\b(d\/st|defense|defensive unit|no scorer)\b/i.test(name)) return json({ success: false, error: "Team and no-scorer markets do not have player game logs." }, 404);
  const saved = await readFeedCache(request, `player-stats-v4-completed-${sportLabel}-${normalizedName(name)}-${normalizedName(team)}`);
  if (saved.response && cacheAge(saved.response) < Math.min(24 * 60 * 60 * 1000, opts.maxAge ?? Infinity)) return cachedForClient(saved.response, "fresh");
  if (!await allowProviderCall(request, env.PLAYER_STATS_LIMITER)) return tooManyRequests(saved);
  try {
    // BALLDONTLIE's `search` filter matches within either the first-name or
    // last-name field, so a full display name can legitimately return no rows.
    // Search on the surname and use selectPlayer() to resolve the full name.
    const player = await findStatsPlayer(sportLabel, name, team, env.BALLDONTLIE_API_KEY);
    if (!player) return json({ success: false, error: "This player could not be matched to the stats feed yet." }, 404);
    let statPayload;
    if (config.stats) {
      // One compact page is enough for grading the most recent completed game.
      // Pulling six 100-row pages per player can exceed the Worker CPU budget
      // when the public record dashboard refreshes.
      const query = new URLSearchParams({ per_page: "50" });
      query.append("player_ids[]", String(player.id));
      if (sportLabel === "NFL") {
        query.append("season_types[]", "2");
        query.append("season_types[]", "3");
        const now = new Date();
        const season = now.getUTCMonth() < 2 ? now.getUTCFullYear() - 1 : now.getUTCFullYear();
        query.append("seasons[]", String(season));
        query.append("seasons[]", String(season - 1));
        query.append("seasons[]", String(season - 2));
      } else if (sportLabel === "NBA") {
        const season = nbaSeason();
        query.append("seasons[]", String(season));
        query.append("seasons[]", String(season - 1));
      }
      const pages=[];let cursor=null;
      for(let page=0;page<2;page++){
        const pageQuery=new URLSearchParams(query);
        if(cursor)pageQuery.set('cursor',String(cursor));
        const response=sportLabel==='NBA'?await nbaRequest(`/stats?${pageQuery}`, env.BALLDONTLIE_API_KEY):await bdlRequest(`${config.stats}?${pageQuery}`, env.BALLDONTLIE_API_KEY);
        pages.push(response);
        cursor=response?.meta?.next_cursor||response?.meta?.nextCursor||null;
        if(!cursor)break;
      }
      statPayload={data:pages.flatMap(page=>Array.isArray(page?.data)?page.data:page?.data?[page.data]:[]),meta:{next_cursor:null}};
    } else {
      statPayload = await bdlRequest(`/${config.slug}/v1/players/${encodeURIComponent(player.id)}/season_stats`, env.BALLDONTLIE_API_KEY);
    }
    const rawStats = Array.isArray(statPayload?.data) ? statPayload.data : statPayload?.data ? [statPayload.data] : Array.isArray(statPayload) ? statPayload : [];
    // NBA: completed games only, newest first, and only games the player played.
    const stats = sportLabel === "NBA" ? rawStats.filter(row => nbaGameState(row?.game) === "final" && BTGStats.nbaPlayed(row)).sort((a, b) => Date.parse(b?.game?.date || "") - Date.parse(a?.game?.date || "")) : sportLabel === "NFL" ? rawStats.filter(row => {
      const game = row?.game || {};
      // Ongoing games belong in Current Game, never the historical hit rate.
      if (game.status_state && game.status_state !== "final") return false;
      if (!game.status_state && game.status && !/final|completed/i.test(game.status)) return false;
      const phase = [game.season_type, game.seasonType, game.game_type, game.gameType, game.type, row.season_type, row.game_type].filter(Boolean).join(" ").toLowerCase();
      if (/preseason|pre-season|exhibition|hall of fame/.test(phase)) return false;
      if (/pro bowl|all-star/.test(phase)) return false;
      const dateValue = game.date || game.datetime || game.start_time || row.date || row.game_date;
      const date = new Date(dateValue);
      if (!Number.isNaN(date.getTime()) && date.getUTCMonth() === 7) return false;
      return true;
    }) : rawStats;
    const stored = storedResponse(JSON.stringify({ success: true, provider: "BALLDONTLIE", player, stats, updatedAt: new Date().toISOString() }), 24 * 60 * 60);
    if (saved.cache && saved.key) ctx.waitUntil(saved.cache.put(saved.key, stored.clone()));
    return cachedForClient(stored, "miss");
  } catch (error) {
    if (saved.response) return cachedForClient(saved.response, "stale");
    return json({ success: false, error: error?.message || "Recent player stats are temporarily unavailable." }, [401, 403, 429].includes(error?.status) ? error.status : 502);
  }
}

function espnImageFrom(payload, name, league) {
  // search/v2 groups results by type; common/v3 lists items directly.
  const players = (payload?.results || []).find(group => group.type === "player")?.contents || (payload?.items || []).filter(item => !item.type || item.type === "player");
  const leagueIds = { nfl: "l:28", nba: "l:46" };
  const inLeague = player => player.description === league.toUpperCase() || player.defaultLeagueSlug === league || player.league === league || String(player.uid || "").includes(`~${leagueIds[league]}~`);
  const exact = players.find(player => normalizedName(player.displayName) === normalizedName(name) && inLeague(player));
  if (!exact) return null;
  // Some players (hyphenated names among them) come back without an image
  // link; their ESPN id still gives the standard headshot address.
  const id = String(exact.uid || "").match(/~a:(\d+)/)?.[1] || (/^\d+$/.test(String(exact.id || "")) ? exact.id : null);
  return exact.image?.default || exact.image?.defaultDark || exact.headshot?.href || (id ? `https://a.espncdn.com/i/headshots/${league}/players/full/${id}.png` : null);
}
// The last lookup's steps, for the headshot-probe owner check.
let headshotTrace = [];
// ESPN ids by player name, from Sleeper's player list (ESPN's own search
// refuses Cloudflare Workers, but its headshot images load fine). Saved in
// app_settings espn-ids:<league> and refreshed weekly; loadEspnIds fills
// this before a run draws cards.
let espnIdMaps = {};
// The saved ids only (no refresh), for the site's photo requests: a fresh
// Worker has none loaded, and ESPN refuses the search fallback.
async function savedEspnIds(env, league) {
  if (!env?.DB || espnIdMaps[league]) return;
  const read = async key => { try { return JSON.parse((await env.DB.prepare("SELECT value FROM app_settings WHERE key = ?").bind(key).first())?.value || "null"); } catch { return null; } };
  const [saved, roster, extra] = await Promise.all([read(`espn-ids:${league}`), read(`espn-roster-ids:${league}`), read(`espn-ids-extra:${league}`)]);
  espnIdMaps[league] = { ...(saved?.ids || {}), ...(roster?.ids || {}), ...(extra && typeof extra === "object" ? extra : {}) };
}
async function loadEspnIds(env, now = Date.now()) {
  if (!env?.DB) return espnIdMaps;
  for (const league of ["nfl", "nba"]) {
    let saved = null;
    try { saved = JSON.parse((await env.DB.prepare("SELECT value FROM app_settings WHERE key = ?").bind(`espn-ids:${league}`).first())?.value || "null"); } catch { saved = null; }
    const tried = Date.parse((await env.DB.prepare("SELECT value FROM app_settings WHERE key = ?").bind(`espn-ids-tried:${league}`).first().catch(() => null))?.value || "");
    if ((!saved || now - Date.parse(saved.at || "") > 7 * 86400000) && !(now - tried < 6 * 3600000)) {
      await env.DB.prepare("INSERT INTO app_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(`espn-ids-tried:${league}`, new Date(now).toISOString()).run().catch(() => {});
      const fresh = await refreshEspnIds(env, league, now).catch(() => null);
      if (fresh) saved = fresh;
    }
    if (saved?.ids) espnIdMaps[league] = saved.ids;
    // ESPN's own team rosters (a few teams a run, each weekly) cover newer
    // players Sleeper has no ESPN id for, and win over Sleeper on a clash.
    const roster = await refreshEspnRosters(env, league, now).catch(() => null);
    if (roster?.ids) espnIdMaps[league] = { ...(espnIdMaps[league] || {}), ...roster.ids };
    // Hand-checked ids for players Sleeper has no ESPN id for (newer players).
    try { const extra = JSON.parse((await env.DB.prepare("SELECT value FROM app_settings WHERE key = ?").bind(`espn-ids-extra:${league}`).first())?.value || "null"); if (extra && typeof extra === "object") espnIdMaps[league] = { ...(espnIdMaps[league] || {}), ...extra }; } catch {}
  }
  return espnIdMaps;
}
const ESPN_TEAMS = {
  nfl: "ari atl bal buf car chi cin cle dal den det gb hou ind jax kc lv lac lar mia min ne no nyg nyj phi pit sf sea tb ten wsh".split(" "),
  nba: "atl bos bkn cha chi cle dal den det gs hou ind lac lal mem mia mil min no ny okc orl phi phx por sac sa tor utah wsh".split(" "),
};
async function refreshEspnRosters(env, league, now = Date.now(), perRun = 3) {
  const key = `espn-roster-ids:${league}`;
  let saved = null;
  try { saved = JSON.parse((await env.DB.prepare("SELECT value FROM app_settings WHERE key = ?").bind(key).first())?.value || "null"); } catch { saved = null; }
  saved = saved && typeof saved === "object" ? saved : { at: {}, ids: {} };
  saved.at ||= {}; saved.ids ||= {};
  const due = ESPN_TEAMS[league].filter(team => !(now - Date.parse(saved.at[team] || "") < 7 * 86400000)).slice(0, perRun);
  if (!due.length) return saved;
  const sport = league === "nba" ? "basketball" : "football";
  for (const team of due) {
    const response = await fetch(`https://site.api.espn.com/apis/site/v2/sports/${sport}/${league}/teams/${team}/roster`, { headers: { accept: "application/json", "user-agent": "Mozilla/5.0 (compatible; BetThisGuy/1.0; +https://betthisguy.com)" }, signal: AbortSignal.timeout(10000) }).catch(() => null);
    // Why a team failed, for the owner check (espn-roster-last).
    if (!response?.ok) await env.DB.prepare("INSERT INTO app_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind("espn-roster-last", `${new Date(now).toISOString()} ${league} ${team} ${response?.status ?? "failed"}`).run().catch(() => {});
    if (!response?.ok) continue;
    const payload = await response.json().catch(() => null);
    // NFL rosters group players by unit (items); NBA lists them flat.
    const players = (payload?.athletes || []).flatMap(group => Array.isArray(group?.items) ? group.items : [group]);
    for (const p of players) {
      const id = String(p?.id || ""), name = normalizedName(p?.fullName || p?.displayName || "");
      if (/^\d+$/.test(id) && name) saved.ids[name] = Number(id);
    }
    if (players.length) saved.at[team] = new Date(now).toISOString();
  }
  await env.DB.prepare("INSERT INTO app_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(key, JSON.stringify(saved)).run();
  return saved;
}
async function refreshEspnIds(env, league, now = Date.now()) {
  const response = await fetch(`https://api.sleeper.app/v1/players/${league}`, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) return null;
  const players = await response.json(), ids = {};
  for (const p of Object.values(players || {})) {
    const id = String(p?.espn_id || "");
    if (!/^\d+$/.test(id) || !p.team) continue;
    const key = normalizedName(p.full_name || `${p.first_name || ""} ${p.last_name || ""}`);
    if (key) ids[key] = Number(id);
  }
  if (Object.keys(ids).length < 100) return null;
  const saved = { at: new Date(now).toISOString(), ids };
  await env.DB.prepare("INSERT INTO app_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(`espn-ids:${league}`, JSON.stringify(saved)).run();
  return saved;
}
// A player's ESPN headshot as raw bytes (for the X pick graphics), or null.
// ESPN's search can miss hyphenated or punctuated names, so it retries with
// the punctuation as spaces, then the last name alone.
async function playerHeadshot(name, sport = "NFL", small = false) {
  try {
    const league = sport === "NBA" ? "nba" : "nfl";
    const plain = String(name).replace(/[-'.]/g, " ").replace(/\s+/g, " ").trim();
    const queries = [...new Set([name, plain, String(name).trim().split(/\s+/).slice(1).join(" ")].filter(Boolean))];
    let url = null;
    headshotTrace = [];
    const known = espnIdMaps[league]?.[normalizedName(name)];
    // small: ESPN's resized copy for the site's round avatars (about 20 KB, not 300 KB).
    if (known) { url = small ? `https://a.espncdn.com/combiner/i?img=/i/headshots/${league}/players/full/${known}.png&w=160&h=116` : `https://a.espncdn.com/i/headshots/${league}/players/full/${known}.png`; headshotTrace.push({ source: "espn-id", id: known }); }
    // ESPN refuses requests with no browser headers (403); two search
    // addresses, and one that refuses is skipped for the rest of the lookup.
    const headers = { accept: "application/json", "user-agent": "BetThisGuy/1.0 (https://betthisguy.com; support@betthisguy.com)" };
    const endpoints = [q => `https://site.web.api.espn.com/apis/search/v2?query=${encodeURIComponent(q)}&limit=8`, q => `https://site.api.espn.com/apis/common/v3/search?query=${encodeURIComponent(q)}&limit=8&type=player`];
    const refused = new Set();
    for (const query of url ? [] : queries) {
      for (const [index, endpoint] of endpoints.entries()) {
        if (refused.has(index)) continue;
        const response = await fetch(endpoint(query), { headers, signal: AbortSignal.timeout(8000) });
        if (response.status === 403 || response.status === 401) refused.add(index);
        const payload = response.ok ? await response.json().catch(() => null) : null;
        if (payload) url = espnImageFrom(payload, name, league);
        const found = (payload?.results || []).find(group => group.type === "player")?.contents || payload?.items || [];
        headshotTrace.push({ endpoint: index, query, status: response.status, players: found.slice(0, 4).map(p => `${p.displayName}|${p.description || p.defaultLeagueSlug || p.league || ""}|${p.uid || p.id || ""}`), url });
        if (url) break;
      }
      if (url || refused.size === endpoints.length) break;
    }
    // Only ESPN's transparent headshots: Wikipedia and TheSportsDB photos are
    // candid shots that look out of place on the card, so no photo beats them.
    if (!url) return null;
    const image = await fetch(url, { headers: { "user-agent": headers["user-agent"] }, signal: AbortSignal.timeout(8000) });
    const type = image.headers.get("content-type") || "";
    headshotTrace.push({ image: image.status, type });
    if (!image.ok || !/png|jpe?g/.test(type)) return null;
    return { bytes: new Uint8Array(await image.arrayBuffer()), type: type.includes("png") ? "image/png" : "image/jpeg" };
  } catch (error) { headshotTrace.push({ error: error.message }); return null; }
}
// Which team a player is on (abbreviation + full name), from BALLDONTLIE.
async function playerTeamOf(env, sport, name, gameTeams) {
  try {
    const player = await findStatsPlayer(sport, name, gameTeams || "", env.BALLDONTLIE_API_KEY);
    return player?.team ? { abbreviation: player.team.abbreviation, full: player.team.full_name || player.team.name } : null;
  } catch { return null; }
}

// The X graphic for one official pick, rendered without posting (for checks).
async function xCardPreview(request, env) {
  // ?id= shows a pick's graphic (&result=1 for its result graphic once graded);
  // ?week=YYYY-MM-DD shows that week's results graphic. Never posts anything.
  const params = new URL(request.url).searchParams, id = params.get("id") || "", week = params.get("week") || "";
  if (!env.DB) return new Response("", { status: 404 });
  const seasonRows = (await env.DB.prepare("SELECT kind,posted_at,line,odds,combined_odds,status,result,closing_line,closing_odds,closing_captured_at,legs_json FROM public_recommendations WHERE source='market-verified-v2' AND id LIKE 'official|%'").all()).results || [];
  let svg;
  // ?type=pin shows the pinned alerts graphic with the latest numbers.
  if (params.get("type") === "pin") svg = xSummarySvg(await xSummaryLoad(env));
  else if (/^\d{4}-\d{2}-\d{2}$/.test(week)) {
    const rows = await weeklyRows(env, week), info = nflWeekOf(week);
    if (!rows.length) return new Response("", { status: 404 });
    svg = xWeekSvg(xWeekData(rows, weeklySummary(rows), weeklySummary(seasonRows), info ? `Week ${info.week}` : "Last week", weeklyRange(week)));
  } else {
    if (!/^(official|nba)\|[\w|.-]{8,200}$/.test(id)) return new Response("", { status: 404 });
    const row = await env.DB.prepare("SELECT * FROM public_recommendations WHERE id = ? AND source = 'market-verified-v2'").bind(id).first();
    if (!row) return new Response("", { status: 404 });
    // An NBA pick's graphic carries the NBA record, not the NFL one.
    const nbaRows = id.startsWith("nba|") ? (await env.DB.prepare("SELECT kind,posted_at,line,odds,combined_odds,status,result,closing_line,closing_odds,closing_captured_at,legs_json FROM public_recommendations WHERE source='market-verified-v2' AND id LIKE 'nba|%'").all()).results || [] : null;
    const season = weeklySummary(nbaRows || seasonRows), graded = XRESULT[row.result] && params.get("result") === "1";
    // The same graphic X gets (Nov 4): the new square design.
    svg = xPickSvg(graded ? await xResultData(env, row, season) : await xCardData(env, row, season));
  }
  const png = await renderCardPng(svg);
  return new Response(png, { headers: { "content-type": "image/png", "cache-control": "public, max-age=600" } });
}

// GET /api/player-teams?sport=NFL&p=Name~game|Name~game: each player's team
// abbreviation, for the team colors on pick cards. Up to 12 names a call;
// each answer is cached a week (a miss for a day), so the stats lookup runs
// about once per player per week, not per page view.
const NFL_TEAM_ABBR = { "Arizona Cardinals": "ARI", "Atlanta Falcons": "ATL", "Baltimore Ravens": "BAL", "Buffalo Bills": "BUF", "Carolina Panthers": "CAR", "Chicago Bears": "CHI", "Cincinnati Bengals": "CIN", "Cleveland Browns": "CLE", "Dallas Cowboys": "DAL", "Denver Broncos": "DEN", "Detroit Lions": "DET", "Green Bay Packers": "GB", "Houston Texans": "HOU", "Indianapolis Colts": "IND", "Jacksonville Jaguars": "JAX", "Kansas City Chiefs": "KC", "Las Vegas Raiders": "LV", "Los Angeles Chargers": "LAC", "Los Angeles Rams": "LAR", "Miami Dolphins": "MIA", "Minnesota Vikings": "MIN", "New England Patriots": "NE", "New Orleans Saints": "NO", "New York Giants": "NYG", "New York Jets": "NYJ", "Philadelphia Eagles": "PHI", "Pittsburgh Steelers": "PIT", "San Francisco 49ers": "SF", "Seattle Seahawks": "SEA", "Tampa Bay Buccaneers": "TB", "Tennessee Titans": "TEN", "Washington Commanders": "WAS" };
async function playerTeamsApi(request, env) {
  const params = new URL(request.url).searchParams, sport = params.get("sport") === "NBA" ? "NBA" : "NFL";
  const asks = String(params.get("p") || "").split("|").map(x => x.split("~")).filter(([n]) => /^[A-Za-z .'-]{2,80}$/.test(String(n || "").trim())).slice(0, 12);
  const cache = typeof caches !== "undefined" ? caches.default : null, out = {};
  // NFL: the team saved with each player's recent form (no outside call).
  const saved = sport === "NFL" && env.DB && asks.length ? await playerTeams(env).catch(() => new Map()) : new Map();
  await Promise.all(asks.map(async ([raw, game = ""]) => {
    const local = NFL_TEAM_ABBR[saved.get(normalizedName(raw.trim()))];
    if (local) { out[raw.trim()] = local; return; }
    const name = raw.trim(), key = new Request(`https://cache.betthisguy.com/player-team-v1/${sport}/${encodeURIComponent(normalizedName(name))}`);
    try { const hit = await cache?.match(key); if (hit) { const t = await hit.text(); if (t) out[name] = t; return; } } catch {}
    const team = env.BALLDONTLIE_API_KEY ? await playerTeamOf(env, sport, name, String(game).slice(0, 120)).catch(() => null) : null;
    const abbr = /^[A-Z]{2,4}$/.test(String(team?.abbreviation || "")) ? team.abbreviation : "";
    if (abbr) out[name] = abbr;
    try { await cache?.put(key, new Response(abbr, { headers: { "cache-control": `public, max-age=${abbr ? 604800 : 86400}` } })); } catch {}
  }));
  return json({ success: true, teams: out }, 200, { "cache-control": "public, max-age=3600" });
}

async function playerPhoto(request, env) {
  const params = new URL(request.url).searchParams;
  const name = params.get("name")?.trim() || "";
  // Emails can't hide a missing image, so ?fallback=1 sends the site icon instead of a 404.
  if (params.get("fallback") === "1") { const u = new URL(request.url); u.searchParams.delete("fallback"); const r = await playerPhoto(new Request(u.toString(), request), env); return r.ok ? r : Response.redirect(`${u.origin}/icon-192.png`, 302); }
  const sport = params.get("sport") === "NBA" ? "NBA" : "NFL";
  if (!/^[A-Za-z .'-]{2,80}$/.test(name)) return new Response("", { status: 404 });
  // Same lookup as the X cards (saved ESPN ids, then ESPN search with the
  // headers it now requires; plain requests got 403s, so the site showed no
  // photos). Each photo is cached a week, and a miss for an hour.
  const cache = typeof caches !== "undefined" ? caches.default : null, key = new Request(`https://cache.betthisguy.com/player-photo-v2/${sport}/${encodeURIComponent(normalizedName(name))}`);
  try { const hit = await cache?.match(key); if (hit) return hit; } catch {}
  await savedEspnIds(env, sport === "NBA" ? "nba" : "nfl").catch(() => {});
  const shot = await playerHeadshot(name, sport, true).catch(() => null);
  const response = shot
    ? new Response(shot.bytes, { headers: { "content-type": shot.type, "cache-control": "public, max-age=604800, stale-while-revalidate=86400" } })
    : new Response("", { status: 404, headers: { "cache-control": "public, max-age=3600" } });
  try { await cache?.put(key, response.clone()); } catch {}
  return response;
}

__LIVE_SERVER__
__STATS_SHARED__
__RECORDS_SERVER__
__ACCOUNTS_SERVER__

function auditRecordId(value) {
  const id = String(value || "").trim();
  return /^[A-Za-z0-9._|:-]{8,220}$/.test(id) ? id : null;
}

const recordMarketKeys = {
  "Passing Yards": ["player_pass_yds", "player_pass_yds_q1", "player_pass_yds_alternate"],
  "Passing Touchdowns": ["player_pass_tds", "player_pass_tds_alternate"],
  "Pass Completions": ["player_pass_completions", "player_pass_completions_alternate"],
  "Pass Attempts": ["player_pass_attempts", "player_pass_attempts_alternate"],
  "Interceptions Thrown": ["player_pass_interceptions", "player_pass_interceptions_alternate"],
  "Rushing Yards": ["player_rush_yds", "player_rush_yds_alternate"],
  "Rush Attempts": ["player_rush_attempts", "player_rush_attempts_alternate"],
  "Longest Rush": ["player_rush_longest", "player_rush_longest_alternate"],
  "Receiving Yards": ["player_reception_yds", "player_reception_yds_alternate"],
  "Receptions": ["player_receptions", "player_receptions_alternate"],
  "Longest Reception": ["player_reception_longest", "player_reception_longest_alternate"],
  "Rush + Receiving Yards": ["player_rush_reception_yds", "player_rush_reception_yds_alternate"],
  "Rush + Receiving Touchdowns": ["player_rush_reception_tds", "player_rush_reception_tds_alternate"],
  "Touchdowns": ["player_tds", "player_tds_over"],
  "Anytime Touchdown": ["player_anytime_td"],
  "Sacks": ["player_sacks", "player_sacks_alternate"],
  "Solo Tackles": ["player_solo_tackles"],
  "Tackles + Assists": ["player_tackles_assists", "player_tackles_assists_alternate"],
  "Defensive Interceptions": ["player_defensive_interceptions"],
  "Field Goals": ["player_field_goals", "player_field_goals_alternate"],
  "PATs": ["player_pats", "player_pats_alternate"],
  "Kicking Points": ["player_kicking_points", "player_kicking_points_alternate"],
};

function recordStatNumber(row, keys) {
  for (const key of keys) {
    const value = BTGStats.number(row?.[key]);
    if (value !== null) return value;
  }
  return null;
}

function recordGameDate(row) {
  const game = row?.game || {};
  return game.date || game.datetime || game.start_time || row?.date || row?.game_date || null;
}

function sameRecordGame(row, gameTime) {
  const actual = Date.parse(recordGameDate(row) || "");
  const expected = Date.parse(gameTime || "");
  if (!Number.isFinite(actual) || !Number.isFinite(expected)) return false;
  return Math.abs(actual - expected) <= 36 * 60 * 60 * 1000;
}

function sameInitialAndSurname(a,b){
  const parts=name=>String(name||'').replace(/,?\s+(Jr|Sr|II|III|IV|V)\.?$/i,'').trim().split(/\s+/).filter(Boolean);
  const x=parts(a),y=parts(b);
  return x.length>1&&y.length>1&&normalizedName(x.at(-1))===normalizedName(y.at(-1))&&normalizedName(x[0])[0]===normalizedName(y[0])[0];
}

async function recordGameBoxscore(record,env,signal,cache){
  const time=Date.parse(record.gameTime||''),teams=String(record.team||'').split(/\s*·\s*(?:@|vs)\s*/).map(normalizedName);
  if(!Number.isFinite(time)||teams.length!==2||teams.some(team=>!team))return undefined;
  if(time>Date.now())return null;
  const nba=String(record.sport||'').toUpperCase()==='NBA',stateOf=nba?nbaGameState:nflGameState;
  const day=new Date(time).toISOString().slice(0,10),key=`scoreboard|${nba?'nba':'nfl'}|${day}`;
  // NBA games are dated in US Eastern time, so a late tip-off (after 8pm ET)
  // falls on the previous UTC day: ask for both.
  if(!cache.has(key))cache.set(key,nba?nbaRequest(`/games?${new URLSearchParams([['dates[]',new Date(time-86400000).toISOString().slice(0,10)],['dates[]',day],['per_page','100']])}`,env.BALLDONTLIE_API_KEY,signal):bdlRequest(`/nfl/v1/games?${new URLSearchParams({'dates[]':day,per_page:'100'})}`,env.BALLDONTLIE_API_KEY,signal));
  const payload=await cache.get(key);
  const sameTeams=game=>[game.home_team,game.visitor_team].every(team=>teams.includes(normalizedName(team?.full_name)));
  const matches=(payload?.data||[]).filter(game=>sameTeams(game)&&(nba?Math.abs((nbaTipoff(game)??Date.parse(`${game.date}T23:00:00Z`))-time)<18*3600000:Math.abs(Date.parse(game.date)-time)<6*3600000));
  if(matches.length!==1)return null;
  const game=matches[0];
  if(!['final','in_progress'].includes(stateOf(game)))return null;
  const boxKey=`boxscore|${game.id}`;
  if(!cache.has(boxKey))cache.set(boxKey,(async()=>{
    const rows=[],seen=new Set();let cursor=null;
    for(let page=0;page<10;page++){
      const params=new URLSearchParams({'game_ids[]':String(game.id),per_page:'100'});if(cursor)params.set('cursor',String(cursor));
      const data=nba?await nbaRequest(`/stats?${params}`,env.BALLDONTLIE_API_KEY,signal):await bdlRequest(`/nfl/v1/stats?${params}`,env.BALLDONTLIE_API_KEY,signal);
      rows.push(...(data.data||[]).filter(row=>String(row.game?.id)===String(game.id)));
      cursor=data.meta?.next_cursor;if(!cursor)return rows;if(seen.has(cursor))break;seen.add(cursor);
    }
    throw new Error('Incomplete grading box score');
  })());
  const rows=await cache.get(boxKey),wanted=normalizedName(record.player);
  let found=rows.filter(row=>normalizedName(playerLabel(row.player))===wanted);
  // Feeds disagree on first names (Andres vs Andy). Within one game, a unique
  // last name plus first initial is the same player.
  if(!found.length)found=rows.filter(row=>sameInitialAndSurname(playerLabel(row.player),record.player));
  if(found.length!==1)return {game,scoreboardFinal:stateOf(game)==='final',scoreboardState:stateOf(game),missingPlayerStats:true,boxMatches:found.length,boxRowCount:rows.length};
  return {...found[0],scoreboardFinal:stateOf(game)==='final',scoreboardState:stateOf(game)};
}

// NFL: when a played-in game's stat is blank, it's 0 (books grade any snap
// as action). A whole blank row, no row in a full final box score, or (Nov 3)
// the stat's own group blank while he recorded something else: J.K. Dobbins
// had carries and a TD but no catches, and his receiving yards came back
// blank, so an Over 4.5 sat ungraded. Catch, rush and pass stats only.
// NFL snap counts (Nov 23, Tim: "we need to be able to check snap counts"). nflverse publishes
// every player's offense, defense and special-teams snaps per game (from Pro Football Reference),
// usually by the next morning: one CSV per season on GitHub. A player missing from the box score
// either played without a stat (a blocking tight end: the bet counts, 0) or didn't play (no action).
// The snaps decide which. known=false while the game isn't in the file yet.
const NFL_SNAPS_URL=season=>`https://github.com/nflverse/nflverse-data/releases/download/snap_counts/snap_counts_${season}.csv`;
const nflSnapsCache=new Map();
async function nflSnapsIndex(season){
  const hit=nflSnapsCache.get(season);if(hit&&Date.now()-hit.at<30*60000)return hit;
  const r=await fetch(NFL_SNAPS_URL(season),{cf:{cacheTtl:1800,cacheEverything:true},signal:AbortSignal.timeout(20000)});
  if(!r.ok)throw new Error(`snap counts ${r.status}`);
  const lines=(await r.text()).split(/\r?\n/),head=lines[0].split(',').map(h=>h.replace(/"/g,'')),ix=k=>head.indexOf(k);
  const iP=ix('player'),iG=ix('pfr_game_id'),iT=ix('team'),iO=ix('offense_snaps'),iD=ix('defense_snaps'),iS=ix('st_snaps');
  const byPlayer=new Map(),dayTeams=new Map();
  for(const line of lines.slice(1)){const c=line.split(',').map(v=>v.replace(/"/g,''));if(c.length<head.length)continue;
    const row={date:String(c[iG]).slice(0,8),team:c[iT],snaps:(Number(c[iO])||0)+(Number(c[iD])||0)+(Number(c[iS])||0)},name=normalizedName(c[iP]);
    if(!byPlayer.has(name))byPlayer.set(name,[]);byPlayer.get(name).push(row);
    if(!dayTeams.has(row.date))dayTeams.set(row.date,new Set());dayTeams.get(row.date).add(row.team)}
  const out={at:Date.now(),byPlayer,dayTeams};nflSnapsCache.set(season,out);return out;
}
async function nflSnaps(player,gameTime){
  const t=Date.parse(gameTime);if(!Number.isFinite(t)||!player)return {known:false};
  const d=new Date(t),season=d.getUTCMonth()<2?d.getUTCFullYear()-1:d.getUTCFullYear();
  const day=d.toLocaleDateString('en-CA',{timeZone:'America/New_York'}).replace(/-/g,'');
  const idx=await nflSnapsIndex(season),rows=idx.byPlayer.get(normalizedName(player))||[],mine=rows.find(r=>r.date===day);
  if(mine)return {known:true,snaps:mine.snaps,team:mine.team};
  // Not listed that day: no snaps, if his team's game is in the file (his latest team this season).
  const team=rows.length?rows[rows.length-1].team:null;
  return team&&idx.dayTeams.get(day)?.has(team)?{known:true,snaps:0,team}:{known:false};
}
function nflZeroStat(market,row){
  const m=String(market||'').trim().toLowerCase(),all=['receptions','receiving_targets','rushing_attempts','passing_attempts','passing_completions'];
  if(!/^(receptions|receiving yards|rushing yards|rush attempts|rush \+ receiving yards|passing yards|pass completions|pass attempts)$/.test(m)||!row)return false;
  if(row.missingPlayerStats)return row.boxMatches===0&&Number(row.boxRowCount)>=20;
  if(!all.some(k=>Number(row[k])>0))return true;
  const group=/^(receptions|receiving yards)$/.test(m)?['receptions','receiving_targets']:/^(rushing yards|rush attempts)$/.test(m)?['rushing_attempts']:/^(passing yards|pass completions|pass attempts)$/.test(m)?['passing_attempts','passing_completions']:null;
  return Boolean(group)&&group.every(k=>!(Number(row[k])>0))&&all.filter(k=>!group.includes(k)).some(k=>Number(row[k])>0);
}
async function recordPlayerStats(record, env, signal, cache=new Map()) {
  const gameRow=await recordGameBoxscore(record,env,signal,cache);
  if(gameRow!==undefined&&!gameRow?.missingPlayerStats)return gameRow;
  const sport = String(record?.sport || "NFL").toUpperCase();
  const config = BDL_SPORTS[sport];
  if (!config?.stats || !record?.player || !record?.gameTime) return null;
  const player = await findStatsPlayer(sport, record.player, record.team || "", env.BALLDONTLIE_API_KEY);
  if (!player) return gameRow===undefined?null:gameRow;
  if(gameRow?.missingPlayerStats)return {...gameRow,player,player_id:player.id};
  const query = new URLSearchParams({ per_page: "100" });
  query.append("player_ids[]", String(player.id));
  if (sport === "NFL") {
    query.append("season_types[]", "2");
    query.append("season_types[]", "3");
    const now = new Date();
    const season = now.getUTCMonth() < 2 ? now.getUTCFullYear() - 1 : now.getUTCFullYear();
    query.append("seasons[]", String(season));
    query.append("seasons[]", String(season - 1));
  } else if (sport === "NBA") {
    query.append("seasons[]", String(nbaSeason(new Date(record.gameTime))));
  }
  const pages = [];
  let cursor = null;
  for (let page = 0; page < 6; page += 1) {
    const pageQuery = new URLSearchParams(query);
    if (cursor) pageQuery.set("cursor", String(cursor));
    const payload = sport === "NBA" ? await nbaRequest(`/stats?${pageQuery}`, env.BALLDONTLIE_API_KEY, signal) : await bdlRequest(`${config.stats}?${pageQuery}`, env.BALLDONTLIE_API_KEY, signal);
    pages.push(payload);
    cursor = payload?.meta?.next_cursor || payload?.meta?.nextCursor || null;
    if (!cursor) break;
  }
  const rows = pages.flatMap(page => Array.isArray(page?.data) ? page.data : page?.data ? [page.data] : []).filter(row => {
    const game = row?.game || {};
    const state = String(game.status_state || game.status || "").toLowerCase();
    const phase=String(game.season_type||game.game_type||"").toLowerCase();
    return !/preseason|exhibition|pro bowl|all.star/.test(phase) && phase!=="1" && sameRecordGame(row, record.gameTime);
  });
  return rows.sort((a, b) => Date.parse(recordGameDate(b) || "") - Date.parse(recordGameDate(a) || ""))[0] || null;
}

function touchdownPlay(play){
  const text=`${play?.type_slug||''} ${play?.type_text||''} ${play?.text||''} ${play?.short_text||''}`;
  return Boolean(play?.scoring_play&&/touchdown/i.test(text));
}

function touchdownScorerIds(play){
  const participants=Array.isArray(play?.participants)?play.participants:[];
  const preferred=participants.filter(item=>/receiver|rusher|runner|returner|interceptor|recovery|scorer/i.test(String(item?.type||'')));
  const eligible=preferred.length?preferred:participants.filter(item=>!/passer|thrower|kicker|holder|snapper/i.test(String(item?.type||'')));
  return new Set(eligible.map(item=>String(item?.player_id??item?.player?.id??'')).filter(Boolean));
}

async function recordGamePlays(row,env,signal,cache){
  const gameId=row?.game?.id;
  if(!gameId||!env.BALLDONTLIE_API_KEY)return null;
  const key=`plays|${gameId}`;
  if(!cache.has(key))cache.set(key,(async()=>{
    const plays=[],seen=new Set();let cursor=null;
    for(let page=0;page<12;page++){
      const params=new URLSearchParams({game_id:String(gameId),per_page:'100'});if(cursor)params.set('cursor',String(cursor));
      const payload=await bdlRequest(`/nfl/v1/plays?${params}`,env.BALLDONTLIE_API_KEY,signal);
      plays.push(...(payload?.data||[]));cursor=payload?.meta?.next_cursor;
      if(!cursor)return plays;if(seen.has(cursor))break;seen.add(cursor);
    }
    throw new Error('Incomplete grading play-by-play');
  })().catch(error=>{console.warn('record_plays_unavailable',{status:error.status||null,message:error.message});return null}));
  return cache.get(key);
}

async function touchdownMarketValue(leg,row,env,signal,cache){
  if(!row||!(row.scoreboardFinal||nflGameState(row.game||{})==='final'))return null;
  // A finished game always has plays; an empty list is a feed gap, not zero.
  const plays=await recordGamePlays(row,env,signal,cache);if(!plays?.length)return null;
  const scores=plays.filter(touchdownPlay);if(!scores.length)return 0;
  const market=String(leg.market||'').toLowerCase(),target=/d\/st$/i.test(String(leg.player||''))?null:String(row.player_id??row.player?.id??'');
  const teamName=normalizedName(String(leg.player||'').replace(/\s+d\/st$/i,''));
  const scored=play=>{
    if(target)return touchdownScorerIds(play).has(target);
    const playTeam=normalizedName(play?.team?.full_name||'');
    const defensive=/interception|fumble|kickoff|punt|blocked|return/i.test(`${play?.type_slug||''} ${play?.type_text||''} ${play?.text||''}`);
    return Boolean(teamName&&playTeam===teamName&&defensive);
  };
  if(market==='first touchdown')return scored(scores[0])?1:0;
  if(market==='last touchdown')return scored(scores.at(-1))?1:0;
  return scores.reduce((total,play)=>total+(scored(play)?1:0),0);
}

async function playByPlayMarketValue(leg,row,env,signal,cache){
  if(!row||!(row.scoreboardFinal||nflGameState(row.game||{})==='final'))return null;
  // A finished game always has plays; an empty list is a feed gap, not zero.
  const plays=await recordGamePlays(row,env,signal,cache);if(!plays?.length)return null;
  const market=({'field goals made':'field goals','extra points':'pats'})[String(leg.market||'').toLowerCase()]||String(leg.market||'').toLowerCase(),target=String(row.player_id??row.player?.id??'');
  const nameParts=String(leg.player||'').replace(/\b(Jr\.?|Sr\.?|II|III|IV)\b/gi,'').trim().split(/\s+/).filter(Boolean);
  const textMarker=normalizedName(`${nameParts[0]?.[0]||''}${nameParts.at(-1)||''}`);
  const hasPlayer=(play,role)=>{
    const participants=Array.isArray(play?.participants)?play.participants:[];
    if(target&&participants.some(item=>String(item?.player_id??item?.player?.id??'')===target&&(!role||role.test(String(item?.type||'')))))return true;
    const playText=normalizedName(`${play?.text||''} ${play?.short_text||''}`);
    // Feeds write either "A.Trautman" or "Adam Trautman" in play text.
    const fullName=normalizedName(nameParts.join(' '));
    return Boolean(textMarker&&playText.includes(textMarker)||fullName.length>5&&playText.includes(fullName));
  };
  if(market==='sacks')return plays.filter(play=>/sack/i.test(`${play?.type_slug||''} ${play?.type_text||''}`)&&hasPlayer(play,/sack|tackler|defender/i)).length;
  const fieldGoals=plays.filter(play=>play?.scoring_play&&/field.?goal/i.test(`${play?.type_slug||''} ${play?.type_text||''} ${play?.text||''}`)&&hasPlayer(play,/kick/i)).length;
  const extraPoints=plays.filter(play=>play?.scoring_play&&/extra.?point|\bpat\b/i.test(`${play?.type_slug||''} ${play?.type_text||''} ${play?.text||''}`)&&hasPlayer(play,/kick/i)).length;
  if(market==='field goals')return fieldGoals;
  if(market==='pats')return extraPoints;
  if(market==='kicking points')return fieldGoals*3+extraPoints;
  const catches=plays.filter(play=>/pass.?reception|complete/i.test(`${play?.type_slug||''} ${play?.type_text||''}`)&&hasPlayer(play,/receiver|reception/i));
  if(market==='longest reception'){
    const yards=catches.map(play=>BTGStats.number(play?.stat_yardage)).filter(value=>value!==null);
    return yards.length?Math.max(...yards):0;
  }
  if(market==='receptions'){
    // Zero catches only counts when the player is known to have played: a
    // box-score row of his own or any play naming him. Otherwise he may have
    // been inactive, which books void.
    if(catches.length)return catches.length;
    return !row.missingPlayerStats||plays.some(play=>hasPlayer(play))?0:null;
  }
  return null;
}

function recordMarketValue(record, row) {
  return BTGStats.metric(record, row).value;
}

function gradeRecordSide(side, line, value) {
  return BTGStats.grade(side, line, value);
}

const earlyCushion=market=>/points/i.test(String(market||''))&&!/touchdown|tds/i.test(String(market||''))?3.5:1.5;
const EARLY_MARKETS=/^(points|rebounds|3-pointers made|blocks|steals|turnovers|blocks \+ steals|points \+ rebounds \+ assists|points \+ rebounds|points \+ assists|rebounds \+ assists|receptions|rush attempts|pass attempts|pass completions|interceptions thrown|passing touchdowns|rushing touchdowns|receiving touchdowns|rush \+ receiving touchdowns|pass \+ rush \+ receiving tds|longest reception|longest rush|longest pass completion|sacks|solo tackles|tackles \+ assists|assists|defensive interceptions|field goals made|field goals|extra points|kicking points)$/i;
async function gradePublicRecord(record, env, statsCache, signal) {
  const selections=record.kind === 'parlay'?recordLegs(record):[{...recordLegs(record)[0],player:record.player,market:record.market,side:record.side,line:record.line,odds:record.odds,sport:record.sport,gameTime:record.gameTime||record.game_time}];
  const rawLegs = selections.map(leg => {const {legs_json,legs,...selection}=leg;return {...selection,gameTime:leg.gameTime||leg.game_time||record.game_time}});
  if (!rawLegs.length) return null;
  const results = [], provisionalResults = [];
  record.provisionalResult = null;
  record.gradedLegs = [];
  for (const leg of rawLegs) {
    // Ruled out before kickoff (voidRuledOut): no action, stake back.
    if(leg.voided){results.push('push');provisionalResults.push('push');record.gradedLegs.push({...leg,result:'push',actualValue:null,voided:true,boxScoreFinal:true});continue}
    const cacheKey = `${leg.player}|${leg.gameTime}|${leg.market}`;
    let row = statsCache.get(cacheKey);
    if (row === undefined) {
      const sharedKey = `${leg.player}|${leg.gameTime}|boxscore`;
      if (!statsCache.has(sharedKey)) statsCache.set(sharedKey, recordPlayerStats(leg, env, signal,statsCache).catch(error => { console.warn('record_stats_unavailable', {status:error.status||null, message:error.message}); return null; }));
      row = await statsCache.get(sharedKey);
      statsCache.set(cacheKey, row || null);
    }
    const nba=String(leg.sport||record.sport||'').toUpperCase()==='NBA';
    // Final per the league's own scoreboard format.
    const gameFinal=r=>Boolean(r&&(r.scoreboardFinal||(nba?nbaGameState(r.game||{}):nflGameState(r.game||{}))==='final'));
    let finished = gameFinal(row);
    // The scoreboard can finish before the game embedded in player stats.
    if(row && !nba && !finished && row.game?.id && env.BALLDONTLIE_API_KEY){
      const day=String(recordGameDate(row)||'').slice(0,10),gameKey=`scoreboard|${day}`;
      if(/^\d{4}-\d{2}-\d{2}$/.test(day)){
        if(!statsCache.has(gameKey))statsCache.set(gameKey,bdlRequest(`/nfl/v1/games?${new URLSearchParams({'dates[]':day,per_page:'100'})}`,env.BALLDONTLIE_API_KEY,signal).catch(()=>null));
        const payload=await statsCache.get(gameKey),game=payload?.data?.find(item=>String(item.id)===String(row.game.id));
        finished=Boolean(game&&nflGameState(game)==='final');
      }
    }
    let observedValue = finished ? recordMarketValue(leg,row) : null;
    // NBA: a player who didn't play (no minutes, or missing from the final
    // box score a day later) is no action at the books, so the leg is a push.
    let voided=false;
    if(nba&&finished&&(row.missingPlayerStats?Date.now()-Date.parse(leg.gameTime)>24*3600000:!BTGStats.nbaPlayed(row))){voided=true;observedValue=null}
    if(finished&&/^(anytime touchdown|touchdowns|first touchdown|last touchdown)$/i.test(leg.market)){
      const playValue=await touchdownMarketValue(leg,row,env,signal,statsCache);
      if(playValue!==null)observedValue=playValue;
    }
    if(finished&&observedValue===null&&/^(sacks|field goals|field goals made|pats|extra points|kicking points|longest reception|receptions)$/i.test(leg.market)){
      const playValue=await playByPlayMarketValue(leg,row,env,signal,statsCache);
      if(playValue!==null)observedValue=playValue;
    }
    // NFL: a player who wasn't ruled out but has no row in a full final box
    // score, or a row with the stat left blank, played without recording it
    // (books grade any snap as action), so he has 0. Catch, rush and pass
    // stats only (never kickers or touchdowns). Wait 4 hours after kickoff
    // so late box-score fixes land.
    let noStats=false,snapWait=false;
    // No row in the box score: the snap count says whether he played (0 snaps: no action, Nov 23).
    // Until the game is in the snap file, wait (up to 4 days, then the old rule: played, 0).
    if(!nba&&finished&&observedValue===null&&!voided&&row?.missingPlayerStats&&nflZeroStat(leg.market,row)&&typeof nflSnaps==='function'){
      const s=await nflSnaps(leg.player,leg.gameTime).catch(()=>({known:false}));
      if(s.known&&!(s.snaps>0)){voided=true;observedValue=null}
      else if(!s.known&&Date.now()-Date.parse(leg.gameTime)<4*86400000)snapWait=true;
    }
    if(!nba&&finished&&!voided&&!snapWait&&observedValue===null&&nflZeroStat(leg.market,row)&&BTGStats.supports(leg)&&Date.now()-Date.parse(leg.gameTime)>4*3600000){observedValue=0;noStats=true}
    // Stats that only go up (not yards: a loss of yards can lower them): once
    // the live box score passes the line, the bet is decided, so it settles
    // now (Under lost, Over won) instead of waiting for the final.
    let decidedEarly=false;
    if(!finished&&observedValue===null&&row&&!row.missingPlayerStats&&EARLY_MARKETS.test(String(leg.market||''))&&['Over','Under'].includes(leg.side)){
      const live=BTGStats.number(recordMarketValue(leg,row));
      // Dec 2 (Dillon Brooks Over 3.5 rebounds): the live feed showed a 4th rebound in the 2nd quarter, then
      // took it back (final 3), after we had posted a HIT. An early call now needs a cushion of one
      // reassigned stat: a basket (3) for points markets, one of anything else.
      if(live!==null&&live>=Number(leg.line)+earlyCushion(leg.market)){observedValue=live;decidedEarly=true}
    }
    // Live sweats (Nov 9): the number so far and the period, for the X drafts.
    const liveNow=!finished&&row&&!row.missingPlayerStats?BTGStats.number(recordMarketValue(leg,row)):null;
    let minimumOnly=false;
    // Reported scoring components establish an over hit even when the feed
    // omits other touchdown categories. Missing components never imply zero.
    if(observedValue===null&&row&&/^(anytime touchdown|touchdowns)$/i.test(leg.market)){
      const components=['rushing_touchdowns','receiving_touchdowns','fumbles_touchdowns','interception_touchdowns','kick_return_touchdowns','punt_return_touchdowns'].map(key=>BTGStats.number(row[key])).filter(value=>value!==null);
      const minimum=components.reduce((sum,value)=>sum+value,0);
      if(components.length&&minimum>Number(leg.line)){observedValue=minimum;minimumOnly=true}
    }
    const value = gameFinal(row) ? observedValue : null;
    const result = voided?'push':gradeRecordSide(leg.side, leg.line, value);
    results.push(result);
    const provisional=voided?'push':gradeRecordSide(leg.side,leg.line,observedValue);
    provisionalResults.push(provisional);
    const pendingReason=!provisional?(Date.parse(leg.gameTime)>Date.now()?'Game not started':!row?'Player stats not available':!finished?'Game in progress':!BTGStats.supports(leg)?'Market needs play-by-play verification':'Required stat not reported'):null;
    // A short, stat-free note on why a finished leg could not be graded.
    const evidence=pendingReason&&row?{box:row.missingPlayerStats?`no unique row (${row.boxMatches??'?'} of ${row.boxRowCount??'?'})`:'matched',playerId:row.player_id??row.player?.id??null,statFields:Object.keys(row).filter(key=>/field_goal|extra_point|recept|kicking|total_points/.test(key)).map(key=>`${key}=${row[key]}`).slice(0,8),plays:row.game?.id?(await recordGamePlays(row,env,signal,statsCache))?.length??null:null}:undefined;
    record.gradedLegs.push({...leg, result:provisional||'pending', actualValue:observedValue, ...(nba&&row&&!row.missingPlayerStats&&BTGStats.nbaMinutes?{minutes:BTGStats.nbaMinutes(row)}:{}), minimumOnly,...(decidedEarly?{decidedEarly}:{}),pendingReason,...(evidence?{evidence}:{}),...(voided?{voided,voidReason:'Did not play'}:{}),...(noStats?{noStats}:{}),boxScoreFinal:gameFinal(row),...(liveNow!=null?{liveValue:liveNow,livePeriod:Number(row?.game?.period)||null}:{})});
  }
  const aggregate=values=>values.includes('lost')?'lost':values.every(value=>value==='push')?'push':values.every(value=>value==='won'||value==='push')?'won':null;
  record.provisionalResult=record.kind==='parlay'?aggregate(provisionalResults):provisionalResults[0];
  if (record.kind === "parlay") {
    if (results.includes("lost")) return "lost";
    if (results.every(result => result === "push")) return "push";
    return results.every(result => result === "won" || result === "push") ? "won" : null;
  }
  return results[0];
}

function recordLegs(record) {
  try { return Array.isArray(record?.legs) ? record.legs : JSON.parse(record?.legs_json || "[]"); } catch { return []; }
}

function officialRecord(record) {
  return record?.source === VERIFIED_RECORD_SOURCE && ["prop","parlay"].includes(record.kind);
}

const historicalReplayRecords = [
  {
    id: "parlay|historical-replay|bills-lions|knox-palmer",
    kind: "parlay", sport: "NFL", combinedOdds: 360, gameId: "NFL--56e8897681915f7ec92baeee952bb1ae",
    gameTime: "2026-09-18T00:17:36.000Z", postedAt: "2026-09-18T15:36:36.827Z", result: "lost",
    note: "Historical replay from the recorded last-night prop snapshot; not a previously published pregame parlay.",
    legs: [
      { player: "Dawson Knox", market: "Receptions", side: "Over", line: 1.5, odds: 160, actualValue: 1, team: "Buffalo Bills", gameId: "NFL--56e8897681915f7ec92baeee952bb1ae", gameTime: "2026-09-18T00:17:36.000Z" },
      { player: "Joshua Palmer", market: "Receptions", side: "Over", line: 1.5, odds: -130, actualValue: 1, team: "Buffalo Bills", gameId: "NFL--56e8897681915f7ec92baeee952bb1ae", gameTime: "2026-09-18T00:17:36.000Z" },
    ],
  },
  {
    id: "parlay|historical-replay|bills-lions|goff-knox",
    kind: "parlay", sport: "NFL", combinedOdds: 589, gameId: "NFL--56e8897681915f7ec92baeee952bb1ae",
    gameTime: "2026-09-18T00:17:36.000Z", postedAt: "2026-09-18T15:36:36.827Z", result: "lost",
    note: "Historical replay from the recorded last-night prop snapshot; not a previously published pregame parlay.",
    legs: [
      { player: "Jared Goff", market: "Passing Touchdowns", side: "Over", line: 2.5, odds: 165, actualValue: 4, team: "Detroit Lions", gameId: "NFL--56e8897681915f7ec92baeee952bb1ae", gameTime: "2026-09-18T00:17:36.000Z" },
      { player: "Dawson Knox", market: "Receptions", side: "Over", line: 1.5, odds: 160, actualValue: 1, team: "Buffalo Bills", gameId: "NFL--56e8897681915f7ec92baeee952bb1ae", gameTime: "2026-09-18T00:17:36.000Z" },
    ],
  },
  {
    id: "parlay|historical-replay|bills-lions|goff-palmer",
    kind: "parlay", sport: "NFL", combinedOdds: 369, gameId: "NFL--56e8897681915f7ec92baeee952bb1ae",
    gameTime: "2026-09-18T00:17:36.000Z", postedAt: "2026-09-18T15:36:36.827Z", result: "lost",
    note: "Historical replay from the recorded last-night prop snapshot; not a previously published pregame parlay.",
    legs: [
      { player: "Jared Goff", market: "Passing Touchdowns", side: "Over", line: 2.5, odds: 165, actualValue: 4, team: "Detroit Lions", gameId: "NFL--56e8897681915f7ec92baeee952bb1ae", gameTime: "2026-09-18T00:17:36.000Z" },
      { player: "Joshua Palmer", market: "Receptions", side: "Over", line: 1.5, odds: -130, actualValue: 1, team: "Buffalo Bills", gameId: "NFL--56e8897681915f7ec92baeee952bb1ae", gameTime: "2026-09-18T00:17:36.000Z" },
    ],
  },
];

async function ensureHistoricalReplayRecords(env) {
  if (!env.DB) return;
  for (const record of historicalReplayRecords) {
    await env.DB.prepare("INSERT OR IGNORE INTO public_recommendations (id, kind, sport, combined_odds, game_id, game_time, legs_json, posted_at, status, result, settled_at, source, verification_note) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'final', ?, ?, 'historical-replay', ?)")
      .bind(record.id, record.kind, record.sport, record.combinedOdds, record.gameId, record.gameTime, JSON.stringify(record.legs), record.postedAt, record.result, "2026-09-18T16:00:00.000Z", record.note).run();
  }
}

function oddsEventId(value) {
  const text = String(value || "");
  return text.includes("--") ? text.split("--").slice(1).join("--") : text;
}

function closingOffer(event, leg) {
  const keys = Object.entries(recordLabels).filter(([,label])=>label===leg.market).flatMap(([key])=>[key,`${key}_alternate`]);
  if(!keys.length)return null;
  const wantedPlayer = normalizedName(leg.player);
  const wantedSide = String(leg.side || "").toLowerCase() === "under" ? "under" : "over";
  const offers = [], moved = [], wantedLine = Number(leg.line);
  for (const bookmaker of event?.bookmakers || []) {
    for (const market of bookmaker.markets || []) {
      if (keys.length && !keys.includes(market.key)) continue;
      for (const outcome of market.outcomes || []) {
        const player = normalizedName(outcome.description || outcome.player || "");
        const side = String(outcome.name || "").toLowerCase();
        const point = BTGStats.number(outcome.point);
        if (!player || !wantedPlayer || !(player === wantedPlayer || player.includes(wantedPlayer) || wantedPlayer.includes(player))) continue;
        if (!side.includes(wantedSide)) continue;
        const price = Number(outcome.price);
        if (!Number.isFinite(price)) continue;
        if (Number.isFinite(wantedLine) && Number.isFinite(point) && Math.abs(point - wantedLine) > 0.01) {
          // Main (non-alternate) lines only: they are where the market settled.
          if (!market.key.endsWith("_alternate")) moved.push({ book: bookmaker.key || bookmaker.title, line: point, odds: price });
          continue;
        }
        offers.push({ line: Number.isFinite(point) ? point : wantedLine, odds: price });
      }
    }
  }
  const exact = offers.sort((a, b) => b.odds - a.odds)[0];
  if (exact || !moved.length) return exact || null;
  // Our line is gone: record the line most books moved to (nearest ours on a
  // tie) and the best price there, so the record can say the line moved.
  const books = new Map();
  for (const offer of moved) books.set(offer.line, new Set([...(books.get(offer.line) || []), offer.book]));
  const line = [...books.keys()].sort((a, b) => books.get(b).size - books.get(a).size || Math.abs(a - wantedLine) - Math.abs(b - wantedLine))[0];
  return { line, odds: Math.max(...moved.filter(offer => offer.line === line).map(offer => offer.odds)) };
}

async function captureClosingLines(env) {
  if (!env.THE_ODDS_API_KEY || !env.DB) return;
  const now = Date.now();
  const pending = await env.DB.prepare("SELECT * FROM public_recommendations WHERE source = 'market-verified-v2' AND closing_captured_at IS NULL AND game_time > ? AND game_time <= ? ORDER BY game_time ASC LIMIT 24").bind(new Date(now).toISOString(),new Date(now+20*60000).toISOString()).all();
  const candidates = (pending.results || []).filter(record => {
    const kickoff = Date.parse(record.game_time);
    return Number.isFinite(kickoff) && kickoff <= now + 20 * 60 * 1000 && kickoff >= now - 6 * 60 * 60 * 1000;
  });
  const events = new Map();
  for (const record of candidates) {
    const legs = record.kind === "parlay" ? recordLegs(record) : [{ gameId: record.game_id, player: record.player, market: record.market, side: record.side, line: record.line }];
    for (const leg of legs) {
      const eventId = leg.gameId || record.game_id;
      if (!eventId || events.has(eventId)) continue;
      try { events.set(eventId, await fetchEventOdds(record.sport === "NBA" ? NBA_SPORT : SPORTS_BY_LABEL.NFL, oddsEventId(eventId), env.THE_ODDS_API_KEY, true)); } catch { events.set(eventId, null); }
    }
  }
  for (const record of candidates) {
    const legs = record.kind === "parlay" ? recordLegs(record) : [{ gameId: record.game_id, player: record.player, market: record.market, side: record.side, line: record.line, odds: record.odds }];
    let captured = 0;
    const updatedLegs = legs.map(leg => {
      const offer = closingOffer(events.get(leg.gameId || record.game_id), leg);
      if (!offer) return leg;
      captured += 1;
      return { ...leg, closingLine: offer.line, closingOdds: offer.odds, closingCapturedAt: new Date().toISOString() };
    });
    if (!captured) continue;
    const capturedAt = new Date().toISOString();
    if (record.kind === "parlay") {
      await env.DB.prepare("UPDATE public_recommendations SET legs_json = ?, closing_captured_at = ? WHERE id = ? AND closing_captured_at IS NULL").bind(JSON.stringify(updatedLegs), capturedAt, record.id).run();
    } else {
      const leg = updatedLegs[0];
      await env.DB.prepare("UPDATE public_recommendations SET closing_line = ?, closing_odds = ?, closing_captured_at = ? WHERE id = ? AND closing_captured_at IS NULL").bind(leg.closingLine, leg.closingOdds, capturedAt, record.id).run();
    }
  }
}

function recordSettlementState(record,normalized,finalResult,now=Date.now()){
  const result=finalResult||normalized.provisionalResult;
  if(!result)return {status:'pending',result:null,settledAt:null,legs:normalized.gradedLegs};
  const previous=recordLegs(record),signature=legs=>JSON.stringify(legs.map(leg=>[leg.player,leg.market,leg.side,leg.line,leg.actualValue,leg.result,leg.boxScoreFinal]));
  const unchanged=record.status==='provisional'&&record.result===result&&signature(previous)===signature(normalized.gradedLegs);
  const firstChecked=unchanged?previous[0]?.firstCheckedAt:null;
  const firstAt=firstChecked&&Number.isFinite(Date.parse(firstChecked))?firstChecked:new Date(now).toISOString();
  const confirmed=Boolean(finalResult&&unchanged&&now-Date.parse(firstAt)>=5*60000);
  return {status:confirmed?'final':'provisional',result,settledAt:confirmed?new Date(now).toISOString():null,legs:normalized.gradedLegs.map(leg=>({...leg,firstCheckedAt:firstAt,checkedAt:new Date(now).toISOString()}))};
}
async function settlePublicRecords(env) {
  if (!env.DB || !env.BALLDONTLIE_API_KEY) return;
  const cutoff=new Date(Date.now()-30*60000).toISOString();
  const pending = await env.DB.prepare("SELECT * FROM public_recommendations WHERE status IN ('pending','provisional') AND source = 'market-verified-v2' AND (game_time <= ? OR EXISTS (SELECT 1 FROM json_each(CASE WHEN json_valid(legs_json) THEN legs_json ELSE '[]' END) WHERE json_extract(value,'$.gameTime') <= ?)) ORDER BY COALESCE(json_extract(CASE WHEN json_valid(legs_json) THEN legs_json ELSE '[]' END, '$[0].lastAttemptAt'), ''), id ASC LIMIT 64").bind(cutoff,cutoff).all();
  const statsCache = new Map();
  const signal = AbortSignal.timeout(20000);
  await Promise.all((pending.results || []).map(async record => {
    const savedLegs=recordLegs(record);
    const legs = savedLegs.length?savedLegs:[{ player: record.player, market: record.market, side: record.side, line: record.line, sport: record.sport, gameTime: record.game_time, team: "" }];
    const times = legs.map(leg => Date.parse(leg.gameTime || record.game_time || "")).filter(Number.isFinite);
    if (!times.length || Math.min(...times) > Date.now() - 30 * 60 * 1000) return;
    const normalized = { ...record, legs };
    const result = await gradePublicRecord(normalized, env, statsCache, signal);
    // A temporary provider outage must not erase the last observed result.
    const attemptedAt=new Date().toISOString();
    if (!result&&!normalized.provisionalResult) {
      const retained=record.status==='provisional'?recordLegs(record):normalized.gradedLegs;
      await env.DB.prepare("UPDATE public_recommendations SET legs_json = ? WHERE id = ? AND status IN ('pending','provisional')").bind(JSON.stringify(retained.map(leg=>({...leg,lastAttemptAt:attemptedAt}))),record.id).run();
      return;
    }
    const update=recordSettlementState(record,normalized,result);
    // A result we already posted on X that the final box score changes gets a correction reply (Dec 2).
    if(record.status==='provisional'&&['won','lost'].includes(record.result)&&['won','lost','push'].includes(update.result)&&update.result!==record.result&&typeof queueResultFlipReply==='function')await queueResultFlipReply(env,record,update).catch(()=>{});
    await env.DB.prepare("UPDATE public_recommendations SET status = ?, result = ?, settled_at = ?, legs_json = ? WHERE id = ? AND status IN ('pending','provisional')").bind(update.status,update.result,update.settledAt,JSON.stringify(update.legs.map(leg=>({...leg,lastAttemptAt:attemptedAt}))),record.id).run();
    // Unusual results go on the backend flag list (recordGradeFlags, records.js).
    if(update.status==='final'&&typeof recordGradeFlags==='function')await recordGradeFlags(env,record.id,update.legs).catch(()=>{});
  }));
}

// Stat corrections: for 48 hours after a pick settles, re-read its box score
// every 2 hours. A changed stat regrades the leg (Nov 29: Ajay Mitchell's
// Under 1.5 threes was graded on an early box score that said 1; the official
// stat was 2, and the old rule kept the win). The first number stays on the
// leg as originalValue/originalResult, and a flipped result queues an X
// correction reply under the pick (x-regrade:<id>, postRegradesToX).
// A corrected stat replaces the graded one; the first number is kept.
function regradeLeg(leg,value,stamp){
  const {correctedValue,correctedResult,correctedAt,...rest}=leg;
  const originalValue=leg.originalValue??leg.actualValue,originalResult=leg.originalResult??leg.result;
  const result=leg.voided?'push':gradeRecordSide(leg.side,Number(leg.line),value)||leg.result;
  return {...rest,actualValue:value,result,originalValue,originalResult,regradedAt:stamp,recheckedAt:stamp};
}
function regradedRecordResult(record,legs){
  const results=legs.map(leg=>leg.voided?'push':leg.result);
  if(record.kind==='parlay'){if(results.includes('lost'))return 'lost';if(results.every(r=>r==='push'))return 'push';return results.every(r=>r==='won'||r==='push')?'won':record.result}
  return ['won','lost','push'].includes(results[0])?results[0]:record.result;
}
const CORRECTION_WINDOW=48*3600000,CORRECTION_EVERY=2*3600000;
async function recheckSettledRecords(env,now=Date.now(),limit=20){
  if(!env.DB||!env.BALLDONTLIE_API_KEY)return {checked:0,corrected:0};
  const rows=(await env.DB.prepare("SELECT * FROM public_recommendations WHERE status = 'final' AND result IN ('won','lost','push') AND source = 'market-verified-v2' AND settled_at > ? ORDER BY settled_at LIMIT 200").bind(new Date(now-CORRECTION_WINDOW).toISOString()).all().catch(()=>({results:[]}))).results||[];
  const statsCache=new Map(),signal=AbortSignal.timeout(20000);let checked=0,corrected=0;
  for(const record of rows){
    if(checked>=limit)break;
    const legs=recordLegs(record);
    if(!legs.length||legs.some(leg=>leg.recheckedAt&&now-Date.parse(leg.recheckedAt)<CORRECTION_EVERY))continue;
    checked++;let changed=false;
    const stamp=new Date(now).toISOString();
    const next=await Promise.all(legs.map(async leg=>{
      if(leg.voided||leg.actualValue==null||leg.minimumOnly)return {...leg,recheckedAt:stamp};
      const row=await recordPlayerStats({...leg,gameTime:leg.gameTime||record.game_time},env,signal,statsCache).catch(()=>null);
      const value=row&&!row.missingPlayerStats?recordMarketValue(leg,row):null;
      if(value===null||!Number.isFinite(Number(value)))return {...leg,recheckedAt:stamp};
      if(Number(value)===Number(leg.actualValue))return {...leg,recheckedAt:stamp};
      changed=true;corrected++;
      if(typeof recordGradeFlags==='function')await recordGradeFlags(env,record.id,[leg],[`stat corrected after grading: ${leg.actualValue} → ${Number(value)}`]).catch(()=>{});
      return regradeLeg(leg,Number(value),stamp);
    }));
    const result=changed?regradedRecordResult(record,next):record.result;
    await env.DB.prepare("UPDATE public_recommendations SET legs_json = ?, result = ? WHERE id = ? AND status = 'final'").bind(JSON.stringify(next),result,record.id).run();
    if(changed)console.log('stat_correction',record.id,record.result,'->',result);
    if(result!==record.result&&typeof queueRegradeReply==='function')await queueRegradeReply(env,record,next,result).catch(()=>{});
  }
  return {checked,corrected};
}

let recordMaintenancePromise=null, recordMaintenanceAt=0, closingMaintenanceAt=0;
// Publishing, grading and closing-line capture run on the GitHub scheduler and
// the closing-line cron. Visitor traffic only triggers them as a fallback when
// the Worker variable VISITOR_MAINTENANCE is set to "on", which saves provider calls.
function visitorMaintenanceEnabled(env){return env.VISITOR_MAINTENANCE==='on'}

function queueRecordMaintenance(env,ctx){
  if(!env.DB||!env.BALLDONTLIE_API_KEY||!ctx?.waitUntil)return;
  if(Date.now()-closingMaintenanceAt>60000){closingMaintenanceAt=Date.now();ctx.waitUntil(captureClosingLines(env).catch(error=>console.warn('closing_capture_failed',error.message)))}
  if(recordMaintenancePromise){ctx.waitUntil(recordMaintenancePromise);return}
  if(Date.now()-recordMaintenanceAt<15000)return;
  recordMaintenanceAt=Date.now();
  recordMaintenancePromise=settlePublicRecords(env).catch(error=>console.error('record_settlement_failed',error.message)).finally(()=>{recordMaintenancePromise=null});
  ctx.waitUntil(recordMaintenancePromise);
}

function recordOddsBucket(value) {
  const odds = Number(value);
  if (!Number.isFinite(odds)) return "Unpriced";
  if (odds >= 300) return "+300 and longer";
  if (odds >= 100) return "+100 to +299";
  if (odds >= 0) return "Even to +99";
  if (odds > -150) return "-149 to -1";
  return "-150 or shorter";
}

// Official picks from the last three weeks, for the home page banner and hits
// strip. Cached for a minute per Worker instance; the home page HTML carries
// the same rows so the banner renders without waiting for a second request.
let homeRowsCache = { at: 0, rows: null };
// Season totals for the home banner (all official picks, $100 a pick).
let homeSeasonCache = { at: 0, season: null };
async function homeSeason(env, now = Date.now()) {
  if (homeSeasonCache.season && now - homeSeasonCache.at < 60000) return homeSeasonCache.season;
  const rows = (await env.DB.prepare("SELECT kind, player, market, side, game_time, posted_at, line, odds, combined_odds, status, result, closing_line, closing_odds, closing_captured_at, legs_json FROM public_recommendations WHERE source = 'market-verified-v2' AND id LIKE 'official|%' AND kind IN ('prop','parlay')").all()).results || [];
  const s = weeklySummary(rows);
  // Price story for the welcome screen: how many picks got a worse price than
  // kickoff, and the typical (median) posted and kickoff prices.
  const tracked = rows.filter(r => r.kind === "prop" && ["won", "lost", "push"].includes(r.result) && r.closing_captured_at && r.closing_odds != null && (r.closing_line == null || Math.abs(Number(r.closing_line) - Number(r.line)) <= .01));
  const median = list => { const v = [...list].sort((a, b) => a - b); return v.length ? v[Math.floor(v.length / 2)] : null; };
  const toDec = o => (o = Number(o)) >= 100 ? 1 + o / 100 : o <= -100 ? 1 + 100 / -o : null, toAm = d => d >= 2 ? Math.round((d - 1) * 100) : Math.round(-100 / (d - 1));
  const posted = median(tracked.map(r => toDec(r.odds)).filter(Boolean)), close = median(tracked.map(r => toDec(r.closing_odds)).filter(Boolean));
  const season = { wins: s.wins, losses: s.losses, pushes: s.pushes, profit: Math.round(s.profit), parlayWins: s.parlayWins, parlayLosses: s.parlayLosses, parlayProfit: Math.round(s.parlayProfit), beat: s.beat, tracked: s.tracked, worse: tracked.filter(r => (toDec(r.odds) / toDec(r.closing_odds) - 1) * 100 < -.05).length, typicalOdds: posted ? toAm(posted) : null, typicalClose: close ? toAm(close) : null, curve: recordCurve(rows), latest: recordLatest(rows) };
  homeSeasonCache = { at: now, season };
  return season;
}

async function homeRecentRows(env, now = Date.now()) {
  if (homeRowsCache.rows && now - homeRowsCache.at < 60000) return homeRowsCache.rows;
  const since = new Date(now - 21 * 86400000).toISOString();
  // x_id: the pick's X post, shown in the pick sheet as timestamp proof.
  const rows = await env.DB.prepare("SELECT id, kind, player, market, side, line, odds, combined_odds, game_time, posted_at, status, result, closing_line, closing_odds, closing_captured_at, legs_json, (SELECT value FROM app_settings s WHERE s.key = 'xid:' || r.id) AS x_id, (SELECT value FROM app_settings m WHERE m.key = 'matchup:' || r.id AND r.result IS NULL) AS matchup_json FROM public_recommendations r WHERE source = 'market-verified-v2' AND kind IN ('prop','parlay') AND id LIKE 'official|%' AND posted_at >= ? ORDER BY posted_at DESC LIMIT 400").bind(since).all();
  homeRowsCache = { at: now, rows: withWhy(rows.results || []) };
  return homeRowsCache.rows;
}

// Which parts of the home banner will fill in once the app runs (the same week
// choice as summarise() in dist/app.js), so the page can reserve their space.
function homeLayout(rows, now = Date.now()) {
  const graded = r => r.status !== "provisional" && ["won", "lost", "push"].includes(r.result);
  const current = officialWeek(now), weeks = new Map();
  for (const r of rows) { const w = (String(r.id || "").match(/^official\|(\d{4}-\d{2}-\d{2})\|/) || [])[1]; if (w) (weeks.get(w) || weeks.set(w, []).get(w)).push(r); }
  const ordered = [...weeks.keys()].sort().reverse();
  const week = ordered.find(w => w < current && weeks.get(w).some(r => r.kind === "prop" && graded(r))) || ordered.find(w => weeks.get(w).filter(r => r.kind === "prop" && graded(r)).length >= 5);
  if (!week) return { stats: false, hits: false };
  return { stats: true, hits: weeks.get(week).some(r => graded(r) && r.result === "won") };
}

// Public proof the pick engine is running: the latest scan and the last 24 hours.
async function engineStatus(env) {
  if (!env.DB) return json({ success: false }, 503);
  try {
    const since = new Date(Date.now() - 86400000).toISOString();
    const [last, day] = await Promise.all([
      env.DB.prepare("SELECT at, games, props FROM pick_runs ORDER BY at DESC LIMIT 1").first(),
      env.DB.prepare("SELECT COUNT(*) AS runs, COALESCE(SUM(props),0) AS props FROM pick_runs WHERE at>=?").bind(since).first()
    ]);
    return json({ success: true, last: last ? { at: last.at, games: last.games, props: last.props } : null, day: { runs: day?.runs || 0, props: day?.props || 0 } }, 200, { "cache-control": "public, max-age=60" });
  } catch {
    return json({ success: false }, 503);
  }
}

async function publicRecord(request, env, ctx) {
  if (!env.DB) return json({ success: false, error: "The public record database is not connected yet." }, 503);
  if (request.method === "GET" && new URL(request.url).searchParams.get("view") === "home" && new URL(request.url).searchParams.get("sport") === "NBA") {
    try {
      return json({ success: true, sport: "NBA", ...(await nbaHomeData(env, Date.now(), new URL(request.url).searchParams.get("all") === "1")), updatedAt: new Date().toISOString() }, 200, { "cache-control": "public, max-age=120" });
    } catch (error) {
      return json({ success: false, error: "The NBA record is temporarily unavailable." }, 503);
    }
  }
  if (request.method === "GET" && new URL(request.url).searchParams.get("view") === "home") {
    // The home page banner needs only recent official picks, so it stays small
    // and edge-cacheable instead of pulling the whole record.
    try {
      return json({ success: true, recent: await homeRecentRows(env), season: await homeSeason(env).catch(() => null), updatedAt: new Date().toISOString() }, 200, { "cache-control": "public, max-age=300" });
    } catch (error) {
      return json({ success: false, error: "The public record is temporarily unavailable." }, 503);
    }
  }
  if (request.method === "GET") {
    try {
      // Preserve legacy rows without seeding or including them in verified totals.
      // Reads must not wait for external providers or be canceled with grading.
      if(visitorMaintenanceEnabled(env))queueRecordMaintenance(env,ctx);
      const [summary, recent, analytics] = await Promise.all([
        env.DB.prepare("SELECT kind, status, result, COUNT(*) AS count FROM public_recommendations WHERE source = 'market-verified-v2' AND kind IN ('prop','parlay') GROUP BY kind, status, result ORDER BY kind, status, result").all(),
        env.DB.prepare("SELECT id, kind, sport, player, market, side, line, odds, combined_odds, edge, game_id, game_time, posted_at, status, result, settled_at, closing_line, closing_odds, closing_captured_at, source, verification_note, legs_json FROM public_recommendations WHERE source = 'market-verified-v2' AND kind IN ('prop','parlay') ORDER BY posted_at DESC LIMIT 500").all(),
        env.DB.prepare("SELECT id, source, legs_json, kind, market, posted_at, odds, combined_odds, result, status FROM public_recommendations WHERE source = 'market-verified-v2' AND kind IN ('prop','parlay') ORDER BY posted_at ASC LIMIT 5000").all(),
      ]);
      // Each pick's X post (timestamp proof on the results page), when it went out on X.
      let xids = new Map();
      try { xids = new Map((((await env.DB.prepare("SELECT key, value FROM app_settings WHERE key LIKE 'xid:official|%'").all()).results) || []).map(r => [r.key.slice(4), r.value])); } catch {}
      const rows = (recent.results || []).map(r => (xids.has(r.id) ? { ...r, x_id: xids.get(r.id) } : r));
      return json({ success: true, summary: summary.results || [], recent: rows, analytics: analytics.results || [], updatedAt: new Date().toISOString() });
    } catch (error) {
      return json({ success: false, error: "The public record is temporarily unavailable." }, 503);
    }
  }
  if (request.method !== "POST") return json({ success: false, error: "Method not allowed." }, 405);
  // This endpoint accepts selection requests, not client-authored official rows.
  const origin=request.headers.get('origin');
  if(origin&&origin!==new URL(request.url).origin)return json({success:false,error:'Cross-site record submissions are not allowed.'},403);
  if(!env.THE_ODDS_API_KEY)return json({success:false,error:'Verified record posting is unavailable.'},403);
  try {
    const raw=await request.text();
    if(raw.length>64000)return json({success:false,error:'Record request too large.'},413);
    const body=JSON.parse(raw),records=body.records;
    if(!Array.isArray(records)||!records.length||records.length>24)return json({success:false,error:'Choose 1–24 records.'},400);
    const verified=await verifiedRecordStatements(records,request,env,ctx);
    await env.DB.batch(verified.statements);
    return json({success:true,accepted:verified.ids.length,ids:verified.ids,source:VERIFIED_RECORD_SOURCE});
  } catch {
    return json({success:false,accepted:0,error:'Not recorded: a market is unavailable, changed, started, or could not be verified. Refresh the board and try again.'},409);
  }
}

__MOVEMENT_SERVER__

// External scheduler entrypoint. No client-supplied picks or grades are accepted.
const scheduledJobs=new Map();
// A job that hasn't settled in time is reported and left behind: the run
// carries on and logs it, instead of waiting until the platform kills it.
const JOB_TIMEOUT={publish:150000,grade:120000};
const withTimeout=(job,work)=>{let timer;return Promise.race([work,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error(`timed out at ${jobSteps.get(job)||'start'}`)),JOB_TIMEOUT[job]||90000)})]).finally(()=>clearTimeout(timer))};
async function maintenanceAuthorized(request,env){
  const expected=env.MAINTENANCE_TOKEN,header=request.headers.get('authorization')||'';
  if(!expected||expected.length<32||header.length>512||!header.startsWith('Bearer '))return false;
  const hashes=await Promise.all([header.slice(7),expected].map(value=>crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))));
  const a=new Uint8Array(hashes[0]),b=new Uint8Array(hashes[1]);let difference=0;for(let i=0;i<a.length;i++)difference|=a[i]^b[i];return difference===0;
}
async function scheduledMaintenance(request,env,ctx){
  if(request.method!=='POST')return json({success:false,error:'Method not allowed'},405,{allow:'POST'});
  if(!await maintenanceAuthorized(request,env))return json({success:false,error:'Unauthorized'},401);
  if(!env.DB||!env.THE_ODDS_API_KEY||!env.BALLDONTLIE_API_KEY)return json({success:false,error:'Maintenance configuration incomplete'},503);
  const job=new URL(request.url).searchParams.get('job');
  const jobs={publish:()=>publishOfficialPicks(request,env,ctx),digest:()=>sendWeeklyDigest(env),alerts:()=>sendDueAlerts(env),xpost:()=>runXPosts(env),xpicks:()=>runXPicks(env),xresults:()=>runXResults(env,Date.now(),Number(new URL(request.url).searchParams.get('chain'))||0),tdGrade:async()=>({td:await gradeTdShadow(env),bump:await gradeBumpShadow(env).catch(error=>({error:error.message})),live:await gradeLiveShadow(env).catch(error=>({error:error.message})),games:await gradeGameShadow(env).catch(error=>({error:error.message})),books:await gradeBookShadow(env).catch(error=>({error:error.message})),exchanges:await gradeExchangeShadow(env).catch(error=>({error:error.message})),predictions:await gradePredictionPicks(env).catch(error=>({error:error.message})),predictionParlays:await gradePredictionParlays(env).catch(error=>({error:error.message})),nbaPmParlays:await gradeNbaPmParlays(env).catch(error=>({error:error.message}))}),live:()=>recordLiveShadow(env,ctx),form:()=>{const q=new URL(request.url).searchParams,size=Math.min(8,Math.max(1,Number(q.get('size'))||5)),part=Math.min(7,Math.max(0,Number(q.get('part'))||0));return fillPlayerForm(env,ctx,Date.now(),size,part*size)},lineGrade:()=>gradeLineShadow(env),nearGrade:()=>gradeNearShadow(env),statsCheck:()=>runStatsChecks(env,ctx),grade:async()=>({settle:await settlePublicRecords(env),corrections:await recheckSettledRecords(env).catch(error=>({error:error.message})),flags:await flagStuckPicks(env).catch(error=>({error:error.message}))}),closing:()=>captureClosingLines(env)};
  if(!Object.hasOwn(jobs,job))return json({success:false,error:'Unknown maintenance job'},400);
  // Form fills run in parts at once; each part is its own job.
  // xresults can chain itself (chain=1,2…), so each link is its own job.
  const key=job==='form'?`form:${new URL(request.url).searchParams.get('part')||0}`:job==='xresults'?`xresults:${new URL(request.url).searchParams.get('chain')||0}`:job;
  // Overlapping requests share one run, but never one older than 3 minutes:
  // a promise left by a request that was cut off never settles.
  let entry=scheduledJobs.get(key);
  if(!entry||Date.now()-entry.at>180000){const work=Promise.resolve().then(jobs[job]).finally(()=>{if(scheduledJobs.get(key)?.work===work)scheduledJobs.delete(key)});entry={work,at:Date.now()};scheduledJobs.set(key,entry)}
  const work=entry.work;
  try{await work;console.log('scheduled_maintenance_completed',job);return json({success:true,job,completedAt:new Date().toISOString()})}
  catch(error){console.error('scheduled_maintenance_failed',job);return json({success:false,job,error:'Maintenance failed; retry required'},503)}
}

// Cloudflare's own cron (wrangler.jsonc triggers) runs publishing and grading.
// GitHub's schedule went hours without firing on a Sunday, so it now only
// checks the site is up (and can force a run by hand). Picks are checked
// every 10 minutes all week (lines move every day, and any qualifying price
// locks right away); grading runs every 10 minutes in NFL windows.
function nflActiveWindow(date){
  const weekday=(date.getUTCDay()+6)%7,hour=date.getUTCHours();
  return (weekday===2&&hour>=12)||weekday===3||(weekday===4&&hour<8)||(weekday===5&&hour>=12)||weekday===6||weekday===0||(weekday===1&&hour<8);
}
function nbaActiveWindow(date){const hour=date.getUTCHours();return date.getTime()>=Date.parse('2026-10-20T14:00:00Z')&&(hour>=16||hour<9)}
function cronJobs(date){
  const minute=date.getUTCMinutes();
  // The in-between run (minute 5 of each 10) posts to X and grades
  // line-value picks on its own, so it has its own request allowance.
  // Every in-between run, and publish runs outside NFL windows, also fill
  // player form (each board player's last 10 games, in parallel parts).
  // The live test (games in progress, every NFL-window run) is off: LIVE_SHADOW_ON.
  if(minute%10>=5){const grade=nflActiveWindow(date)||(date.getUTCHours()%6===0&&minute<10);return ['xpost','novig',...(grade?['lineGrade']:[]),'form','leans',...(LIVE_SHADOW_ON&&nflActiveWindow(date)?['live']:[])]}
  const publish=['publish'];
  if(nflActiveWindow(date))return [...publish,'grade',...(LIVE_SHADOW_ON?['live']:[])];
  // NBA nights (about noon ET to 5 AM ET): official NBA picks grade live too,
  // and closing prices are captured here (closing-cron/ only covered NFL
  // windows, so Tuesday and Friday NBA nights went unrecorded until Oct 26).
  if(nbaActiveWindow(date))return [...publish,'grade','closing','form'];
  return [...publish,...(date.getUTCHours()%6===0&&minute<5?['grade']:[]),'form'];
}
async function runCron(controller,env,ctx){
  const due=cronJobs(new Date(controller.scheduledTime));
  if(!due.length||!env.DB||!env.BALLDONTLIE_API_KEY)return;
  if(!env.THE_ODDS_API_KEY)due.splice(0,due.length,...due.filter(job=>['xpost','novig','lineGrade','form','leans','live'].includes(job)));
  const request=new Request(`${SITE_URL}/api/maintenance`),jobs={publish:()=>publishOfficialPicks(request,env,ctx),grade:async()=>({settle:await settlePublicRecords(env),corrections:await recheckSettledRecords(env).catch(error=>({error:error.message})),flags:await flagStuckPicks(env).catch(error=>({error:error.message})),xresults:await runXResultsNow(env).catch(error=>({error:error.message})),xdrafts:await draftXPosts(env).catch(error=>({error:error.message})),scratched:await scratchRuledOut(env).catch(error=>({error:error.message})),parlays:{logged:(await recordParlayShadow(env).catch(error=>({error:error.message}))).logged,graded:(await gradeParlayShadow(env).catch(error=>({error:error.message}))).graded}}),nbaShadow:async()=>({launch:await watchNbaLaunch(request,env,ctx).catch(error=>({error:error.message})),links:await checkBetLinks(env).catch(error=>({error:error.message})),novig:await novigLinkResearch(env).catch(error=>({error:error.message})),prophetx:await prophetxLinkResearch(env).catch(error=>({error:error.message})),apps:await checkNbaExchanges(request,env,ctx).catch(error=>({error:error.message})),sharp:await checkSharpBook(request,env,ctx).catch(error=>({error:error.message})),official:await publishNbaPicks(request,env,ctx).catch(error=>({error:error.message})),season:await recordNbaShadow(request,env,ctx).catch(error=>({error:error.message})),preseason:await recordNbaPreseason(env).catch(error=>({error:error.message}))}),nbaGrade:()=>gradeNbaShadow(env),digest:()=>sendWeeklyDigest(env),alerts:()=>sendDueAlerts(env),xpost:()=>runXPosts(env),form:async()=>({...(await fillFormBurst(env,ctx)),nbaDefense:await ingestNbaDefense(env).catch(error=>({error:error.message})),matchups:await fillMatchups(env,ctx).catch(error=>({error:error.message})),nbaStats:await runNbaStatsChecks(env,ctx).catch(error=>({error:error.message})),nbaBackfill:await runNbaStatsBackfill(env,ctx).catch(error=>({error:error.message}))}),live:()=>recordLiveShadow(env,ctx),leans:async()=>({injuries:await refreshInjuries(env).catch(error=>({error:error.message})),ruledOut:await voidRuledOut(env).catch(error=>({error:error.message})),scratched:await scratchRuledOut(env).catch(error=>({error:error.message})),leans:await backfillLeans(env),td:TD_SHADOW_ON?await backfillTdShadow(env).catch(error=>({error:error.message})):{off:true},tdGrade:await gradeTdShadowNow(env).catch(error=>({error:error.message})),xresults:await runXResultsNow(env).catch(error=>({error:error.message})),games:await recordGameShadow(env).catch(error=>({error:error.message})),weather:await refreshWeatherFromSchedule(env,ctx).catch(error=>({error:error.message}))}),
    // Line-value grading, near-miss grading and the stats check take turns
    // (minutes 15/45, 25/55 and 5/35) so each run stays inside the request limit.
    // While games kick off within 4 hours, the 15/45 and 25/55 slots check
    // those games' prices instead, so soon games get fresh prices about every
    // 5 minutes; shadow grading catches up once the slate is done.
    // Novig auto-bet (worker/novig.js): off unless app_settings novig-autobet is paper or live.
    novig:()=>typeof runNovigAutobet==='function'?runNovigAutobet(env):null,
    lineGrade:async()=>{
      const slot=new Date(controller.scheduledTime).getUTCMinutes()%30;
      if(slot===5)return runStatsChecks(env,ctx);
      if(env.THE_ODDS_API_KEY){const fast=await publishOfficialPicks(request,env,ctx,{soonOnly:true});if(fast?.state==='completed')return fast}
      if(slot===25){
        // Near misses, then game leans (graded, and backfilled from snapshots).
        const near=await gradeNearShadow(env);
        const leans=await gradeLeanShadow(env).catch(error=>({error:error.message}));
        const backfill=await backfillLeans(env).catch(error=>({error:error.message}));
        const sharp=await gradeSharpShadow(env).catch(error=>({error:error.message}));
        const margins=await backfillSharpMargins(env).catch(error=>({error:error.message}));
        const teammates=await gradeTeammateShadow(env).catch(error=>({error:error.message}));
        const extraBooks=await gradeExtraBooks(env).catch(error=>({error:error.message}));
        return {near,leans,backfill,sharp,margins,teammates,extraBooks};
      }
      return gradeLineShadow(env);
    },
    closing:()=>captureClosingLines(env),
    // Pick posts in their own request (its own request allowance), right after publishing.
    xpicks:async()=>env.SELF?.fetch&&env.MAINTENANCE_TOKEN?env.SELF.fetch(new Request(`${SITE_URL}/api/maintenance?job=xpicks`,{method:'POST',headers:{authorization:`Bearer ${env.MAINTENANCE_TOKEN}`},signal:AbortSignal.timeout(120000)})).then(r=>({status:r.status})):runXPicks(env)};
  // NBA shadow runs after the NFL jobs and on its own: it can never hold up
  // or fail NFL publishing or grading.
  if(due.includes('publish'))due.push('nbaShadow','xpicks');
  else if(due.includes('lineGrade'))due.splice(due.indexOf('lineGrade')+1,0,'xpicks');
  if(due.includes('grade'))due.push('nbaGrade');
  // Pick alerts go first on the in-between run: they're the most time-sensitive.
  if(due.includes('xpost')){due.unshift('alerts');due.push('digest')}
  // Run log (cron_runs): written at the start and the end of every run, so a
  // run that was cut off shows up as started but never finished.
  const runAt=new Date(controller.scheduledTime).toISOString(),results={};
  const runLog=async f=>{try{await f()}catch{}};
  await runLog(()=>env.DB.prepare('INSERT OR REPLACE INTO cron_runs (at,jobs) VALUES (?,?)').bind(runAt,due.join(',')).run());
  for(const job of due){
    if(!jobs[job]){console.error('cron_failed',job,'unknown job');continue}
    // Each run starts its own jobs. Cron runs used to share a job still in
    // flight from an earlier run; when that run was cut off, its promise never
    // settled and every later run in the same isolate hung on it for hours.
    jobSteps.delete(job);
    const work=withTimeout(job,Promise.resolve().then(jobs[job]));
    const started=Date.now();
    try{const out=await work;console.log('cron_completed',job);results[job]={ms:Date.now()-started};try{const text=JSON.stringify(out);if(text&&text.length<=400)results[job].out=JSON.parse(text)}catch{}}catch(error){console.error('cron_failed',job,error.message);results[job]={ms:Date.now()-started,error:String(error?.message||error).slice(0,300)}}
  }
  await runLog(()=>env.DB.batch([env.DB.prepare('UPDATE cron_runs SET ended_at=?,results_json=? WHERE at=?').bind(new Date().toISOString(),JSON.stringify(results),runAt),env.DB.prepare('DELETE FROM cron_runs WHERE at<?').bind(new Date(controller.scheduledTime-3*86400000).toISOString())]));
}

// Filled in by scripts/build-worker.mjs with each asset's content fingerprint.
const ASSET_VERSIONS = /*__ASSET_VERSIONS__*/{};
const SITE_URL = "https://betthisguy.com";
const ROBOTS_TXT = `User-agent: *\nAllow: /\nAllow: /api/record\nAllow: /api/share-card.png\nAllow: /api/record-card.png\nAllow: /api/player-photo\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
const SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["/", "/about", "/trust", "/legal"].map(path => `  <url><loc>${SITE_URL}${path}</loc></url>`).join("\n")}\n</urlset>\n`;
const SECURITY_HEADERS = {
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "strict-transport-security": "max-age=31536000",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  // Content security policy (Nov 3 audit), report-only for now: browsers
  // report what it would block to /api/csp-report and block nothing. Once the
  // reports are clean it becomes content-security-policy.
  "content-security-policy-report-only": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https:; connect-src 'self' https://*.supabase.co wss://*.supabase.co; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; report-uri /api/csp-report",
};

const NOT_FOUND_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#0e1013">
  <meta name="robots" content="noindex">
  <title>Page not found — Bet This Guy</title>
  <script>try{var t=localStorage.getItem('btg-theme');if(t==='light'||(t==='auto'&&matchMedia('(prefers-color-scheme: light)').matches))document.documentElement.classList.add('light')}catch(e){}</script>
  <style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;background:#0e1013;color:#f2f4f7;font:16px/1.6 "DM Sans",system-ui,sans-serif}main{flex:1;display:grid;place-items:center;text-align:center;padding:64px 20px}main>div{max-width:440px}h1{font:700 32px/1.15 "Space Grotesk",system-ui,sans-serif;margin:0 0 10px}p{color:#98a1ad;margin:0 0 26px}a.button{display:inline-block;padding:12px 22px;border-radius:12px;background:#2563eb;color:#fff;font-weight:700;text-decoration:none}a.home{display:block;margin-top:16px;color:#6aa8ff}html.light body{background:#f4f6f9;color:#0f172a}html.light p{color:#5b6472}html.light a.home{color:#1d4ed8}.sx-foot{margin-top:0}</style>
  <!--SITE_HEAD-->
</head>
<body>
  <!--SITE_HEADER-->
  <main><div>
    <h1>This line isn't on the board.</h1>
    <p>The page you're looking for doesn't exist or has moved.</p>
    <a class="button" href="/">See this week’s picks →</a>
    <a class="home" href="/trust">See every pick on Results</a>
  </div></main>
  <!--SITE_FOOTER-->
</body>
</html>
`;

// Copies the response so proxied responses with immutable headers can be changed too.
function withSecurityHeaders(response) {
  const secured = new Response(response.body, response);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    if (!secured.headers.has(name)) secured.headers.set(name, value);
  }
  return secured;
}

async function routeRequest(request, env, ctx) {
    const url = new URL(request.url);
    if(url.pathname==='/api/me'||url.pathname.startsWith('/api/me/'))return accountApi(request,env,ctx);
    if(url.pathname==="/api/maintenance")return scheduledMaintenance(request,env,ctx);
    if(visitorMaintenanceEnabled(env)&&request.method==='GET'&&['/api/props','/api/live-games','/api/record'].includes(url.pathname))queueRecordMaintenance(env,ctx);
    if(visitorMaintenanceEnabled(env)&&request.method==='GET'&&['/api/props','/api/record'].includes(url.pathname))queueOfficialPicks(request,env,ctx);
    if (url.pathname === "/api/props") return liveProps(request, env, ctx);
    if (url.pathname === "/api/movement") return sharedMovement(request, env, ctx);
    if (url.pathname === "/api/schedule") return futureSchedule(request, env, ctx);
    if (url.pathname === "/api/event") return eventProps(request, env, ctx);
    if (url.pathname === "/api/player-stats") return playerStats(request, env, ctx);
    if (url.pathname === "/api/form") return playerFormResponse(request, env, ctx);
    if (url.pathname === "/api/injuries") return injuriesResponse(request, env, ctx);
    if (url.pathname === "/api/leans") return leansResponse(request, env, ctx);
    if (url.pathname === "/api/weather") return weatherResponse(request, env, ctx);
    if (url.pathname === "/api/where") return bettingOptionsResponse(request);
    if (url.pathname === "/api/partners") return partnersResponse(env);
    if (url.pathname === "/api/predictions/board") return predictionBoardResponse(request, env);
    if (url.pathname === "/api/bet-links") return (await allowEventLookup(request, env, ctx, String(url.searchParams.get("event") || ""))) ? betLinksResponse(request, env) : json({ success: false, rows: [] }, 429, { "retry-after": "60" });
    if (url.pathname === "/api/predictions/record") return predictionRecordResponse(request, env);
    if (url.pathname === "/api/predictions") return predictionsResponse(request, env);
    if (url.pathname === "/api/live-games") return liveGames(request, env, ctx);
    if (url.pathname === "/api/live-player") return livePlayer(request, env, ctx);
    if (url.pathname === "/api/live-game-stats") return liveGameStats(request, env, ctx);
    // Novig auto-bet: private log, key setup, and the signed-call relay (worker/novig.js).
    if (url.pathname === "/novig" && typeof novigLogPage === "function") return novigLogPage(request, env);
    if (url.pathname === "/novig/setup" && typeof novigSetupPage === "function") return novigSetupPage(request, env);
    if (url.pathname === "/api/novig-relay" && typeof novigRelay === "function") return novigRelay(request, env);
    if (url.pathname === "/api/player-photo") return playerPhoto(request, env);
    if (url.pathname === "/xdraft") return xDraftPage(request, env);
    if (url.pathname === "/xdraft/img") return xDraftImage(request, env);
    // Card images shipped in dist/x (also posted to X), for emails to show.
    if (/^\/x\/[\w.-]+\.png$/.test(url.pathname) && X_POST_IMAGES[url.pathname.slice(3)]) return new Response(Uint8Array.from(atob(X_POST_IMAGES[url.pathname.slice(3)]), c => c.charCodeAt(0)), { headers: { "content-type": "image/png", "cache-control": "public, max-age=86400" } });
    if (url.pathname === "/api/player-teams") return playerTeamsApi(request, env);
    if (url.pathname === "/api/feed-status") return json({ configured: Boolean(env.THE_ODDS_API_KEY), provider: "The Odds API" });
    if (url.pathname === "/api/record") return publicRecord(request, env, ctx);
    if (url.pathname === "/api/engine") return engineStatus(env);
    if (url.pathname === "/api/x-status") return json(await xStatus(env), 200, { "cache-control": "no-store" });
    if (url.pathname === "/api/x-card.png") return xCardPreview(request, env);
    if (url.pathname === "/api/share-card.png") return shareCardPng(request, env);
    if (url.pathname === "/api/record-card.png") return recordCardPng(env);
    if (url.pathname === "/api/hit") return usageHit(request, env, ctx);
    if (url.pathname === "/api/client-error") return clientError(request, env);
    if (url.pathname === "/api/passed") return new Response(JSON.stringify(await passedSummary(env, url.searchParams.get("sport") === "NBA" ? "NBA" : "NFL", Date.now(), url.searchParams.get("market") === "pm" ? "pm" : "book").catch(() => ({ success: false }))), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=120" } });
    if (url.pathname === "/api/csp-report") return cspReport(request, env, ctx);
    if (url.pathname === "/go") return goPage(request);
    if (url.pathname === "/api/affiliate") return affiliateApi(request, env);
    if (url.pathname.startsWith("/api/alerts/")) return alertsApi(request, env);
    if (url.pathname === "/api/email-alerts/unsubscribe") return emailUnsubscribe(request, env);
    if (url.pathname === "/api/email-subscribe" || url.pathname === "/api/email-subscribe/confirm" || url.pathname === "/api/email-subscribe/books") return emailSubscribeApi(request, env, ctx);
    if (url.pathname === "/sw.js") return new Response(SERVICE_WORKER_JS, { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-cache" } });
    if (url.pathname === "/manifest.webmanifest") return new Response(WEB_MANIFEST, { headers: { "content-type": "application/manifest+json", "cache-control": "public, max-age=3600" } });
    if (typeof ICONS !== "undefined" && ICONS[url.pathname]) return new Response(Uint8Array.from(atob(ICONS[url.pathname]), char => char.charCodeAt(0)), { headers: { "content-type": url.pathname.endsWith(".jpg") ? "image/jpeg" : "image/png", "cache-control": "public, max-age=86400" } });
    if (url.pathname === "/robots.txt") return new Response(ROBOTS_TXT, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=86400" } });
    if (url.pathname === "/sitemap.xml") return new Response(env.DB ? await weeklySitemap(env) : SITEMAP_XML, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" } });
    if (url.pathname === "/post/card.png") return postKitCard(request, env).catch(error => new Response(error.message, { status: 500 }));
    if (url.pathname === "/post") { ctx.waitUntil(countUsage(env, ["view:post"], request).catch(() => {})); return postKitPage(request, env); }
    if (url.pathname === "/where" || url.pathname === "/where/") return new Response(wherePage(), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" } });
    if (url.pathname === "/nfl" || url.pathname === "/nfl/") { const page = await nflThisWeekPage(request, env).catch(() => null); if (page) { ctx.waitUntil(countUsage(env, ["view:nfl"], request).catch(() => {})); return page; } }
    if (url.pathname === "/nba" || url.pathname.startsWith("/nba/")) { const page = await nbaPage(request, env).catch(() => null); if (page) { ctx.waitUntil(countUsage(env, ["view:nba"], request).catch(() => {})); return page; } }
    if (url.pathname.startsWith("/pick/")) { const page = await pickPage(request, env).catch(() => null); if (page) { ctx.waitUntil(countUsage(env, ["view:pick"], request).catch(() => {})); return page; } }
    if (url.pathname.startsWith("/player/")) { const page = await playerPage(request, env).catch(() => null); if (page) { ctx.waitUntil(countUsage(env, ["view:player"], request).catch(() => {})); return page; } }
    if (url.pathname === "/picks" || url.pathname.startsWith("/picks/")) { const page = await weeklyPage(request, env).catch(() => null); if (page) { ctx.waitUntil(countUsage(env, [url.pathname.replace(/\/$/, "") === "/picks" ? "view:picks" : "view:week"], request).catch(() => {})); return page; } }
    if (url.pathname === "/bet-this-guy-logo-v3.png") {
      const bytes = Uint8Array.from(atob(LOGO), char => char.charCodeAt(0));
      return new Response(bytes, { headers: { "content-type": "image/png", "cache-control": "public, max-age=86400" } });
    }
    // The results page is built in the browser; a server-written summary of
    // the record gives search engines and link previews real content too.
    if (["/", "/app", "/index.html"].includes(url.pathname) && env.DB && typeof STATIC !== "undefined") {
      // One round of lookups at once (Nov 16: one after another slowed the page), the NBA rows every
      // day of the season (they were only sent Tue, Wed, Fri, Sat; other nights phones waited on a second request).
      const nbaSeason = Date.now() >= Date.parse("2026-10-20T14:00:00Z");
      const [rows, season, nba, track] = await Promise.all([homeRecentRows(env).catch(() => null), homeSeason(env).catch(() => null), nbaSeason ? nbaHomeData(env, Date.now()).catch(() => null) : null, siteTrack(env).catch(() => "")]);
      const layout = rows ? homeLayout(rows) : null, classes = layout ? ["home-data", ...(layout.stats ? ["home-stats"] : []), ...(layout.hits ? ["home-hits"] : [])] : [];
      const data = rows ? `<script>window.BTG_HOME=${JSON.stringify(rows).replace(/</g, "\\u003c")};window.BTG_SEASON=${JSON.stringify(season)};document.documentElement.classList.add(${classes.map(c => JSON.stringify(c)).join(",")})</script>` : "";
      const nbaData = nba ? `<script>window.BTG_HOME_NBA=${JSON.stringify({ success: true, sport: "NBA", ...nba }).replace(/</g, "\\u003c")}</script>` : "";
      return new Response(withSiteChrome(STATIC[url.pathname][1].replace("<!--HOME_DATA-->", () => data + nbaData), "/", track), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" } });
    }
    // betthisguy.com/record (Nov 25, Tim): the short link to the full record, tracked.
    if (url.pathname === "/record" || url.pathname === "/results") return Response.redirect(`${url.origin}/trust${url.search || "?utm_source=record"}`, 301);
    if ((url.pathname === "/trust" || url.pathname === "/about" || url.pathname === "/legal") && env.DB && typeof STATIC !== "undefined") {
      const snapshot = url.pathname === "/legal" ? "" : await trustSnapshot(env).catch(() => ""), track = await siteTrack(env).catch(() => "");
      return new Response(withSiteChrome(STATIC[url.pathname][1].replace("<!--RECORD_SNAPSHOT-->", () => snapshot), url.pathname, track), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" } });
    }
    const asset = STATIC[url.pathname];
    if (asset && asset[0].startsWith("text/html")) return new Response(withSiteChrome(asset[1], url.pathname, ""), { headers: { "content-type": asset[0], "cache-control": "no-cache" } });
    if (asset) {
      const fingerprinted = ASSET_VERSIONS[url.pathname] && url.searchParams.get("v") === ASSET_VERSIONS[url.pathname];
      const cacheControl = asset[0].startsWith("text/html") ? "no-cache" : fingerprinted ? "public, max-age=31536000, immutable" : "public, max-age=3600";
      return new Response(asset[1], { headers: { "content-type": asset[0], "cache-control": cacheControl } });
    }
    if (url.pathname.startsWith("/api/")) return new Response("Not found", { status: 404 });
    return new Response(withSiteChrome(NOT_FOUND_HTML, "", ""), { status: 404, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" } });
}

export default {
  async fetch(request, env, ctx) {
    return withSecurityHeaders(await routeRequest(request, env, ctx));
  },
  async scheduled(controller, env, ctx) {
    await runCron(controller, env, ctx);
  },
};
