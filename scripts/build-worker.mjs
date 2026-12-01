import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";

const files = await Promise.all([
  readFile("dist/index.html", "utf8"),
  readFile("dist/landing.html", "utf8"),
  readFile("dist/landing.css", "utf8"),
  readFile("dist/legal.html", "utf8"),
  readFile("dist/trust.html", "utf8"),
  readFile("dist/app.js", "utf8"),
  readFile("dist/styles.css", "utf8"),
  readFile("dist/theme-blue.css", "utf8"),
  readFile("dist/nfl.css", "utf8"),
  readFile("dist/performance.css", "utf8"),
  readFile("dist/bet-this-guy-logo-v3.png"),
  readFile("worker/index.template.js", "utf8"),
  readFile("dist/live.js", "utf8"),
  readFile("dist/live.css", "utf8"),
  readFile("worker/live.js", "utf8"),
  readFile("dist/auth.js", "utf8"),
  readFile("dist/auth.css", "utf8"),
  readFile("node_modules/@supabase/supabase-js/dist/umd/supabase.js", "utf8"),
]);

const [html, landing, landingCss, legal, trust, appSource, stylesSource, themeSource, nflSource, performanceSource, logo, template, liveSource, liveCssSource, liveServer, authSource, authCssSource, supabaseClient] = files;
// The browser gets minified copies of the scripts and styles (about a sixth
// smaller over the wire); dist/ keeps the readable source the tests read.
// No esbuild, or a file it can't parse: that file ships as written.
let esbuild = null;
try { esbuild = await import("esbuild"); } catch { console.warn("esbuild unavailable: assets ship unminified"); }
const minify = (source, loader) => {
  if (!esbuild) return source;
  try { return esbuild.transformSync(source, { loader, minify: true, target: loader === "js" ? "es2020" : undefined, legalComments: "none" }).code; }
  catch (error) { console.warn(`minify skipped (${loader}): ${error.message.split("\n")[0]}`); return source; }
};
const app = minify(appSource, "js"), live = minify(liveSource, "js"), authClient = minify(authSource, "js");
const styles = minify(stylesSource, "css"), theme = minify(themeSource, "css"), nfl = minify(nflSource, "css"), performance = minify(performanceSource, "css");
const liveCss = minify(liveCssSource, "css"), authCss = minify(authCssSource, "css");
// Fingerprint each versioned asset so the HTML always references its current
// content. The Worker caches a file for a year when the request carries its
// fingerprint, so nobody has to bump ?v= numbers by hand.
const stats = await readFile("dist/stats.js", "utf8");
// Novig auto-bet (worker/novig.js) ships with the records code.
const records = (await readFile("worker/records.js", "utf8")) + "\n" + (await readFile("worker/novig.js", "utf8"));
// Home-screen and notification icons and the link-preview image, served by the Worker.
const icons = Object.fromEntries(await Promise.all(["/icon-192.png", "/icon-512.png", "/apple-touch-icon.png", "/og-image-v4.jpg", "/logo.png", "/logo-dark.png"].map(async path => [path, (await readFile(`dist${path}`)).toString("base64")])));
const accounts = await readFile("worker/accounts.js", "utf8");
// Fonts for the X pick graphics (static, Latin-only instances).
// One-off images and videos for X posts Tim approves (dist/x/*.png, *.mp4), posted by x-custom-post.
const xImages = Object.fromEntries(await Promise.all((await readdir("dist/x").catch(() => [])).filter(name => /\.(png|mp4)$/.test(name)).map(async name => [name, (await readFile(`dist/x/${name}`)).toString("base64")])));
const xFonts = await Promise.all(["SpaceGrotesk-Bold", "Inter-ExtraBold", "Inter-SemiBold"].map(async name => (await readFile(`worker/fonts/${name}.ttf`)).toString("base64")));
const movement = await readFile("dist/movement.js", "utf8");
const movementServer = await readFile("worker/movement.js", "utf8");
const statsClient = minify(stats, "js"), movementClient = minify(movement, "js");
const versioned = {
  "/styles.css": styles, "/theme-blue.css": theme, "/nfl.css": nfl, "/performance.css": performance,
  "/live.css": liveCss, "/auth.css": authCss, "/landing.css": landingCss,
  "/supabase.js": supabaseClient, "/auth.js": authClient, "/stats.js": statsClient,
  "/movement.js": movementClient, "/app.js": app, "/live.js": live,
};
const assetVersions = Object.fromEntries(Object.entries(versioned).map(([path, body]) =>
  [path, createHash("sha256").update(body).digest("hex").slice(0, 12)]));
const stampVersions = page => page.replace(/((?:href|src)="(\/[a-z-]+\.(?:css|js)))\?v=[^"]*"/g,
  (match, attr, path) => {
    if (!assetVersions[path]) throw new Error(`${path} is linked with ?v= but has no fingerprint; add it to versioned in scripts/build-worker.mjs`);
    return `${attr}?v=${assetVersions[path]}"`;
  });
const output = template
  .replace("/*__ASSET_VERSIONS__*/{}", () => JSON.stringify(assetVersions))
  .replaceAll("__SUPABASE_CLIENT__", () => JSON.stringify(supabaseClient))
  .replaceAll("__AUTH_CLIENT__", () => JSON.stringify(authClient))
  .replaceAll("__AUTH_CSS__", () => JSON.stringify(authCss))
  .replaceAll("__ACCOUNTS_SERVER__", () => accounts)
  .replaceAll("__MOVEMENT_SERVER__", () => movementServer)
  .replaceAll("__MOVEMENT_PAYLOAD__", () => JSON.stringify(movementClient))
  .replaceAll("__RECORDS_SERVER__", () => records)
  .replaceAll("__STATS_SHARED__", () => stats)
  .replaceAll("__STATS_PAYLOAD__", () => JSON.stringify(statsClient))
  .replaceAll("__LIVE_SERVER__", () => liveServer)
  .replaceAll("__LIVE_CLIENT__", () => JSON.stringify(live))
  .replaceAll("__LIVE_CSS__", () => JSON.stringify(liveCss))
  .replaceAll("__HTML_PAYLOAD__", () => JSON.stringify(stampVersions(html)))
  .replaceAll("__LANDING_PAYLOAD__", () => JSON.stringify(stampVersions(landing)))
  .replaceAll("__LANDING_CSS_PAYLOAD__", () => JSON.stringify(landingCss))
  .replaceAll("__LEGAL_PAYLOAD__", () => JSON.stringify(legal))
  .replaceAll("__TRUST_PAYLOAD__", () => JSON.stringify(trust))
  .replaceAll("__APP_PAYLOAD__", () => JSON.stringify(app))
  .replaceAll("__STYLES_PAYLOAD__", () => JSON.stringify(styles))
  .replaceAll("__THEME_PAYLOAD__", () => JSON.stringify(theme))
  .replaceAll("__NFL_PAYLOAD__", () => JSON.stringify(nfl))
  .replaceAll("__PERFORMANCE_PAYLOAD__", () => JSON.stringify(performance))
  .replaceAll("__LOGO_PAYLOAD__", () => JSON.stringify(logo.toString("base64")))
  .replaceAll("__ICONS_PAYLOAD__", () => JSON.stringify(icons))
  .replace("__XFONTS_PAYLOAD__", () => JSON.stringify(xFonts))
  .replace("__XIMAGES_PAYLOAD__", () => JSON.stringify(xImages));

await mkdir("dist/server", { recursive: true });
await mkdir("dist/.openai", { recursive: true });
await writeFile("dist/server/index.js", output);
await writeFile("dist/.openai/hosting.json", await readFile(".openai/hosting.json"));
