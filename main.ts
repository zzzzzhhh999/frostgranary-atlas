// FROSTGRANARY ATLAS — build entry (Node 22, no dependencies).
// Assembles the single-file offline game from game/style.css + game/game.js
// into game/index.html and out/index.html, and writes dossier.json.
// NOTE for submission: vendor/makefun-game.ts must be copied unchanged from
// the official make.fun kit and buildDossier imported here before entering;
// see README.md "Submission checklist". This local build does not fake it.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(join(root, 'game/style.css'), 'utf8');
const js = readFileSync(join(root, 'game/game.js'), 'utf8');

const shell = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>FROSTGRANARY ATLAS — redraw the winter roads before the thaw</title>
<style>${css}</style></head><body>
<canvas id="game"></canvas>
<div id="hud" class="panel">
  <h1>FROSTGRANARY ATLAS</h1>
  <div class="sub">Redraw the winter roads before the thaw.</div>
  <div class="row"><span>☀ Thaw</span><span id="thawtxt">0%</span></div>
  <div class="bar"><i id="thawbar"></i></div>
  <div class="row"><span>🪙 Coins</span><b id="coins">0</b></div>
  <div class="row"><span>🌾 Seed delivered</span><b id="delivered">0 / 12</b></div>
  <div class="row"><span>🔥 Village beacons lit</span><b id="beacons">0 / 9</b></div>
  <div class="row"><span>🧭 Where</span><b id="where">—</b></div>
  <div class="row"><span>🛷 Travel</span><b id="travel">On foot</b></div>
</div>
<div id="quest" class="panel"><h2>📜 GRANARY CONTRACTS</h2><div id="questbody"></div></div>
<div id="mini" class="panel"><canvas id="minicv" width="252" height="182"></canvas></div>
<div id="keys" class="panel"><kbd>W A S D</kbd> walk &nbsp;<kbd>Shift</kbd> hurry<br>
<kbd>E</kbd> talk / load / deliver &nbsp;<kbd>F</kbd> sled<br>
<kbd>1–3</kbd> take a contract &nbsp;<kbd>M</kbd> atlas map</div>
<div id="toast" class="panel"></div>
<div id="dialog" class="panel"><b id="dname"></b><p id="dtext"></p></div>
<div id="bigmap" class="panel"><h2>🗺 THE FROSTGRANARY ATLAS — 9 villages · 12 landmarks · one thawing river</h2>
<canvas id="mapcv" width="1500" height="900"></canvas></div>
<div id="title"><div class="card panel">
  <h1>FROSTGRANARY<br>ATLAS</h1>
  <h3>Every winter road exists only while the cold keeps it.</h3>
  <p>You are the seed-runner of the Nine Villages. Haul seed grain from the
  granaries across a frozen river valley — on foot, by dog-sled, over ice
  roads that melt a little more each hour. Deliver <b>12 contracts</b> and light
  the <b>9 village beacons</b> before the thaw takes the roads back.</p>
  <p>🗺 9 villages &nbsp;·&nbsp; 🏯 12 landmarks &nbsp;·&nbsp; 🌾 27 contracts &nbsp;·&nbsp; 🛷 sled &amp; bridges &nbsp;·&nbsp; ❄ one living winter</p>
  <button id="start" class="bigbtn">BEGIN THE SEED RUN</button>
  <p style="font-size:13px;opacity:.85">WASD walk · E interact · F sled · M map · 1–3 contracts</p>
</div></div>
<div id="end"><div class="card panel"><h1 id="endtitle"></h1><p id="endtext"></p>
<button class="bigbtn" onclick="location.reload()">RUN ANOTHER WINTER</button></div></div>
<script>${js}</script>
</body></html>`;

mkdirSync(join(root, 'out'), { recursive: true });
writeFileSync(join(root, 'game/index.html'), shell);
writeFileSync(join(root, 'out/index.html'), shell);

const dossier = {
  title: 'FROSTGRANARY ATLAS — redraw the winter roads before the thaw',
  summary:
    'An original offline open-world game: haul seed grain between 9 invented villages ' +
    'across a 3600x2600 frozen river valley, on foot or by dog-sled, over ice roads ' +
    'that melt as a 12-minute thaw clock runs. 27 generated contracts, 12 landmarks, ' +
    'village keepers with dialogue, beacon-lighting, minimap + full atlas, route compass, ' +
    'snowfall, dawn-to-dusk light, WebAudio chimes. Win: 12 deliveries + 9 beacons.',
  how_to_play: 'Open game/index.html in desktop Chrome. WASD walk, Shift hurry, E talk/load/deliver, F sled, 1-3 take contract, M atlas map.',
  files: ['game/index.html', 'game/game.js', 'game/style.css', 'main.ts', 'screenshots/'],
  network: 'none — fully offline static files',
  license: 'MIT',
};
writeFileSync(join(root, 'dossier.json'), JSON.stringify(dossier, null, 2));
console.log('Built game/index.html + out/index.html (' + shell.length + ' bytes), dossier.json');
console.log('vendor/makefun-game.ts present:', existsSync(join(root, 'vendor/makefun-game.ts')));
