import { realpathSync as __realpath } from 'node:fs'; // 資料夾經目錄連結時，直接比路徑字串會誤判成「不是直接執行」
/* ============================================================================
   光影獵人 lightcatcher（402）— 乾淨部署目錄產生器（build-staging）
   跑法（在 App 根目錄）：
     node _tools/build-staging.mjs
     npx wrangler pages deploy _staging --project-name=lightcatcher --branch main --commit-dirty=true

   2026-11-28 起改成【白名單】：只有下面 ROOT_FILES／DATA_FILES／VENDOR_FILES／VENDOR_DIRS
   明確列出的東西會進部署包。舊版是「整個資料夾複製、再排除 `_` 開頭和 .md／.sql／.py」（黑名單），
   資料夾裡多了草稿、暫存檔或別人的實驗檔就會被一起公開，而且不會有任何提示
   （2026-09-30 就曾把 .wrangler 帳號快取複製進 staging）。
   白名單忘了登記的症狀是「線上少一個檔」（下面 sw.js 檢查與警告會抓到）；
   黑名單忘了登記的症狀是「不該公開的東西上線了」（不會被發現）——選會被發現的那一種。
   （比照 403 _tools/build-staging.mjs、404 _tools/stage.py；CLAUDE.md 第 7、12 條。）

   白名單依據：2026-11-28 線上 Production 6d89d5f6 實際提供的 30 個檔，逐檔與本腳本輸出比對 0 差異。

   新增要上線的檔案時：把檔名加進下面清單，然後重跑本腳本。
   守門：
   - 白名單列了但磁碟上找不到 → 中止（部署是整站覆蓋，少一個＝線上那個檔被刪）
   - sw.js 的 ASSETS 每一筆都要在輸出裡（不然 SW 安裝時快取會缺檔）
   - 根目錄／data／vendor 出現白名單沒列、但看起來像要上線的檔 → 印警告、不複製
   - 輸出裡出現 `_`／`.` 開頭、.md／.py／.sql → 中止
   ========================================================================== */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.dirname(__dirname);
export const STAGING_DIRNAME = '_staging';

/* 根目錄要上線的檔案（逐一列出）。
   刻意不列：brand.config.json（品牌注入器設定檔，2026-08-24 起不出貨）、schema.sql／seed.sql（資料庫建置用）、
   README.md、更新記錄.md。 */
export const ROOT_FILES = [
  'index.html',
  'sw.js',
  'manifest.json',
  'supabaseClient.js',
  'weatherMath.js',
  'favicon-32.png',
  'icon-180.png',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-192.png',
  'icon-maskable-512.png',
  'apple-touch-icon.png',
  'og-lightcatcher.png',   // index.html 的 og:image／twitter:image
  'rl-mark-k2-white.png',  // 深色時頁尾山形
  'splash-art.webp',       // 2026-12-11 v0.29：開場畫面主圖（D 專屬插畫版）
];

/* data/ 要上線的資料檔（逐一列出）。 */
export const DATA_FILES = [
  'data/spots.json',       // Supabase 連不上時的景點靜態備援（由 _tools/build-spots-json.mjs 產生）
];

/* vendor/ 底下直接放的單檔（第三方程式與授權）。 */
export const VENDOR_FILES = [
  'vendor/suncalc.js',
  'vendor/suncalc.LICENSE.txt',
  'vendor/supabase.js',
  'vendor/supabase.LICENSE.txt',
  'vendor/tabler-icons.LICENSE.txt',
];

/* 整個資料夾上線的第三方套件（自帶授權檔）。資料夾內仍套用 isExcluded()。 */
export const VENDOR_DIRS = [
  'vendor/jetbrains-mono',
  'vendor/leaflet',
  'vendor/serif-ui',
];

/* 根目錄已知「不上線」的東西（不列的話會被當成可疑新檔警告）。 */
const KNOWN_NON_DEPLOY_ROOT = new Set(['brand.config.json', 'schema.sql', 'seed.sql', 'supabase', 'node_modules']);

/* 看起來像要上線的副檔名：白名單沒列卻出現就警告。 */
const DEPLOYABLE_EXT = new Set([
  '.html', '.htm', '.js', '.mjs', '.css', '.json', '.webmanifest', '.txt', '.xml',
  '.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.ico', '.avif',
  '.woff', '.woff2', '.ttf', '.otf', '.gpx', '.geojson', '.kml', '.pdf', '.mp4', '.webm',
]);
const DEPLOYABLE_NAME = new Set(['_redirects', '_headers', 'robots.txt']);

const EXCLUDE_EXT = new Set(['.md', '.py', '.sql']);

/* 文字檔一律以 LF 出貨。這台 git 是 core.autocrlf=true，checkout 出來的 vendor 授權檔／leaflet.css
   在工作目錄是 CRLF，但 git 內容與線上都是 LF（2026-11-28 比對 6d89d5f6：線上文字檔 0 個 CR）。
   直接複製會讓這 4 檔與線上不一致，所以複製時把 CRLF 轉成 LF。 */
const TEXT_EXT = new Set(['.html', '.htm', '.js', '.mjs', '.css', '.json', '.webmanifest', '.txt', '.xml', '.svg']);

export function isExcluded(rel) {
  const parts = String(rel).split(/[\\/]+/).filter(Boolean);
  for (const seg of parts) {
    if (seg.startsWith('_')) return true;
    if (seg.startsWith('.')) return true;
    if (seg === 'node_modules') return true;
  }
  const last = parts[parts.length - 1] || '';
  return EXCLUDE_EXT.has(path.extname(last).toLowerCase());
}

function walkFiles(absDir, relDir) {
  const out = [];
  for (const ent of fs.readdirSync(absDir, { withFileTypes: true })) {
    const r = relDir + '/' + ent.name;
    if (isExcluded(r)) continue;
    const abs = path.join(absDir, ent.name);
    if (ent.isDirectory()) out.push(...walkFiles(abs, r));
    else if (ent.isFile()) out.push(r);
  }
  return out;
}

function looksDeployable(name) {
  return DEPLOYABLE_NAME.has(name) || DEPLOYABLE_EXT.has(path.extname(name).toLowerCase());
}

/* 依白名單算出部署清單，外加「白名單列了卻不存在」與「沒列但像要上線」兩份清單。 */
export function planFiles(root = ROOT) {
  const files = [];
  const missing = [];
  for (const rel of [...ROOT_FILES, ...DATA_FILES, ...VENDOR_FILES]) {
    const abs = path.join(root, rel);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) files.push(rel);
    else missing.push(rel);
  }
  for (const dir of VENDOR_DIRS) {
    const abs = path.join(root, dir);
    if (fs.existsSync(abs) && fs.statSync(abs).isDirectory()) files.push(...walkFiles(abs, dir));
    else missing.push(dir + '/');
  }

  const listed = new Set(files);
  const unlisted = [];
  // 根目錄：沒列的檔案（像要上線的）與沒列的資料夾（不是 `_`／`.` 開頭的）
  const topDirs = new Set(['data', 'vendor']);
  for (const ent of fs.readdirSync(root, { withFileTypes: true })) {
    const n = ent.name;
    if (n.startsWith('_') && !DEPLOYABLE_NAME.has(n)) continue;
    if (n.startsWith('.')) continue;
    if (KNOWN_NON_DEPLOY_ROOT.has(n)) continue;
    if (ent.isFile() && !listed.has(n) && (looksDeployable(n) || DEPLOYABLE_NAME.has(n))) unlisted.push(n);
    if (ent.isDirectory() && !topDirs.has(n)) unlisted.push(n + '/');
  }
  // data/：任何沒列的檔
  const dataAbs = path.join(root, 'data');
  if (fs.existsSync(dataAbs)) {
    for (const rel of walkFiles(dataAbs, 'data')) if (!listed.has(rel)) unlisted.push(rel);
  }
  // vendor/：沒列的檔（含白名單資料夾以外的子資料夾）
  const vendorAbs = path.join(root, 'vendor');
  if (fs.existsSync(vendorAbs)) {
    for (const ent of fs.readdirSync(vendorAbs, { withFileTypes: true })) {
      const r = 'vendor/' + ent.name;
      if (isExcluded(r)) continue;
      if (ent.isDirectory() ? !VENDOR_DIRS.includes(r) : !listed.has(r)) unlisted.push(ent.isDirectory() ? r + '/' : r);
    }
  }

  return { files: files.sort(), missing, unlisted: unlisted.sort() };
}

export function swAssetGaps(files, root = ROOT) {
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  const m = sw.match(/const\s+ASSETS\s*=\s*\[([\s\S]*?)\];/);
  if (!m) throw new Error('sw.js 裡找不到 ASSETS 陣列——格式改了就要同步改這支');
  const entries = [...m[1].matchAll(/'([^']+)'|"([^"]+)"/g)].map(x => x[1] || x[2]);
  const have = new Set(files);
  const gaps = [];
  for (const e of entries) {
    const rel = e.replace(/^\.\//, '');
    if (rel === '' || rel === '/') continue;
    if (!have.has(rel)) gaps.push(e);
  }
  return { entries, gaps };
}

function main() {
  const { files, missing, unlisted } = planFiles();

  if (missing.length) {
    console.error(`✗ 白名單列了但找不到 ${missing.length} 項：${missing.join('、')}`);
    console.error('  檔案改名或刪掉了就同步改 _tools/build-staging.mjs 的清單；不然部署會把線上那個檔刪掉。');
    process.exit(1);
  }

  const dest = path.join(ROOT, STAGING_DIRNAME);
  if (fs.existsSync(dest)) fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });

  let bytes = 0;
  const crlfFixed = [];
  for (const rel of files) {
    const src = path.join(ROOT, rel);
    const dst = path.join(dest, rel);
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    if (TEXT_EXT.has(path.extname(rel).toLowerCase())) {
      const buf = fs.readFileSync(src);
      const lf = Buffer.from(buf.toString('latin1').replace(/\r\n/g, '\n'), 'latin1');
      if (lf.length !== buf.length) crlfFixed.push(rel);
      fs.writeFileSync(dst, lf);
      bytes += lf.length;
    } else {
      fs.copyFileSync(src, dst);
      bytes += fs.statSync(src).size;
    }
  }

  console.log(`乾淨部署目錄（白名單）：${dest}`);
  console.log(`  複製 ${files.length} 個檔案，共 ${(bytes / 1024 / 1024).toFixed(2)} MB`);
  if (crlfFixed.length) console.log(`  換行 CRLF→LF ${crlfFixed.length} 檔（與 git 內容、線上一致）：${crlfFixed.join('、')}`);

  const { entries, gaps } = swAssetGaps(files);
  if (gaps.length) {
    console.error(`\n✗ sw.js ASSETS 有 ${gaps.length} 筆沒被複製進來：${gaps.join('、')}`);
    console.error('  多半是新檔沒登記進 _tools/build-staging.mjs 的白名單。');
    process.exit(1);
  }
  console.log(`  sw.js ASSETS ${entries.length} 筆全部到齊 ✓`);

  const leaked = files.filter(f => /(^|\/)[_.]/.test(f) || /\.(md|py|sql)$/i.test(f));
  if (leaked.length) {
    console.error(`\n✗ 有 ${leaked.length} 個不該出貨的檔案跑進來了：${leaked.join('、')}`);
    process.exit(1);
  }
  console.log('  沒有 `_`／`.` 開頭或 .md／.py／.sql 的檔案外洩 ✓');

  if (unlisted.length) {
    console.warn(`\n⚠ 有 ${unlisted.length} 項不在白名單、這次【沒有】打包進去，但看起來像要上線的檔：`);
    for (const u of unlisted) console.warn(`    ${u}`);
    console.warn('  如果是要上線的，加進 _tools/build-staging.mjs 的清單再重跑；是草稿／暫存就移走或改成 `_` 開頭。');
  } else {
    console.log('  沒有白名單外的可疑新檔 ✓');
  }

  console.log(`\n部署（在 App 根目錄跑，不要 cd 進 ${STAGING_DIRNAME}，免得 wrangler 快取寫進部署包）：`);
  console.log(`  npx wrangler pages deploy ${STAGING_DIRNAME} --project-name=lightcatcher --branch main --commit-dirty=true`);
}

if (process.argv[1] && __realpath(process.argv[1]) === __realpath(fileURLToPath(import.meta.url))) main();
