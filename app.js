/* 千葉 GEO 道場 v3：真 Google 街景 meta 指南＋練習模式。資料核對日見 D.ver */
(() => {
const D = window.D, GD = window.GD || {};
const C = D.C, CODES = ['PH', 'MY', 'ID', 'MX', 'US', 'CA', 'BR', 'AR', 'CL', 'PE'];
const ASIA = CODES.filter(c => C[c].reg === 'asia'), AM = CODES.filter(c => C[c].reg === 'am');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const flag = (c, w = 80) => `https://flagcdn.com/w${w}/${c.toLowerCase()}.png`;
const XN = { EU: '歐洲' };
const cname = c => (C[c] && C[c].n) || (GD.CN && GD.CN[c]) || XN[c] || c;
const META = {}, ALL = [];
CODES.forEach(c => C[c].m.forEach(m => { m.c = c; META[m.i] = m; ALL.push(m); }));
const hasSV = m => m.ex.some(e => e[1]);
const ownSV = m => hasSV(m) && !m.xl;
const svMeta = ids => (ids || []).map(i => META[i]).filter(m => m && hasSV(m));
const relHd = m => `📍 對應街景：<a href="#guide/${m.c}">${C[m.c].n}</a>・${esc(m.t)}`;
function relHTML(ids, force) {
  const ms = svMeta(ids); if (!ms.length) return '';
  return `<div class="rel"><div class="relhd">${relHd(ms[0])}</div>${ms.length > 1 ? `<div class="chips">${ms.map((x, k) => `<button class="chip ${k ? '' : 'on'}" data-act="relx" data-i="${x.i}">${C[x.c].n}・${esc(x.t.length > 12 ? x.t.slice(0, 12) + '…' : x.t)}</button>`).join('')}</div>` : ''}<div class="relsv">${svHTML(ms[0], force)}</div></div>`;
}
const SRC = {
  GG: ['GeoGuessr 官方更新紀錄', 'https://geoguessr.canny.io/changelog'],
  GG0417: ['GeoGuessr 2026/4/17 更新說明', 'https://geoguessr.canny.io/changelog/patch-notes-17th-april-2026'],
  GG0508: ['GeoGuessr 2026/5/8 更新說明', 'https://geoguessr.canny.io/changelog/patch-notes-8th-may-2026'],
  SUP: ['GeoGuessr 支援中心：積分賽指南（2026/6/8 修訂）', 'https://geoguessr.freshdesk.com/support/solutions/articles/206000056733-a-guide-to-geoguessr-s-ranked-play'],
  BRM: ['Boostroom 競技指南（2026/8/22，第三方）', 'https://boostroom.com/blog/geoguessr-competitive-guide-how-to-improve-at-duels-and-ranked-games'],
  VS07: ['VirtualStreets：2026 年 7 月街景動態', 'https://virtualstreets.org/index.php/2026/08/01/last-month-on-google-street-view-july-2026/'],
  VS10: ['VirtualStreets：2026 年 10 月街景動態', 'https://virtualstreets.org/index.php/2026/11/05/last-month-on-google-street-view-october-2026/'],
  GEOR: ['PPC Land：喬治亞街景上線', 'https://ppc.land/google-street-view-is-now-live-in-georgia-covering-13-000-km/'],
  BALK: ['Google 官方部落格：巴爾幹四國街景更新', 'https://blog.google/products-and-platforms/products/maps/street-view-albania-montenegro-north-macedonia-serbia/'],
  KOS: ['Google 官方部落格：科索沃街景', 'https://blog.google/products-and-platforms/products/maps/google-street-view-kosovo/'],
  WC: ['Wikipedia：GeoGuessr World Championship', 'https://en.wikipedia.org/wiki/GeoGuessr_World_Championship']
};
const srcA = k => SRC[k] ? `<a class="src" href="${SRC[k][1]}" target="_blank" rel="noopener">${esc(SRC[k][0])}</a>` : '';
const NEWS = {
  comp: [
    ['2026-04-17', '個人倍率取代共同倍率（Solo／Team Duels）：只有贏下回合的一方會提高自己之後的傷害倍率。同一次更新也把 No Move 開放給 Bronze、Silver，並大幅減少積分 Duels 裡的黑屏點位。', 'GG0417'],
    ['2026-05-08', 'Solo Duels 推出 Turbo 模式；積分 Duels 換上新的地圖組合。', 'GG0508'],
    ['2026-06-26', '積分 Duels 加入分數衰減；Gold 段位有閒置降級與降級保護；賽後新增位置分析。', 'GG'],
    ['2026-07-03', '積分 Solo Duels 分數重置。', 'GG'],
    ['2026-08-21', '積分 Duels 地圖更新，Seabird 賽季開始；9/18 再換地圖輪替並進入 Cactus 賽季。', 'GG'],
    ['2026-10-09', '所有段位在賽後都能看「回合分析」。10/23 起 Android App 也能玩 Turbo。', 'GG'],
    ['2026-11-06', '新的積分 Duels 地圖輪替（11/2–12/14）。', 'GG'],
    ['2026-12-18', '積分 Duels 再次換上新地圖。', 'GG']
  ],
  tips: [
    ['倍率改成個人制', '只有贏回合的人倍率會往上（一般 Duels 每次 +0.5x、Turbo +1x），所以前段小勝也有價值：穩定贏回合比偶爾一次大比分重要。', 'BRM'],
    ['落後先保國家、領先降變異', '落後時別為了追血亂賭，先確保國家對；領先時相信強線索、不做花俏的區域豪賭。', 'BRM'],
    ['不確定就先鎖洲再縮小', '只有真的在兩個區域間猶豫時才插中間；線索夠強時不要因為怕而往中間退。', 'BRM'],
    ['NMPZ 由下往上掃', '底部（街景車、標線、影子）→ 中段（建築、電線桿、標誌）→ 地平線（地形、海、氣候）→ 天空與畫質（相機世代）。', 'BRM'],
    ['No Move 只放大「有字」的東西', '遠處標誌、車牌、店名、電線桿細節、路號盾牌才值得放大；一般房子和樹不用。', 'BRM'],
    ['地圖輪替很頻繁', '2026 年 6、8、9、11、12 月都換過積分地圖，練跨國通用的辨識比背特定點位划算。', 'GG'],
    ['分模式評分只是參考', 'Gold 以上才看得到 Moving／No Move／NMPZ 分開的評分，它只是統計，不影響配對與升降。', 'SUP']
  ],
  world: [
    ['2026-06-22', '喬治亞正式上線街景（約 13,000 公里）；GeoGuessr 在 8/21 把它加進分析頁。', 'GEOR'],
    ['2026-07-08', '阿爾巴尼亞、蒙特內哥羅、北馬其頓、塞爾維亞街景大更新。', 'BALK'],
    ['2026-07-31', '科索沃上線街景。', 'KOS'],
    ['2026-10', 'Google 新一代 DustBuster（DBV1）相機在日本擴大使用，澳洲有 smallcam 試點；巴西巴伊亞也拍到裝在皮卡上的 DustBuster。', 'VS10'],
    ['2026-09', '2026 世界錦標賽決賽在柏林舉行（9/2–5），冠軍是 Debre。', 'WC']
  ]
};
/* ---------- 狀態 ---------- */
const KEY = 'cgd3';
const today = () => new Date().toLocaleDateString('sv-SE');
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { S = {}; }
S = Object.assign({ xp: 0, learned: {}, box: {}, best: {}, snd: 1, auto: 1, hideLoc: 1, ans: 0, cor: 0, cs: {}, streak: { d: '', n: 0 }, daily: { d: '', f: 0, s: 0, q: 0 } }, S);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const LVT = ['見習旅人', '街景新手', '路標觀察者', '電線桿研究員', 'Meta 獵人', '區域專家', 'NMPZ 職人', '一眼認國', '世界級猜手'];
const lvOf = xp => Math.floor(Math.sqrt(xp / 60)) + 1;
const lvXp = l => (l - 1) * (l - 1) * 60;
function touchDay() {
  const t = today();
  if (S.daily.d !== t) S.daily = { d: t, f: 0, s: 0, q: 0 };
  if (S.streak.d !== t) {
    const y = new Date(Date.now() - 864e5).toLocaleDateString('sv-SE');
    S.streak = { d: t, n: S.streak.d === y ? S.streak.n + 1 : 1 };
  }
}
function gain(n, el) {
  const before = lvOf(S.xp);
  S.xp += n; save(); hdr();
  if (el) { const r = el.getBoundingClientRect(); const f = document.createElement('div'); f.className = 'xpfly'; f.textContent = '+' + n + ' XP'; f.style.left = (r.left + r.width / 2 - 24) + 'px'; f.style.top = (r.top) + 'px'; document.body.appendChild(f); setTimeout(() => f.remove(), 1000); }
  if (lvOf(S.xp) > before) { SFX.lv(); toast('升級！Lv ' + lvOf(S.xp) + '・' + LVT[Math.min(LVT.length - 1, lvOf(S.xp) - 1)]); }
}
function record(c, ok) { S.ans++; if (ok) S.cor++; const r = S.cs[c] || [0, 0]; r[0]++; if (ok) r[1]++; S.cs[c] = r; save(); }
/* ---------- 音效 ---------- */
let AC;
function tone(f, d, type = 'sine', v = .07, dl = 0) {
  if (!S.snd) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = AC.currentTime + dl, o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + .02);
  } catch (e) {}
}
const SFX = {
  tap: () => tone(620, .05, 'triangle', .035),
  ok: () => { tone(660, .1); tone(990, .16, 'sine', .07, .08); },
  bad: () => { tone(200, .22, 'sawtooth', .04); tone(150, .25, 'sawtooth', .03, .06); },
  lv: () => [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, .16, 'sine', .06, i * .07)),
  tick: () => tone(1200, .03, 'square', .02)
};
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); }
/* ---------- 街景嵌入 ---------- */
const zoom = f => Math.max(.3, Math.min(3.4, Math.log2(132 / (f * 1.15)) / .874));
const embed = e => `https://www.google.com/maps/embed?pb=!4v1766300000000!6m8!1m7!1s${e[1]}!2m2!1d${e[2]}!2d${e[3]}!3f${e[4]}!4f${e[5]}!5f${zoom(e[6]).toFixed(4)}`;
const mapsUrl = e => e[1] ? `https://www.google.com/maps/@?api=1&map_action=pano&pano=${encodeURIComponent(e[1])}&viewpoint=${e[2]},${e[3]}&heading=${e[4]}&pitch=${e[5]}&fov=${e[6]}` : e[2];
const ifr = e => `<iframe src="${embed(e)}" title="Google 街景" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>`;
const MASK = '<button class="svmask" data-act="svmask"><b>📍 地點已隱藏</b><small>點一下顯示</small></button>';
const ph = () => `<div class="svph"><div><button data-act="svload">▶ 載入真街景</button><small>Google 街景・可拖曳、縮放</small></div></div>`;
function svHTML(m, force) {
  if (!m.ex.length) return '';
  const tabs = m.ex.length > 1 ? `<div class="svtabs">${m.ex.map((e, i) => `<button data-act="svx" data-i="${i}" class="${i ? '' : 'on'}">${esc(e[0])}${e[1] ? '' : ' ↗'}</button>`).join('')}</div>` : '';
  const warn = m.k === 'car' && hasSV(m) ? '<div class="tiny" style="padding:8px 12px;background:#0c0c10;color:var(--gold)">⚠️ 街景車／相機類的範例最容易被 Google 新圖取代。畫面裡看不到描述的車或世代特徵時，點 ↗ 開 Google 地圖，用「查看更多日期」切回舊圖。</div>' : '';
  return `<div class="sv" data-m="${m.i}" data-e="0">${tabs}${exBody(m.ex[0], force)}${warn}</div>`;
}
function exBody(e, force) {
  if (!e[1]) return `<div class="svlink"><span>這個範例還沒整理成站內街景，先用 Google 地圖看。</span><a href="${esc(e[2])}" target="_blank" rel="noopener">開街景 ↗</a></div>`;
  return `<div class="svbox ${S.hideLoc ? '' : 'rev'}" data-load="${force ? 1 : 0}">${force ? ifr(e) : ph()}${MASK}<div class="svtool"><button data-act="svmask" aria-label="顯示或隱藏地點">📍</button><button data-act="svfull" aria-label="全螢幕">⤢</button><a href="${mapsUrl(e)}" target="_blank" rel="noopener" aria-label="在 Google 地圖開啟">↗</a></div></div>`;
}
function loadBox(box) {
  if (!box || box.dataset.load === '1') return;
  const sv = box.closest('.sv'), m = META[sv.dataset.m], e = m.ex[+sv.dataset.e];
  if (!e || !e[1]) return;
  box.dataset.load = '1'; const p = $('.svph', box); if (p) p.outerHTML = ifr(e);
}
function unloadBox(box) {
  if (!box || box.dataset.load !== '1') return;
  const f = $('iframe', box); if (f) f.outerHTML = ph(); box.dataset.load = '0';
}
const ioLoad = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting && S.auto) loadBox(en.target); }), { rootMargin: '400px 0px' }) : null;
const ioFar = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) unloadBox(en.target); }), { rootMargin: '1600px 0px' }) : null;
function watchSV(root) { $$('.svbox', root).forEach(b => { if (ioLoad && b.dataset.load !== '1') ioLoad.observe(b); if (ioFar) ioFar.observe(b); }); }
/* ---------- 版面骨架 ---------- */
const NAV = [['home', '🏯', '道場'], ['guide', '🗺️', '指南'], ['train', '🎯', '練習'], ['news', '📡', '情報'], ['me', '👤', '我的']];
function hdr() {
  const l = lvOf(S.xp); $('#lvchip').innerHTML = `<b>${l}</b><span>${esc(LVT[Math.min(LVT.length - 1, l - 1)])}・${S.xp} XP</span>`;
  $('#sndbtn').textContent = S.snd ? '🔊' : '🔇';
}
function navs(cur) {
  const h = NAV.map(([r, i, t]) => `<a href="#${r}" class="${cur === r ? 'on' : ''}"><span>${i}</span>${t}</a>`).join('');
  $('#bnav').innerHTML = h; $('#tnav').innerHTML = NAV.map(([r, , t]) => `<a href="#${r}" class="${cur === r ? 'on' : ''}">${t}</a>`).join('');
}
const TOPNAV = { home: 'home', guide: 'guide', train: 'train', flash: 'train', spot: 'train', duel: 'train', speed: 'train', news: 'news', me: 'me' };
let cleanup = null;
function route() {
  if (cleanup) { cleanup(); cleanup = null; }
  const [v, a] = (location.hash.slice(1) || 'home').split('/');
  const view = V[v] ? v : 'home';
  navs(TOPNAV[view]); touchDay(); save(); hdr();
  const app = $('#app'); app.classList.remove('enter'); void app.offsetWidth;
  app.innerHTML = V[view](a); app.classList.add('enter');
  window.scrollTo(0, 0); watchSV(app);
  $$('.bar i[data-w]', app).forEach(b => requestAnimationFrame(() => b.style.width = b.dataset.w + '%'));
}
/* ---------- 共用片段 ---------- */
function mastery(c) { const s1 = C[c].m.filter(m => m.s === 'S1'); const n = s1.filter(m => S.learned[m.i]).length; return [n, s1.length]; }
function ctile(c) {
  const [n, t] = mastery(c), p = Math.round(n / t * 100);
  return `<a class="ctile" href="#guide/${c}"><img src="${flag(c)}" alt=""><div><div class="nm">${C[c].n}</div><div class="tiny">${C[c].en}・${C[c].m.length} 條</div></div><div class="ring" style="--p:${p}"><i>${p}%</i></div></a>`;
}
function genBars(g) {
  if (!g) return `<div class="tiny" style="margin-top:6px">這國的世代比例還沒抄錄，下一版補上。</div>`;
  return `<div class="gens">${g.map((v, i) => `<div class="genrow"><span>Gen ${i + 1}</span><div class="bar"><i data-w="${Math.max(v, v ? 1.5 : 0)}"></i></div><b>${v}%</b></div>`).join('')}</div>`;
}
function mcard(m) {
  const on = S.learned[m.i];
  return `<article class="mc" id="m-${m.i}"><div class="hd"><div class="meta"><span class="pill">${esc(D.CATN[m.k] || m.k)}</span>${m.s === 'S1' ? '<span class="pill r">認國家</span>' : '<span class="pill">分區域</span>'}${m.q ? '<span class="pill g">閃卡題</span>' : ''}</div><h3>${esc(m.t)}</h3>${m.x ? `<p>${esc(m.x)}</p>` : ''}${m.why ? `<p class="tiny" style="color:var(--gold)">📷 沒有街景範例：${esc(m.why)}</p>` : ''}${m.xl ? `<p class="tiny">🔗 相關街景借自：${m.xl.map(i => '〈' + esc(META[i] ? META[i].t : i) + '〉').join('')}</p>` : ''}</div>${svHTML(m)}<div class="ft"><button class="learn ${on ? 'on' : ''}" data-act="learn" data-id="${m.i}">${on ? '✓ 學會了' : '標記學會'}</button>${m.img ? `<a class="lnk" href="https://www.plonkit.net${esc(m.img)}" target="_blank" rel="noopener">Plonk It 原圖 ↗</a>` : ''}${!m.ex.length && !m.img ? '<span class="tiny">文字資訊</span>' : ''}</div></article>`;
}
/* ---------- 視圖 ---------- */
const V = {};
V.home = () => {
  const l = lvOf(S.xp), nx = lvXp(l + 1), cu = lvXp(l), pct = Math.round((S.xp - cu) / (nx - cu) * 100);
  const dl = S.daily, task = (ok, t, h) => `<a class="ctile" href="${h}"><span style="font-size:22px">${ok ? '✅' : '⬜'}</span><div><div class="nm">${t}</div></div></a>`;
  const svn = ALL.filter(hasSV).length;
  return `<section class="hero"><div class="eyebrow">CHIBA GEO DOJO・2026</div><h1>一眼認國，<br>從真街景練起。</h1><p class="muted small">每條 meta 都配 Google 真街景範例（站內 ${svn} 條可直接轉動），加上 Plonk It 以外的知識庫與 2026 最新情報。</p><div class="stats"><div class="stat"><b>Lv ${l}</b><span>${esc(LVT[Math.min(LVT.length - 1, l - 1)])}</span></div><div class="stat"><b>${S.streak.n}</b><span>連續天數</span></div><div class="stat"><b>${S.ans ? Math.round(S.cor / S.ans * 100) : 0}%</b><span>總答對率</span></div></div><div class="bar" style="margin-top:14px"><i data-w="${pct}"></i></div><div class="tiny" style="margin-top:6px">距離 Lv ${l + 1} 還差 ${nx - S.xp} XP</div></section>
  <h2>今日任務</h2><div class="grid g3">${task(dl.f >= 10, 'Meta 閃卡 10 張', '#flash')}${task(dl.s >= 1, '街景考題 1 輪', '#spot')}${task(dl.q >= 1, '混淆對決 1 輪', '#duel')}</div>
  <h2>開始練習</h2><div class="grid g2">${modeCards()}</div>
  <h2>國家指南</h2><div class="grid g2">${CODES.map(ctile).join('')}</div>
  <h2>2026 最新</h2><div class="card">${NEWS.comp.slice(-2).concat(NEWS.world.slice(0, 1)).map(n => `<div class="small" style="margin-bottom:8px"><b style="color:var(--red2)">${n[0]}</b>　${esc(n[1])}</div>`).join('')}<a class="btn ghost" href="#news" style="margin-top:6px">看全部情報</a></div>
  <div class="foot">資料核對：${D.ver}・Meta 改寫自 Plonk It（CC BY-NC-SA 4.0）・街景 © Google</div>`;
};
function modeCards() {
  const b = S.best;
  return [['#flash', '🃏', 'Meta 閃卡', '看線索猜國家，答完看真街景。會記住你錯過的卡，下次優先複習。', 'SRS'],
    ['#spot', '🔍', '街景考題', '直接給你一張真街景，找出它示範的是哪一條 meta。', b.spot ? '最佳 ' + b.spot + '/10' : 'NEW'],
    ['#duel', '⚔️', '混淆對決', '墨西哥 vs 菲律賓、馬來西亞 vs 印尼、美國 vs 加拿大……二選一限時。', b.duel ? '最佳 ' + b.duel + '/12' : 'VS'],
    ['#speed', '⚡', '國家速記', '60 秒：國旗、網域、文字、相機世代，越快越多分。', b.speed ? '最佳 ' + b.speed : '60s']]
    .map(([h, i, t, d, g]) => `<a class="mode" href="${h}"><span class="tag">${g}</span><span class="ic">${i}</span><b>${t}</b><span class="muted small">${d}</span></a>`).join('');
}
V.train = () => `<div class="eyebrow">TRAINING</div><h1>練習場</h1><p class="muted small">先在閃卡記住線索，再用街景考題練「看得到」，最後用對決與速記練反應。</p><div class="grid g2">${modeCards()}</div>`;
V.guide = c => c && C[c] ? countryView(c) : `<div class="eyebrow">COUNTRY GUIDE</div><h1>國家指南</h1><p class="muted small">跟 Plonk It 一樣分成「認國家」與「分區域」，每條街景類 meta 都附 Google 真街景；另有 Plonk It 以外的延伸知識與 2026 動態。</p><h2>東南亞</h2><div class="grid g2">${ASIA.map(ctile).join('')}</div><h2>美洲</h2><div class="grid g2">${AM.map(ctile).join('')}</div>`;
let GT = { c: '', tab: 's1', cat: '' };
function countryView(c) {
  if (GT.c !== c) GT = { c, tab: 's1', cat: '' };
  const x = C[c], [n, t] = mastery(c);
  return `<a class="lnk" href="#guide">← 全部國家</a><section class="hero" style="margin-top:10px"><div class="cbanner"><img src="${flag(c, 160)}" alt=""><div><div class="eyebrow">${esc(x.en)}</div><h1 style="margin:0">${esc(x.n)}</h1><div class="tiny">已學會 ${n}/${t} 條認國家 meta</div></div></div>
  <div class="facts"><div class="fact"><div class="k">網域</div><div class="v">${esc(x.dom)}</div></div><div class="fact"><div class="k">行駛方向</div><div class="v drive">${x.dr === 'L' ? '⬅️ 靠左' : '靠右 ➡️'}</div></div><div class="fact wide"><div class="k">相機世代比例（Plonk It 統計）</div>${genBars(x.gen)}</div><div class="fact wide"><div class="k">語言與文字</div><div class="small">${esc(x.lang)}</div></div></div></section>
  <div class="tabs"><button data-act="gtab" data-t="s1" class="${GT.tab === 's1' ? 'on' : ''}">① 認國家</button><button data-act="gtab" data-t="s2" class="${GT.tab === 's2' ? 'on' : ''}">② 分區域</button><button data-act="gtab" data-t="ext" class="${GT.tab === 'ext' ? 'on' : ''}">③ 延伸＋2026</button></div><div id="gbody">${gbody(c)}</div>`;
}
function gbody(c) {
  const x = C[c];
  if (GT.tab === 'ext') {
    const cards = (GD.CARDS || []).map((k, j) => [k, D.MK[j]]).filter(([k, mk]) => (k[6] || '').split(' ').includes(c) && mk && mk[0] !== 'X' && (mk[0] === 'NA' || svMeta(mk).length)).map(([k, mk]) => { k = k.slice(); k.mk = mk; return k; });
    const pairs = (GD.QPAIRS || []).filter(p => p.a === c || p.b === c);
    return `<h2>2026 街景動態</h2>${x.upd.length ? `<div class="tl">${x.upd.map(u => `<div class="tli"><div class="d">${u[0]}</div><div class="small">${esc(u[1])}</div>${srcA(u[2])}</div>`).join('')}</div>` : '<div class="empty">目前沒有查到 2026 年的重大變動。</div>'}
    <h2>知識庫延伸（Plonk It 以外）</h2>${cards.length ? cards.map(k => `<div class="kb"><h4>${esc(k[1])}${k.mk[0] === 'NA' ? ' <span class="pill">戰術・非街景</span>' : ''}</h4><p>${esc(k[2])}</p>${k.mk[0] === 'NA' ? '' : relHTML(k.mk, false)}<div class="tiny" style="margin-top:4px">${esc((GD.CAT || {})[k[0]] || '')}${k[3] && GD.VER ? '・' + esc(GD.VER[k[3]] || '') : ''}${k[6] && k[6] !== c ? '・相關：' + k[6].split(' ').map(cname).join('、') : ''}</div></div>`).join('') : '<div class="empty">沒有額外卡片。</div>'}
    ${pairs.length ? `<h2>容易搞混</h2><div class="grid g2">${pairs.map(p => `<a class="mode" href="#duel/${p.id}"><span class="ic">⚔️</span><b>${cname(p.a)} vs ${cname(p.b)}</b><span class="muted small">${p.items.length} 題二選一</span></a>`).join('')}</div>` : ''}`;
  }
  const list = x.m.filter(m => m.s === (GT.tab === 's1' ? 'S1' : 'S2'));
  const cats = [...new Set(list.map(m => m.k))];
  const shown = GT.cat ? list.filter(m => m.k === GT.cat) : list;
  const sv = list.filter(hasSV).length;
  return `<div class="chips"><button class="chip ${GT.cat ? '' : 'on'}" data-act="gcat" data-k="">全部 ${list.length}</button>${cats.map(k => `<button class="chip ${GT.cat === k ? 'on' : ''}" data-act="gcat" data-k="${k}">${esc(D.CATN[k] || k)}</button>`).join('')}</div><div class="tiny" style="margin-bottom:10px">附真街景 ${sv}／${list.length} 條${list.length - sv ? `・${list.length - sv} 條是看不到的知識（見最下方）` : ''}。${S.auto ? '捲到就會自動載入街景（可在「我的」關閉）。' : '點「載入真街景」才會載入。'}</div>${shown.filter(hasSV).map(mcard).join('')}${shown.some(m => !hasSV(m)) ? `<h2>還在找街景範例（${shown.filter(m => !hasSV(m)).length}）</h2><p class="tiny" style="margin-top:-6px">車牌、區碼、覆蓋範圍這類知識，街景本身示範不出來（車牌會被模糊）；每張卡下面寫了原因，能找到可靠點位就會補上。</p>${shown.filter(m => !hasSV(m)).map(mcard).join('')}` : ''}`;
}
/* ---------- Meta 閃卡 ---------- */
const IV = [0, 1, 2, 4, 8, 16];
let F = null;
function deckOf(d) { return ALL.filter(m => m.q && ownSV(m) && (d === 'all' || (d === 'asia' ? ASIA : d === 'am' ? AM : [d]).includes(m.c))); }
function pickSession(d) {
  const now = Date.now(), pool = deckOf(d);
  const due = pool.filter(m => S.box[m.i] && S.box[m.i][1] <= now).sort((a, b) => S.box[a.i][0] - S.box[b.i][0]);
  const fresh = shuf(pool.filter(m => !S.box[m.i]));
  const rest = pool.filter(m => S.box[m.i] && S.box[m.i][1] > now).sort((a, b) => S.box[a.i][1] - S.box[b.i][1]);
  return due.concat(fresh, rest).slice(0, 10);
}
V.flash = () => {
  F = { d: F ? F.d : 'all', q: [], i: 0, ok: 0, combo: 0, xp: 0, done: false };
  F.q = pickSession(F.d);
  return `<div id="fl">${flashHTML()}</div>`;
};
function optList(m) {
  const pool = m.c && C[m.c].reg === 'asia' ? ASIA : AM;
  return shuf([m.c].concat(shuf(pool.filter(c => c !== m.c)).slice(0, pool.length >= 4 ? 3 : pool.length - 1)));
}
function flashHTML() {
  if (!F.q.length) return `<div class="empty">這組沒有可出題的卡。</div>`;
  if (F.i >= F.q.length) {
    S.daily.f += F.q.length; save();
    return `<div class="eyebrow">ROUND CLEAR</div><h1>這輪 ${F.ok}/${F.q.length}</h1><div class="card"><div class="big" style="color:var(--gold)">+${F.xp} XP</div><p class="muted small">答錯的卡會在 10 分鐘後重新排進複習；答對的會越隔越久才出現。</p><div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" data-act="fagain">再來 10 張</button><a class="btn ghost" href="#spot">去街景考題</a></div></div>`;
  }
  const m = F.q[F.i], due = Object.values(S.box).filter(b => b[1] <= Date.now()).length;
  F.opts = optList(m);
  return `<div class="chips">${[['all', '全部'], ['asia', '東南亞'], ['am', '美洲']].concat(CODES.map(c => [c, C[c].n])).map(([k, t]) => `<button class="chip ${F.d === k ? 'on' : ''}" data-act="fdeck" data-d="${k}">${t}</button>`).join('')}</div>
  <div class="qtop"><span class="tiny">${F.i + 1}/${F.q.length}</span><div class="prog"><i style="width:${F.i / F.q.length * 100}%"></i></div><span class="combo">${F.combo > 1 ? '🔥 ' + F.combo + ' 連' : ''}</span></div>
  <div class="qcard"><div class="meta"><span class="pill">${esc(D.CATN[m.k])}</span>${S.box[m.i] ? `<span class="pill">複習・盒 ${S.box[m.i][0]}</span>` : '<span class="pill g">新卡</span>'}</div><div class="clue">${esc(m.t)}</div><div class="tiny">這條線索指向哪一國？${due ? '・待複習 ' + due + ' 張' : ''}</div>
  <div class="opts">${F.opts.map(c => `<button class="opt" data-act="fans" data-c="${c}"><img src="${flag(c, 40)}" alt="">${C[c].n}</button>`).join('')}</div><div id="frev"></div></div>`;
}
function flashAnswer(btn) {
  if (F.lock) return; F.lock = true;
  const m = F.q[F.i], ok = btn.dataset.c === m.c, b = S.box[m.i] || [0, 0];
  $$('.opt', $('#fl')).forEach(o => { o.disabled = true; if (o.dataset.c === m.c) o.classList.add('ok'); else if (o === btn) o.classList.add('no'); else o.classList.add('dim'); });
  if (ok) { F.ok++; F.combo++; b[0] = Math.min(5, b[0] + 1); b[1] = Date.now() + IV[b[0]] * 864e5; const g = 10 + Math.min(10, (F.combo - 1) * 2); F.xp += g; gain(g, btn); SFX.ok(); }
  else { F.combo = 0; b[0] = 1; b[1] = Date.now() + 6e5; F.xp += 2; gain(2); SFX.bad(); }
  S.box[m.i] = b; record(m.c, ok); save();
  $('#frev').innerHTML = `<div class="reveal"><div class="verdict ${ok ? 'ok' : 'no'}">${ok ? '答對！' : '是' + C[m.c].n}</div><p class="muted small">${esc(m.x)}</p>${svHTML(m, S.auto)}<div class="row" style="margin-top:12px;gap:8px"><button class="btn" data-act="fnext">${F.i + 1 < F.q.length ? '下一張 →' : '看結果'}</button><a class="lnk" href="#guide/${m.c}">看${C[m.c].n}指南</a></div></div>`;
  watchSV($('#frev'));
}
/* ---------- 街景考題 ---------- */
let SP = null;
V.spot = () => { SP = { i: 0, ok: 0, q: shuf(ALL.filter(ownSV)).slice(0, 10) }; return `<div id="sp">${spotHTML()}</div>`; };
function spotOpts(m) {
  const same = shuf(C[m.c].m.filter(x => x !== m && x.t !== m.t));
  const pick = same.slice(0, 3);
  if (pick.length < 3) pick.push(...shuf(ALL.filter(x => x.c !== m.c)).slice(0, 3 - pick.length));
  return shuf([m].concat(pick));
}
function spotHTML() {
  if (SP.i >= SP.q.length) {
    S.daily.s++; if (!S.best.spot || SP.ok > S.best.spot) S.best.spot = SP.ok; save();
    return `<div class="eyebrow">RESULT</div><h1>街景考題 ${SP.ok}/10</h1><div class="card"><p class="muted small">看不到線索的題目，回指南把那條 meta 的街景多轉幾圈。</p><div class="row" style="gap:8px"><button class="btn" data-act="sagain">再一輪</button><a class="btn ghost" href="#train">回練習場</a></div></div>`;
  }
  const m = SP.q[SP.i], ei = m.ex.findIndex(e => e[1]);
  SP.opts = spotOpts(m);
  return `<div class="qtop"><span class="tiny">${SP.i + 1}/10</span><div class="prog"><i style="width:${SP.i * 10}%"></i></div><span class="combo">✔ ${SP.ok}</span></div>
  <div class="mc"><div class="hd"><div class="meta"><span class="pill r">${C[m.c].n}</span><span class="pill">${m.s === 'S1' ? '認國家' : '分區域'}</span></div><h3>這張街景示範的是哪一條線索？</h3><p class="tiny">可以拖曳、放大找線索；地點先藏起來，答完再點 📍 看在哪裡。</p></div><div class="sv" data-m="${m.i}" data-e="${ei}">${exBody(m.ex[ei], true)}</div></div>
  <div class="opts one">${SP.opts.map((o, k) => `<button class="opt" data-act="sans" data-k="${k}">${esc(o.t)}</button>`).join('')}</div><div id="srev"></div>`;
}
function spotAnswer(btn) {
  if (SP.lock) return; SP.lock = true;
  const m = SP.q[SP.i], pickd = SP.opts[+btn.dataset.k], ok = pickd === m;
  $$('.opt', $('#sp')).forEach((o, k) => { o.disabled = true; if (SP.opts[k] === m) o.classList.add('ok'); else if (o === btn) o.classList.add('no'); else o.classList.add('dim'); });
  if (ok) { SP.ok++; gain(12, btn); SFX.ok(); } else { gain(2); SFX.bad(); }
  record(m.c, ok);
  $('#srev').innerHTML = `<div class="reveal card"><div class="verdict ${ok ? 'ok' : 'no'}">${ok ? '看到了！' : '答案：' + esc(m.t)}</div><p class="muted small">${esc(m.x || '')}</p><button class="btn" data-act="snext" style="margin-top:10px">${SP.i + 1 < 10 ? '下一題 →' : '看結果'}</button></div>`;
}
/* ---------- 混淆對決 ---------- */
let DU = null;
V.duel = id => {
  const P = GD.QPAIRS || [];
  const pairs = id && P.find(p => p.id === id) ? [P.find(p => p.id === id)] : P;
  const items = []; pairs.forEach(p => p.items.forEach((it, j) => { const mk = D.MQ[p.id + ':' + j]; if (mk && svMeta([mk]).length) items.push({ p, it, mk }); }));
  DU = { id: id || '', q: shuf(items).slice(0, 12), i: 0, ok: 0, t: null };
  cleanup = () => clearTimeout(DU.t);
  return `<div class="chips"><a class="chip ${id ? '' : 'on'}" href="#duel">全部混搭</a>${P.filter(p => p.items.some((it, j) => D.MQ[p.id + ':' + j] && svMeta([D.MQ[p.id + ':' + j]]).length)).map(p => `<a class="chip ${id === p.id ? 'on' : ''}" href="#duel/${p.id}">${cname(p.a)} vs ${cname(p.b)}</a>`).join('')}</div><div id="du">${duelHTML()}</div>`;
};
function duelHTML() {
  if (DU.i >= DU.q.length) {
    S.daily.q++; if (!S.best.duel || DU.ok > S.best.duel) S.best.duel = DU.ok; save();
    return `<div class="eyebrow">RESULT</div><h1>對決 ${DU.ok}/${DU.q.length}</h1><div class="card"><p class="muted small">每題 10 秒，練的是在 NMPZ 裡一眼分辨鄰近國家。</p><div class="row" style="gap:8px"><button class="btn" data-act="dagain">再戰</button><a class="btn ghost" href="#train">回練習場</a></div></div>`;
  }
  const { p, it } = DU.q[DU.i];
  setTimeout(() => startTimer(), 30);
  return `<div class="qtop"><span class="tiny">${DU.i + 1}/${DU.q.length}</span><div class="prog"><i style="width:${DU.i / DU.q.length * 100}%"></i></div><span class="combo">✔ ${DU.ok}</span></div>
  <div class="qcard"><div class="tiny">${cname(p.a)} 還是 ${cname(p.b)}？</div><div class="clue">${esc(it[0])}</div><div class="timer"><i id="dt"></i></div>
  <div class="pair">${['a', 'b'].map(s => `<button class="opt" data-act="dans" data-s="${s}"><img src="${flag(p[s], 80)}" alt="">${cname(p[s])}</button>`).join('')}</div><div id="drev"></div></div>`;
}
function startTimer() {
  const bar = $('#dt'); if (!bar) return;
  bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth;
  bar.style.transition = 'width 10s linear'; bar.style.width = '0%';
  clearTimeout(DU.t); DU.t = setTimeout(() => duelAnswer(null), 10000);
}
function duelAnswer(btn) {
  if (DU.lock || !$('#du')) return; DU.lock = true; clearTimeout(DU.t);
  const { p, it, mk } = DU.q[DU.i], ok = !!btn && btn.dataset.s === it[1];
  const bar = $('#dt'); if (bar) { bar.style.transition = 'none'; bar.style.width = getComputedStyle(bar).width; }
  $$('.pair .opt', $('#du')).forEach(o => { o.disabled = true; if (o.dataset.s === it[1]) o.classList.add('ok'); else if (o === btn) o.classList.add('no'); else o.classList.add('dim'); });
  if (ok) { DU.ok++; gain(8, btn); SFX.ok(); } else { SFX.bad(); }
  record(p[it[1]], ok);
  $('#drev').innerHTML = `<div class="reveal"><div class="verdict ${ok ? 'ok' : 'no'}">${btn ? (ok ? '正確' : '是' + cname(p[it[1]])) : '時間到！是' + cname(p[it[1]])}</div><p class="muted small">${esc(it[2])}</p>${relHTML([mk], !!S.auto)}<button class="btn" data-act="dnext" style="margin-top:12px">${DU.i + 1 < DU.q.length ? '下一題 →' : '看結果'}</button></div>`;
  watchSV($('#drev'));
}
/* ---------- 國家速記 ---------- */
const BANK = [['televisi（荷蘭語影響的拼法）', 'ID'], ['televisyen（英語影響的拼法）', 'MY'], ['BERHENTI／BERI LALUAN 標誌字樣', 'MY'], ['停車標誌寫 ALTO', 'MX'], ['-ão、lh、nh 的拼字', 'BR'], ['centre、colour＋km/h', 'CA'], ['center、color＋mph', 'US'], ['價格寫 Rp', 'ID'], ['價格寫 S/', 'PE'], ['OXXO、Pemex 招牌', 'MX'], ['地名結尾 -tlan、-tepec', 'MX'], ['路牌寫 Kabupaten', 'ID'], ['東南亞三國裡唯一靠右行駛', 'PH'], ['速限牌寫 SPEED LIMIT', 'US'], ['速限牌寫 MAXIMUM', 'CA'], ['法文停車標誌 ARRÊT', 'CA'], ['Gen 3 佔 26.3%（十國最高）', 'MY'], ['Gen 3 只佔 5.1%（十國最低）', 'BR'], ['常見中文字招牌的東南亞國家', 'MY'], ['機車有前車牌的東南亞國家', 'ID'], ['道路字母從北 A 排到南 Y', 'CL'], ['州的兩字母縮寫＋CEP 郵遞區號', 'BR'], ['里程碑寫 RN 國道／RP 省道', 'AR'], ['政黨標誌與 S/ 價格', 'PE'], ['英文招牌＋西班牙語源地名、靠右行駛的亞洲國家', 'PH']];
let SPD = null;
function speedQ() {
  const r = Math.random();
  let q;
  if (r < .25) { const c = rnd(CODES); q = { t: '網域 ' + C[c].dom, a: c }; }
  else if (r < .5) { const c = rnd(CODES); q = { img: flag(c, 320), t: '這面國旗是？', a: c }; }
  else { const bi = Math.floor(Math.random() * BANK.length), b = BANK[bi]; q = { t: b[0], a: b[1], b: bi }; }
  q.o = shuf([q.a].concat(shuf(CODES.filter(c => c !== q.a)).slice(0, 3)));
  return q;
}
V.speed = () => { SPD = { on: false, sc: 0, n: 0, left: 60, iv: null }; return `<div id="spd">${speedIntro()}</div>`; };
const speedIntro = () => `<div class="eyebrow">SPEED RUN</div><h1>國家速記 60 秒</h1><div class="card"><p class="muted small">國旗、網域、文字語言、相機世代——都是不靠街景也能背的硬資訊。答對 +1、連對越多 XP 越多。</p><p class="small">最佳紀錄：<b>${S.best.speed || 0}</b></p><button class="btn w" data-act="sgo">開始 ⚡</button></div>`;
function speedHTML() {
  const q = SPD.cur = speedQ();
  return `<div class="qtop"><span class="big" style="font-size:28px" id="sleft">${SPD.left}</span><div class="prog"><i id="sbar" style="width:${SPD.left / 60 * 100}%"></i></div><span class="combo">★ ${SPD.sc}</span></div>
  <div class="qcard" style="text-align:center">${q.img ? `<img class="flagq" src="${q.img}" alt="國旗">` : ''}<div class="clue">${esc(q.t)}</div><div class="opts">${q.o.map(c => `<button class="opt" data-act="sans2" data-c="${c}">${C[c].n}</button>`).join('')}</div></div>`;
}
function speedStart() {
  SPD = { on: true, sc: 0, n: 0, left: 60, combo: 0, seen: [] };
  $('#spd').innerHTML = speedHTML();
  SPD.iv = setInterval(() => {
    SPD.left--; const l = $('#sleft'), b = $('#sbar'); if (l) l.textContent = SPD.left; if (b) b.style.width = (SPD.left / 60 * 100) + '%';
    if (SPD.left <= 5 && SPD.left > 0) SFX.tick();
    if (SPD.left <= 0) speedEnd();
  }, 1000);
  cleanup = () => clearInterval(SPD.iv);
}
function speedAns(btn) {
  if (!SPD.on || SPD.lock) return; SPD.lock = true;
  const ok = btn.dataset.c === SPD.cur.a; SPD.n++;
  btn.classList.add(ok ? 'ok' : 'no');
  if (ok) { SPD.sc++; SPD.combo++; SFX.ok(); gain(3 + Math.min(5, SPD.combo), btn); } else { SPD.combo = 0; SFX.bad(); $$('.opt', $('#spd')).forEach(o => { if (o.dataset.c === SPD.cur.a) o.classList.add('ok'); }); }
  record(SPD.cur.a, ok);
  if (SPD.cur.b != null && D.MB[SPD.cur.b] !== 'NA' && !SPD.seen.includes(SPD.cur.b)) SPD.seen.push(SPD.cur.b);
  setTimeout(() => { SPD.lock = false; if (SPD.on) $('#spd').innerHTML = speedHTML(); }, ok ? 260 : 750);
}
function speedReview() {
  const it = SPD.seen.map(b => [BANK[b], D.MB[b]]).filter(([, id]) => svMeta([id]).length).slice(0, 6);
  if (!it.length) return '';
  return `<h2>這輪的街景複習</h2>${it.map(([b, id]) => `<div class="kb"><h4>${esc(b[0])} → ${C[b[1]].n}</h4>${relHTML([id], false)}</div>`).join('')}`;
}
function speedEnd() {
  clearInterval(SPD.iv); SPD.on = false;
  const nb = !S.best.speed || SPD.sc > S.best.speed; if (nb) S.best.speed = SPD.sc; save();
  if (nb && SPD.sc) SFX.lv();
  $('#spd').innerHTML = `<div class="eyebrow">TIME UP</div><h1>${SPD.sc} 分${nb && SPD.sc ? '・新紀錄！' : ''}</h1><div class="card"><p class="muted small">答了 ${SPD.n} 題，正確率 ${SPD.n ? Math.round(SPD.sc / SPD.n * 100) : 0}%。</p><div class="row" style="gap:8px"><button class="btn" data-act="sgo">再挑戰</button><a class="btn ghost" href="#train">回練習場</a></div></div>${speedReview()}`;
  watchSV($('#spd'));
}
/* ---------- 情報 ---------- */
V.news = () => {
  const tac = (GD.CARDS || []).filter(k => k[0] === 'tac').slice(0, 8);
  const cam = [28, 33, 34].map(j => [GD.CARDS[j], D.MK[j]]).filter(([k, mk]) => k && svMeta(mk).length);
  return `<div class="eyebrow">INTEL・${D.ver}</div><h1>2026 最新情報</h1><p class="muted small">只放查得到來源的內容，每條都附出處；第三方整理會標明。</p>
  <h2>競技 Duels 今年改了什麼</h2><div class="tl">${NEWS.comp.map(n => `<div class="tli"><div class="d">${n[0]}</div><div class="small">${esc(n[1])}</div>${srcA(n[2])}</div>`).join('')}</div>
  <h2>NMPZ／No Move 實戰要點</h2><div class="grid g2">${NEWS.tips.map(t => `<div class="kb"><h4>${esc(t[0])}</h4><p>${esc(t[1])}</p><div style="margin-top:6px">${srcA(t[2])}</div></div>`).join('')}</div>
  <h2>2026 街景覆蓋與相機</h2><div class="tl">${NEWS.world.map(n => `<div class="tli"><div class="d">${n[0]}</div><div class="small">${esc(n[1])}</div>${srcA(n[2])}</div>`).join('')}${CODES.flatMap(c => C[c].upd.map(u => `<div class="tli"><div class="d">${u[0]}・${C[c].n}</div><div class="small">${esc(u[1])}</div>${srcA(u[2])}</div>`)).join('')}</div>
  <h2>相機世代辨識（附街景）</h2>${cam.map(([k, mk]) => `<div class="kb"><h4>${esc(k[1])}</h4><p>${esc(k[2])}</p>${relHTML(mk, false)}</div>`).join('')}<h2>知識庫：通用戰術</h2><p class="tiny">這些是時間分配、落點策略之類的打法，本身不是街景上看得到的東西。</p>${tac.map(k => `<div class="kb"><h4>${esc(k[1])} <span class="pill">戰術・非街景</span></h4><p>${esc(k[2])}</p></div>`).join('')}
  <h2>其他好用資源</h2><div class="grid g2"><a class="mode" href="https://www.plonkit.net" target="_blank" rel="noopener"><span class="ic">📘</span><b>Plonk It</b><span class="muted small">本站 meta 的主要來源，分國指南最完整。</span></a><a class="mode" href="https://learnablemeta.com" target="_blank" rel="noopener"><span class="ic">🧩</span><b>LearnableMeta</b><span class="muted small">GeoGuessr 地圖＋腳本，每回合結束直接告訴你錯過哪條 meta。</span></a><a class="mode" href="https://geohints.com" target="_blank" rel="noopener"><span class="ic">🔎</span><b>GeoHints</b><span class="muted small">依類別整理的 meta 資料庫（電線桿、路樁、車牌……）。</span></a></div>`;
};
/* ---------- 我的 ---------- */
V.me = () => {
  const l = lvOf(S.xp), sw = (k, t, d) => `<div class="set"><div><b>${t}</b><div class="tiny">${d}</div></div><button class="sw ${S[k] ? 'on' : ''}" data-act="tog" data-k="${k}" aria-label="${t}"></button></div>`;
  const rows = CODES.map(c => { const [n, t] = mastery(c), r = S.cs[c] || [0, 0]; return `<div class="genrow" style="grid-template-columns:70px 1fr 90px"><span>${C[c].n}</span><div class="bar"><i data-w="${Math.round(n / t * 100)}"></i></div><span class="tiny">${n}/${t}・答對 ${r[0] ? Math.round(r[1] / r[0] * 100) : '—'}${r[0] ? '%' : ''}</span></div>`; }).join('');
  return `<div class="eyebrow">PROFILE</div><h1>Lv ${l}・${esc(LVT[Math.min(LVT.length - 1, l - 1)])}</h1><div class="stats"><div class="stat"><b>${S.xp}</b><span>總 XP</span></div><div class="stat"><b>${S.ans}</b><span>總答題</span></div><div class="stat"><b>${S.streak.n}</b><span>連續天數</span></div></div>
  <h2>各國熟練度</h2><div class="card gens">${rows}</div><div class="tiny" style="margin-top:6px">左：已標記學會的認國家 meta；右：練習答對率。</div>
  <h2>設定</h2><div class="card">${sw('snd', '音效', '答對、答錯、升級的提示音')}${sw('auto', '自動載入街景', '捲到就載入；關掉會改成點一下才載入，比較省流量')}${sw('hideLoc', '隱藏街景地點', '蓋住街景左上角的地名卡，需要時點 📍 再打開')}<div class="set"><div><b>清除進度</b><div class="tiny">XP、閃卡複習排程、學會標記全部歸零</div></div><button class="btn ghost" data-act="reset">清除</button></div></div>
  <h2>來源與授權</h2><div class="card small muted"><p>Meta 內容與範例點位改寫自 <a href="https://www.plonkit.net" target="_blank" rel="noopener">Plonk It</a>（CC BY-NC-SA 4.0），本站為非商業個人學習用途，改寫內容同樣以 CC BY-NC-SA 4.0 分享。</p><p>街景為 Google 地圖官方嵌入（© Google），本站不儲存任何街景畫面；國旗圖來自 flagcdn.com。</p><p>2026 情報來源：GeoGuessr 官方更新紀錄與支援中心、Google 官方部落格、VirtualStreets 月報、Boostroom（第三方）。延伸卡片來自 CHIBA GEOGUESSR 知識庫。</p><p>資料核對日：${D.ver}</p></div>`;
};
/* ---------- 事件 ---------- */
const ACT = {
  learn: t => { const id = t.dataset.id; if (S.learned[id]) delete S.learned[id]; else { S.learned[id] = 1; gain(1, t); } save(); t.classList.toggle('on', !!S.learned[id]); t.textContent = S.learned[id] ? '✓ 學會了' : '標記學會'; SFX.tap(); },
  gtab: t => { GT.tab = t.dataset.t; GT.cat = ''; $$('.tabs button').forEach(b => b.classList.toggle('on', b === t)); $('#gbody').innerHTML = gbody(GT.c); watchSV($('#gbody')); SFX.tap(); },
  gcat: t => { GT.cat = t.dataset.k; $('#gbody').innerHTML = gbody(GT.c); watchSV($('#gbody')); SFX.tap(); },
  svload: t => loadBox(t.closest('.svbox')),
  relx: t => { const rl = t.closest('.rel'), m = META[t.dataset.i]; $$('.chip', rl).forEach(b => b.classList.toggle('on', b === t)); $('.relhd', rl).innerHTML = relHd(m); $('.relsv', rl).innerHTML = svHTML(m, true); watchSV(rl); SFX.tap(); },
  svmask: t => { const b = t.closest('.svbox') || $('#fullwrap'); b.classList.toggle('rev'); SFX.tap(); },
  svx: t => { const sv = t.closest('.sv'), m = META[sv.dataset.m], i = +t.dataset.i, e = m.ex[i]; sv.dataset.e = i; $$('.svtabs button', sv).forEach(b => b.classList.toggle('on', b === t)); const old = sv.querySelector('.svbox,.svlink'); const was = old && old.dataset.load === '1'; old.outerHTML = exBody(e, was || !!S.auto); watchSV(sv); SFX.tap(); },
  svfull: t => { const sv = t.closest('.sv'), m = META[sv.dataset.m], e = m.ex[+sv.dataset.e]; $('#fullf').src = embed(e); $('#fullgo').href = mapsUrl(e); $('#fullt').textContent = m.t; $('#fullwrap').classList.toggle('rev', !S.hideLoc); $('#full').classList.remove('hidden'); },
  fans: t => flashAnswer(t), fnext: () => { F.i++; F.lock = false; $('#fl').innerHTML = flashHTML(); window.scrollTo({ top: 0, behavior: 'smooth' }); },
  fdeck: t => { F = { d: t.dataset.d }; $('#app').innerHTML = V.flash(); SFX.tap(); }, fagain: () => { $('#app').innerHTML = V.flash(); },
  sans: t => spotAnswer(t), snext: () => { SP.i++; SP.lock = false; $('#sp').innerHTML = spotHTML(); window.scrollTo({ top: 0, behavior: 'smooth' }); }, sagain: () => { $('#app').innerHTML = V.spot(); },
  dans: t => duelAnswer(t), dnext: () => { DU.i++; DU.lock = false; $('#du').innerHTML = duelHTML(); }, dagain: () => { $('#app').innerHTML = V.duel(DU.id); },
  sgo: () => speedStart(), sans2: t => speedAns(t),
  tog: t => { const k = t.dataset.k; S[k] = S[k] ? 0 : 1; save(); t.classList.toggle('on', !!S[k]); hdr(); SFX.tap(); },
  reset: () => { if (confirm('確定要清除所有進度嗎？這個動作無法復原。')) { const keep = { snd: S.snd, auto: S.auto }; S = Object.assign({ xp: 0, learned: {}, box: {}, best: {}, ans: 0, cor: 0, cs: {}, streak: { d: '', n: 0 }, daily: { d: '', f: 0, s: 0, q: 0 } }, keep); save(); route(); toast('進度已清除'); } }
};
document.addEventListener('click', e => { const t = e.target.closest('[data-act]'); if (!t) return; const f = ACT[t.dataset.act]; if (f) { e.preventDefault(); f(t, e); } });
$('#sndbtn').addEventListener('click', () => { S.snd = S.snd ? 0 : 1; save(); hdr(); SFX.tap(); });
$('#fullx').addEventListener('click', () => { $('#full').classList.add('hidden'); $('#fullf').src = 'about:blank'; });
window.addEventListener('hashchange', route);
route();
})();
