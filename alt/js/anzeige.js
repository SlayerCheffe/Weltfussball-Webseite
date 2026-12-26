'use strict';
/* Weltfussball – Bildschirm, Maus, Meldungen, Menue, Ton. Zeichnet wie das Original (Windows-GDI, Schrift Courier New). */
const BR = 1423, HO = 842;                       // Zeichenflaeche des Originalfensters bei 1440 x 900
const FARBEN = ['#000000', '#800000', '#008000', '#808000', '#000080', '#800080', '#008080', '#c0c0c0', '#808080', '#ff0000', '#00ff00', '#ffff00', '#0000ff', '#ff00ff', '#00ffff', '#ffffff'];
const RGBTAB = FARBEN.map(f => [1, 3, 5].map(i => parseInt(f.substr(i, 2), 16)));
// Hoehe -> [Schriftgrad, Grundlinie, Zeilenhoehe, Zeichenbreite] wie bei "Courier New" unter Windows
const MASSE = { 700: { 16: [13, 12, 16, 8], 20: [17, 15, 20, 10], 22: [19, 16, 22, 11], 26: [22, 18, 25, 13], 28: [24, 20, 27, 14], 32: [28, 23, 31, 17], 36: [32, 26, 36, 19], 42: [37, 30, 41, 22], 48: [41, 35, 47, 25], 56: [49, 41, 56, 29], 64: [57, 47, 64, 34], 70: [62, 51, 70, 37], 72: [63, 53, 72, 38], 80: [70, 59, 80, 42] }, 400: { 16: [13, 12, 16, 8], 20: [17, 15, 20, 10] } };
const MUSTER = ['0000000000000000', '0044001100440011', '0055005500550055', '8855225588552255', 'aa55aa55aa55aa55', 'aaddaa77aaddaa77', 'aaffaaffaaffaaff', 'eeffbbffeeffbbff', 'ffffffffffffffff'];
const SCHRIFTEN = '"Courier New","WF Mono","Liberation Mono",Cousine,Courier,monospace';
const $ = id => document.getElementById(id);
const OL = { an: false, laeuft: false, replay: false, rolle: '', mein: 0, nur: 0 };   // gemeinsames Spiel an zwei Geraeten (online.js)
const merk = (...a) => { if (T.op) T.op(a); };                                      // Zeichenbefehle fuer das andere Geraet
const PARAM = new URLSearchParams(location.search);
if (PARAM.has('wine')) for (const w of [700, 400]) for (const h of Object.keys(MASSE[w])) { const p = Math.round(h * 2048 / 2320), o = Math.round(1705 * p / 2048), u = Math.round(615 * p / 2048); MASSE[w][h] = [p, o, o + u, Math.round(1229 * p / 2048)]; } // nur fuer den Bildvergleich mit der Ersatzschrift

const Anz = (() => {
  const c = $('flaeche'); const S = +(PARAM.get('s') || 0) || (Math.min(innerWidth / BR, innerHeight / (HO + 40)) * (window.devicePixelRatio || 1) > 1.05 ? 2 : 1);
  c.width = BR * S; c.height = HO * S; const x = c.getContext('2d', { alpha: false }); x.scale(S, S);
  const z = { c, x, S, farbe: 0, hinten: 15, muster: 0, schrift: MASSE[700][28], font: '', cx: 0, cy: 0, brush: null };
  x.fillStyle = '#fff'; x.fillRect(0, 0, BR, HO); x.textBaseline = 'alphabetic'; x.imageSmoothingQuality = 'high';
  return z;
})();
function pinsel() {
  const m = Anz.muster, v = FARBEN[Anz.farbe], h = FARBEN[Anz.hinten]; if (m === 0) return v; if (m >= 8 || !MUSTER[m]) return h;
  const c = document.createElement('canvas'), S = Anz.S; c.width = c.height = 8 * S; const x = c.getContext('2d'); x.fillStyle = v; x.fillRect(0, 0, 8 * S, 8 * S); x.fillStyle = h;
  for (let y = 0; y < 8; y++) { const b = parseInt(MUSTER[m].substr(y * 2, 2), 16); for (let i = 0; i < 8; i++) if (b & (128 >> i)) x.fillRect(i * S, y * S, S, S); }
  const p = Anz.x.createPattern(c, 'repeat'); p.setTransform(new DOMMatrix().scale(1 / S)); return p;
}
// RGB sucht die naechste der 16 Grundfarben (wie GetNearestPaletteIndex im Original)
function RGB(r, gr, b) { let best = 0, d = 1e9; RGBTAB.forEach((f, i) => { const e = Math.abs(f[0] - r) + Math.abs(f[1] - gr) + Math.abs(f[2] - b); const q = (f[0] - r) ** 2 + (f[1] - gr) ** 2 + (f[2] - b) ** 2; if (q < d) { d = q; best = i; } }); return best; }
const COLOR = n => { merk('c', n); Anz.farbe = n & 15; }, BACKCOLOR = n => { merk('h', n); Anz.hinten = n & 15; };
const DEFFILL = n => { merk('m', n); Anz.muster = n; Anz.brush = { farbe: null }; };
function rahmen(x1, y1, x2, y2) { merk('r', x1, y1, x2, y2); zRahmen(x1, y1, x2, y2); }
function zRahmen(x1, y1, x2, y2) { const x = Anz.x; x.strokeStyle = FARBEN[Anz.farbe]; x.lineWidth = 3; x.lineJoin = 'round'; x.strokeRect(x1 + .5, y1 + .5, x2 - x1, y2 - y1); }
function PBOX(x1, y1, x2, y2) { if (x2 - x1 > 600 && y2 - y1 > 300) window.WF_STARTBILD = false; merk('b', x1, y1, x2, y2); const x = Anz.x; x.fillStyle = pinsel(); x.fillRect(x1, y1, x2 - x1 + 1, y2 - y1 + 1); zRahmen(x1, y1, x2, y2); }
const BOX = rahmen;
let lvx = 0, lvy = 0;
const LINIE_VON = (y, x) => { lvx = x; lvy = y; };
function LINIE_BIS(y, x) { merk('l', lvy, lvx, y, x); const c = Anz.x; c.strokeStyle = FARBEN[Anz.farbe]; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(lvx + .5, lvy + .5); c.lineTo(x + .5, y + .5); c.stroke(); lvx = x; lvy = y; }
const CLEARW = () => { window.WF_STARTBILD = false; merk('w'); Anz.x.fillStyle = '#ffffff'; Anz.x.fillRect(0, 0, BR, HO); Anz.cx = Anz.cy = 0; };
// Schrift: SCHRIFT() setzt vorher die Werte des LOGFONT-Blocks
const CreateFontIndirect = () => ({ h: g.v022c || 28, w: g.v0234 || 700 });
function SELECT_FONT(f) { if (!f || !f.h) return; merk('f', f.h, f.w); const t = MASSE[f.w >= 600 ? 700 : 400]; Anz.schrift = t[f.h] || MASSE[700][f.h] || MASSE[700][32]; Anz.font = `${f.w >= 600 ? 'bold' : 'normal'} ${Anz.schrift[0]}px ${SCHRIFTEN}`; }
function schreibe(px, py, s) {
  const [, gl, zh, zb] = Anz.schrift, x = Anz.x; if (!s.length) return; merk('t', px, py, s); x.fillStyle = FARBEN[Anz.hinten]; x.fillRect(px, py, zb * s.length, zh); x.fillStyle = FARBEN[Anz.farbe]; x.font = Anz.font;
  for (let i = 0; i < s.length; i++) if (s[i] > ' ') x.fillText(s[i], px + i * zb, py + gl);
  if (T.texte) T.texte.push([px, py, s]);
}
const TEXT = (x, y, s) => schreibe(Math.trunc(x), Math.trunc(y), s);
function PRINT(s, nl) {
  if (chan) { datei.buf += s + (nl ? '\r\n' : ''); if (nl) chan = 0; return; }
  if (s.length) { schreibe(Anz.cx, Anz.cy, s); Anz.cx += s.length * Anz.schrift[3]; }
  if (nl) { Anz.cx = 0; Anz.cy += Anz.schrift[2]; }
}
const PRINT_AT = (sp, ze) => { Anz.cx = sp * Anz.schrift[3]; Anz.cy = ze * Anz.schrift[2]; };
const PRINT_TAB = n => PRINT(' '.repeat(Math.max(0, n)), 0);
const PRINT_USING = (f, ...v) => PRINT(USING(f, ...v), 0);

// ---------- Bilder ----------
const bildCache = {};
const FEST = { TITEL: [1440, 900], SIEG1: [1424, 827], SIEG2: [1424, 827], GEHTLOS: [1440, 900], KREDIT: [334, 251], RAHMTRA1: [630, 451], RAHMTRAI: [630, 451], RAHMEN: [900, 644], STADION: [79, 24], STEUER: [79, 24], FINANZ: [91, 24], LSPIEL: [101, 24], LSPIELTA: [158, 26], TEAMINFO: [108, 24] };
const bildUrl = x => window.WF_URL && window.WF_URL[x] || x;   // Webseite mit verschluesseltem Paket: Adressen aus dem Speicher
function ladeBild(quellen) { return new Promise(ok => { const q = quellen.slice(), i = new Image(); i.onload = () => ok(i); i.onerror = () => { if (q.length) i.src = bildUrl(q.shift()); else ok(null); }; i.src = bildUrl(q.shift()); }); }
// Bild/… und Bild2/…: eigene Bilder als .jpg haben Vorrang vor den mitgelieferten .png
let bildNr = 0;
async function LOADBMP(p) { const r = await bildHolen(p); r.pfad = p; return r; }
async function bildHolen(p) {
  const t = p.replace(/\\/g, '/').split('/').filter(Boolean), n = t[t.length - 1].replace(/\.bmp$/i, ''); const ordner = t.length > 1 ? t[t.length - 2] : null;
  const key = (ordner || '') + '/' + n.toLowerCase(); if (bildCache[key]) return bildCache[key];
  const o = ordner && /^bild2?$/i.test(ordner) ? (ordner.toLowerCase() === 'bild' ? 'Bild' : 'Bild2') : null;
  const img = await ladeBild(o ? ['.jpg', '.png', '.jpeg', '.bmp'].map(e => `${o}/${n.toLowerCase()}${e}`) : [`grafik/${n.toLowerCase()}.png`]);
  const [b, h] = o ? (o === 'Bild' ? [332, 297] : [362, 270]) : FEST[n.toUpperCase()] || (img ? [img.naturalWidth, img.naturalHeight] : [0, 0]);
  const r = { img, b, h, foto: !!o }; if (!o) bildCache[key] = r; return r;
}
function PUT(x, y, h) {
  if (!h) return; if (h.b > 600) window.WF_STARTBILD = h.cv ? !!h.sb : /gehtlos|titel/i.test(h.pfad || (h.img && h.img.src) || ''); merk('p', x, y, h.nr || 0, h.pfad || ''); if (T.fotos && h.foto) T.fotos.push([x, y, h.b, h.h]); const c = Anz.x; if (h.cv) { c.drawImage(h.cv, x, y, h.b, h.h); return; } if (!h.img) return;
  const iw = h.img.naturalWidth, ih = h.img.naturalHeight, k = Math.max(h.b / iw, h.h / ih), sw = h.b / k, sh = h.h / k; // fuellend zuschneiden, falls das Bild andere Masse hat
  c.imageSmoothingEnabled = Anz.S !== 1 || k !== 1; c.drawImage(h.img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, x, y, h.b, h.h); c.imageSmoothingEnabled = true;
}
function GET(x1, y1, x2, y2) { const nr = ++bildNr; merk('g', x1, y1, x2, y2, nr); const r = holeAusschnitt(x1, y1, x2, y2); r.nr = nr; r.sb = window.WF_STARTBILD; return r; }
function holeAusschnitt(x1, y1, x2, y2) { const b = Math.min(BR, x2 + 1) - x1, h = Math.min(HO, y2 + 1) - y1, S = Anz.S, cv = document.createElement('canvas'); cv.width = b * S; cv.height = h * S; cv.getContext('2d', { alpha: false }).drawImage(Anz.c, x1 * S, y1 * S, b * S, h * S, 0, 0, b * S, h * S); return { cv, b, h }; }
function FREEBMP(h) { if (h && h.cv) { merk('x', h.nr); h.cv.width = h.cv.height = 1; h.cv = null; } }
const CLOSEW = () => {};

// ---------- Zeit, Maus ----------
// "Schneller" und "Zum Ende" gelten je Spieltag; "Zum Ende" hoert auf, sobald das Spiel auf eine Eingabe wartet
const EILE = { faktor: 1, sprung: false };
const warte = ms => T.schnell || EILE.sprung ? Promise.resolve() : new Promise(r => setTimeout(r, ms / EILE.faktor));
const PAUSE = n => T.pause ? T.pause(n) : warte(n * 55);                 // PAUSE n = n x 55 ms
const maus = { x: 0, y: 0, k: 0, warter: null };
function mausDruck(x, y, k) { maus.x = Math.round(x); maus.y = Math.round(y); maus.k = k; if (maus.warter) { const w = maus.warter; maus.warter = null; w(); } }
const MOUSEX = () => maus.x, MOUSEY = () => maus.y, MOUSEK = () => maus.k;
const aufKlick = () => maus.k > 0 ? Promise.resolve() : new Promise(r => { maus.warter = r; });
const PEEKEVENT = aufKlick, GETEVENT = aufKlick;
// Mausabfrage des Originals: 5 Takte warten, auf eine Taste warten, 6 Takte warten
async function mausWarten() {
  EILE.sprung = false; if (T.mausWarten) return T.mausWarten(); if (menueWunsch !== null && raus()) return; await PAUSE(5); document.body.classList.add('wartet'); await aufKlick(); document.body.classList.remove('wartet');
  if (menueWunsch !== null && raus()) return; g.v1398 = maus.x; g.v139c = maus.y; g.v1354 = maus.k; await PAUSE(6);
}
// Nr. 7: Wurde bei offenem Bild etwas im Menue gewaehlt, verlaesst das Spiel das Bild wie mit der rechten Maustaste
function raus() { if (++rausZahl > 40) { menueWunsch = null; return false; } g.v1398 = 0; g.v139c = 0; g.v1354 = 2; return true; }
const SETMOUSE = () => {};                        // Eine Webseite darf den Mauszeiger nicht verschieben
const DEFMOUSE = n => { $('flaeche').style.cursor = n === 2 ? 'wait' : 'default'; };
let knopfSetzen = () => {};
(() => {
  const c = $('flaeche'); let lang = null, tast = false;
  const pos = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * BR / r.width, (e.clientY - r.top) * HO / r.height]; };
  c.addEventListener('contextmenu', e => e.preventDefault());
  let sx = 0, sy = 0; const ab = () => { if (lang) { clearTimeout(lang); lang = null; } };   // Wischen oder zweiter Finger (Zoom) zaehlt nicht als Klick
  c.addEventListener('pointerdown', e => { if (!e.isPrimary) { ab(); return; } e.preventDefault(); Ton.wecken(); menueZu(); const [x, y] = pos(e);
    if (e.pointerType === 'mouse') { mausDruck(x, y, e.button === 2 ? 2 : e.button === 0 ? 1 : 2); return; }
    document.body.classList.add('beruehrung'); tast = false; sx = e.clientX; sy = e.clientY; ab(); lang = setTimeout(() => { tast = true; lang = null; mausDruck(x, y, 2); }, 550); });
  c.addEventListener('pointermove', e => { if (lang && e.isPrimary && Math.hypot(e.clientX - sx, e.clientY - sy) > 12) ab(); });
  const los = e => { if (e.pointerType !== 'mouse' && lang && e.isPrimary) { ab(); if (!tast && e.type === 'pointerup') { const [x, y] = pos(e); mausDruck(x, y, 1); } } setTimeout(() => { maus.k = 0; }, 30); };
  addEventListener('pointerup', los); addEventListener('pointercancel', los); addEventListener('blur', () => { maus.k = 0; });
  // "Zurueck" gilt in jedem Fenster ohne Entscheidung; bei Ja/Nein-Fragen passiert nichts
  const zurueck = () => {
    Ton.wecken(); menueZu(); const d = $('dialog');
    if (d.style.display === 'flex') { const k = [...d.querySelectorAll('button')], z = k.find(x => /^(Schließen|Zurück|Abbrechen)$/.test(x.textContent.trim())) || (k.length === 1 ? k[0] : null) || d.querySelector('.infobox'); if (z) z.click(); return; }
    if (document.body.classList.contains('wartet')) { mausDruck(maus.x || 700, maus.y || 450, 2); setTimeout(() => { maus.k = 0; }, 30); return; }
    if (menueWarter && document.body.classList.contains('bild')) menueWahl(-1);
  };
  $('zurueck').addEventListener('click', zurueck);
  // Verschiebbarer Knopf: ziehen verschiebt ihn (die Stelle wird gemerkt), antippen ist "Weiter / Zurueck"
  const wk = $('weiterknopf'); let ort = { x: 1, y: 1 }, zug = null;
  try { ort = JSON.parse(localStorage.getItem('wf-knopf2')) || ort; } catch (e) { /* ohne Speicher */ }
  const rand = () => ({ b: Math.max(1, innerWidth - wk.offsetWidth - 16), h: Math.max(1, innerHeight - wk.offsetHeight - 16) });
  // Der Knopf bleibt, wo er ist (Anfang: unten rechts); nur Ziehen verschiebt ihn
  const setzen = () => { wk.style.left = `calc(8px + ${ort.x} * (100% - 16px))`; wk.style.top = `calc(8px + ${ort.y} * (100% - 16px))`; wk.style.transform = `translate(${-ort.x * 100}%, ${-ort.y * 100}%)`; };   // ohne Messen, deshalb nie einen Moment an falscher Stelle
  setzen();
  knopfSetzen = setzen;
  wk.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); const k = wk.getBoundingClientRect(); zug = { x: e.clientX, y: e.clientY, dx: e.clientX - k.left, dy: e.clientY - k.top, weg: false }; try { wk.setPointerCapture(e.pointerId); } catch (x) { /* egal */ } });
  wk.addEventListener('pointermove', e => { if (!zug) return; if (!zug.weg && Math.hypot(e.clientX - zug.x, e.clientY - zug.y) < 10) return; zug.weg = true; const r = rand(); const q = w => Math.min(1, Math.max(0, w)); ort = { x: q((e.clientX - zug.dx - 8) / r.b), y: q((e.clientY - zug.dy - 8) / r.h) }; setzen(); });
  wk.addEventListener('pointerup', e => { if (!zug) return; const weg = zug.weg; zug = null; if (weg) { try { localStorage.setItem('wf-knopf2', JSON.stringify(ort)); } catch (x) { /* ohne Speicher */ } } else zurueck(); });
  wk.addEventListener('pointercancel', () => { zug = null; });
  new MutationObserver(setzen).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  // Bei Vollbild oder Zoom kann ein Fenster ausserhalb liegen: in den sichtbaren Bereich holen
  new MutationObserver(() => { const f = $('dialog').firstElementChild; if (f) requestAnimationFrame(() => f.scrollIntoView({ block: 'center', inline: 'center' })); }).observe($('dialog'), { childList: true });
})();

// ---------- Ton (PC-Lautsprecher): Rechteckton, Dauer (d+1) x 55 ms ----------
const Ton = (() => {
  let a = null;
  const wecken = () => {
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';   // iPhone: auch bei Stummschalter hoerbar
      if (a && a.state === 'closed') a = null;
      a = a || new (window.AudioContext || window.webkitAudioContext)(); if (a.state !== 'running') a.resume();
    } catch (e) { a = null; }
  };
  // iPhone erlaubt Ton erst bei "touchend"/"click"; nach dem Wechsel in eine andere App neu aufbauen
  for (const art of ['touchend', 'pointerup', 'click', 'keydown']) document.addEventListener(art, wecken, true);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && a && a.state !== 'running') { try { a.close(); } catch (e) { /* egal */ } a = null; } });
  return { wecken, spiele(f, ms) { if (!a || a.state !== 'running') { if (a) wecken(); return; } const o = a.createOscillator(), v = a.createGain(); o.type = 'square'; o.frequency.value = f; v.gain.value = .05; o.connect(v).connect(a.destination); o.start(); o.stop(a.currentTime + ms / 1000); } };
})();
async function SOUND(f, d) { merk('s', f, d); if (T.schnell || EILE.sprung) return; const ms = (d + 1) * 55; Ton.spiele(f, ms / EILE.faktor); await warte(ms); }

// ---------- Meldungen (ALERT) ----------
const SYMBOLE = { 1: '<svg viewBox="0 0 32 32"><path d="M16 2 31 29H1Z" fill="#ffcc00" stroke="#000" stroke-width="1.6" stroke-linejoin="round"/><path d="M14.4 11h3.2l-.7 9h-1.8z"/><circle cx="16" cy="24.2" r="1.9"/></svg>', 2: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#1c62c8" stroke="#0b2f66" stroke-width="1.5"/><text x="16" y="24" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="22" fill="#fff">?</text></svg>', 3: '<svg viewBox="0 0 32 32"><path d="M10 1h12l9 9v12l-9 9H10l-9-9V10z" fill="#d00000" stroke="#600" stroke-width="1.2"/><path d="M9 9l14 14M23 9 9 23" stroke="#fff" stroke-width="4"/></svg>' };
function fenster(inhalt) { return new Promise(ok => { const d = $('dialog'); d.innerHTML = ''; const zu = w => { document.removeEventListener('keydown', taste, true); d.style.display = 'none'; d.innerHTML = ''; ok(w); }; let taste = () => {}; const b = inhalt(d, zu, t => { taste = t; }); d.appendChild(b); d.style.display = 'flex'; document.addEventListener('keydown', taste, true); const f = d.querySelector('[data-fokus]'); if (f) f.focus(); }); }
async function ALERT(typ, msg, def, knoepfe) {
  EILE.sprung = false;
  if (T.alert) return T.alert(typ, msg, def, knoepfe);
  const kn = knoepfe.split('|');
  return fenster((d, zu, taste) => {
    const b = document.createElement('div'); b.className = 'meldung'; b.innerHTML = `<div class="symbol">${SYMBOLE[typ] || ''}</div><div class="zeilen"></div><div class="knoepfe"></div>`;
    b.querySelector('.zeilen').textContent = msg.split('|').join('\n'); const kb = b.querySelector('.knoepfe');
    kn.forEach((t, i) => { const k = document.createElement('button'); k.textContent = t; if (i + 1 === def) { k.className = 'vor'; k.dataset.fokus = '1'; } k.onclick = () => { Ton.wecken(); zu(i + 1); }; kb.appendChild(k); });
    taste(e => { if (e.key === 'Enter') { e.preventDefault(); const a = document.activeElement, i = [...kb.children].indexOf(a); zu(i >= 0 ? i + 1 : def || 1); } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const i = [...kb.children].indexOf(document.activeElement); kb.children[(i + (e.key === 'ArrowRight' ? 1 : kn.length - 1)) % kn.length].focus(); } });
    return b;
  });
}
// Infofenster des Originals (P10_7142): vier Zeilen, zu mit einem Mausklick
async function infoFenster(zeilen) {
  if (T.info) return T.info(zeilen);
  await fenster((d, zu, taste) => { const b = document.createElement('div'); b.className = 'infobox'; b.innerHTML = '<div class="kopf"><img src="' + bildUrl('grafik/icon.png') + '" alt="">Info Box&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Bitte Maus drücken</div>'; for (const z of zeilen) { const p = document.createElement('p'); p.textContent = z; b.appendChild(p); } b.onclick = () => zu(0); taste(e => { if (e.key === 'Enter' || e.key === 'Escape') zu(0); }); return b; });
}

// ---------- Texteingabe (FORM INPUT) an der Druckstelle ----------
function FORM_INPUT(n, v) {
  if (T.eingabe) return T.eingabe(n, v);
  const [grad, , zh, zb] = Anz.schrift, x = Anz.cx, y = Anz.cy;
  return new Promise(ok => {
    const i = document.createElement('input'); i.className = 'eingabe'; i.type = 'text'; i.maxLength = n; i.value = v.replace(/\s+$/, ''); i.autocomplete = 'off'; i.spellcheck = false;
    Object.assign(i.style, { left: x + 'px', top: y + 'px', width: zb * n + 8 + 'px', height: zh + 'px', font: Anz.font, lineHeight: zh + 'px', letterSpacing: (zb - grad * 1229 / 2048) + 'px', color: FARBEN[Anz.farbe] });
    const ok2 = document.createElement('button'); ok2.className = 'eingabeok'; ok2.textContent = 'OK'; Object.assign(ok2.style, { left: x + zb * n + 20 + 'px', top: y + 'px', height: zh + 'px' });
    const fertig = () => { let w = i.value.slice(0, n); if (w && /\s$/.test(v)) w = w.padEnd(Math.min(n, v.length)); i.remove(); ok2.remove(); PRINT(w.padEnd(n).slice(0, n), 1); ok(w); };
    i.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); fertig(); } }); ok2.onclick = fertig;
    $('buehne').append(i, ok2); i.focus(); i.setSelectionRange(i.value.length, i.value.length);
  });
}

// ---------- Dateiauswahl ----------
const datum = z => z ? new Date(z).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'mitgeliefert';
function dateiListe(endung) { const L = new Map(); for (const n of Object.keys(WF_DATEIEN)) if (n.endsWith(endung)) L.set(n, 0); for (const e of Speicher.liste()) if (e.name.endsWith(endung)) L.set(e.name, e.zeit); return [...L].map(([name, zeit]) => ({ name, zeit })).sort((a, b) => b.zeit - a.zeit || a.name.localeCompare(b.name)); }
async function FILESELECT(maske, verz, name) {
  if (T.dateiwahl) return T.dateiwahl(maske, name);
  const end = '.' + maske.split('.').pop().toUpperCase(), speichern = T.speichernUnter;
  return fenster((d, zu, taste) => {
    const b = document.createElement('div'); b.className = 'meldung dateien'; b.innerHTML = `<div class="kopf">${speichern ? 'Spielstand speichern unter' : end === '.SST' ? 'Spielstand laden' : 'Datei öffnen'}</div><div class="liste"></div><label>Dateiname <input type="text" maxlength="24" autocomplete="off" spellcheck="false"></label><div class="hinweis"></div><div class="knoepfe"><button data-w="ok" class="vor">${speichern ? 'Speichern' : 'Öffnen'}</button><button data-w="ab">Abbrechen</button></div>`;
    const feld = b.querySelector('input'), li = b.querySelector('.liste'), hin = b.querySelector('.hinweis'); feld.value = speichern ? (name || 'SPIEL1').replace(/\.SST$/i, '') : '';
    const fertig = () => { let n = feld.value.trim().toUpperCase().replace(/[\\/:*?"<>|,]/g, ''); if (!n) { hin.textContent = 'Bitte einen Namen wählen oder eintippen.'; return; } if (!n.endsWith(end)) n += end; if (n.length < end.length + 2) { hin.textContent = 'Der Name braucht mindestens 2 Zeichen.'; return; } if (!speichern && dateiLesen(n) === null) { hin.textContent = `${n} gibt es nicht.`; return; } zu(n); };
    if (!speichern && !dateiListe(end).length) hin.textContent = 'Es gibt noch keinen Spielstand.';
    for (const e of dateiListe(end)) { const z = document.createElement('div'); z.className = 'eintrag'; z.innerHTML = '<span></span><small></small>'; z.children[0].textContent = e.name; z.children[1].textContent = typeof standInfo === 'function' ? standInfo(e) : datum(e.zeit); z.onclick = () => { li.querySelectorAll('.an').forEach(q => q.classList.remove('an')); z.classList.add('an'); feld.value = speichern ? e.name.replace(/\.SST$/i, '') : e.name; hin.textContent = speichern ? `${e.name} wird überschrieben.` : ''; }; z.ondblclick = fertig; li.appendChild(z); }
    b.querySelector('[data-w=ok]').onclick = fertig; b.querySelector('[data-w=ab]').onclick = () => zu('');
    if (matchMedia('(pointer:fine)').matches) feld.dataset.fokus = '1';
    taste(e => { if (e.key === 'Enter') { e.preventDefault(); fertig(); } else if (e.key === 'Escape') zu(''); }); return b;
  });
}

// ---------- Menueleiste ----------
let menueWarter = null, menueOffen = null, ersterAufruf = true, menueWunsch = null, menueFrei = false, rausZahl = 0;
// Nr. 7: Bilder, die man jederzeit ueber das Menue verlassen darf. Nicht dabei: Spieltag (57), Laden, Speichern, Dateien aendern, Beenden
const VERLASSBAR = new Set([1, 2, 10, 11, 15, 16, 17, 18, 19, 20, 23, 24, 25, 26, 27, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 42, 43, 44, 45, 48, 49, 50, 51, 52, 53, 54]);
const menueZeigen = () => $('menue').classList.toggle('zu', !menueWarter && !menueFrei);   // grau, solange das Menue nichts tun kann
function menueZu() { if (menueOffen) { menueOffen.classList.remove('offen'); menueOffen = null; } }
function menueBauen() {
  const m = $('menue'); m.innerHTML = ''; let kopf = null, liste = null;
  const neu = t => { kopf = document.createElement('div'); kopf.className = 'mpunkt'; const s = document.createElement('span'); s.textContent = t; liste = document.createElement('div'); liste.className = 'mliste'; kopf.append(s, liste); m.appendChild(kopf); const k = kopf; s.addEventListener('pointerdown', e => { e.preventDefault(); Ton.wecken(); const war = menueOffen === k; menueZu(); if (!war) { k.classList.add('offen'); menueOffen = k; } }); k.addEventListener('pointerenter', e => { if (menueOffen && menueOffen !== k && e.pointerType === 'mouse') { menueZu(); k.classList.add('offen'); menueOffen = k; } }); };
  const punkt = (t, f) => { const p = document.createElement('div'); p.className = 'meintrag'; p.textContent = t.trim(); p.addEventListener('click', () => { menueZu(); f(); }); liste.appendChild(p); };
  let anfang = true; const a = g.A1c00$;
  for (let i = 1; i < a.length; i++) { if (a[i] === '') { anfang = true; continue; } if (anfang) { neu(a[i]); anfang = false; } else { const nr = i - 1; punkt(a[i], () => menueWahl(nr)); } }
  neu('E X T R A S'); for (const [t, f] of EXTRAS) punkt(t, f);
}
function menueWahl(nr) {
  if (OL.replay) return;
  if ($('dialog').style.display === 'flex') return;
  if (menueWarter) { const w = menueWarter; menueWarter = null; w(nr); return; }
  if (menueFrei && WF_KORR.has(7)) { menueWunsch = nr; rausZahl = 0; if (maus.warter) { const w = maus.warter; maus.warter = null; w(); } }
}
async function hauptschleife() {
  if (ersterAufruf) { ersterAufruf = false; menueBauen(); menueZeigen(); g.MenueEreignis = 21; await MENUE_AUSWAHL(); return; }    // erstes Neuzeichnen: Startbild oder Tabelle
  let nr = menueWunsch; menueWunsch = null; menueFrei = false;
  if (nr === null) { const p = new Promise(r => { menueWarter = r; }); menueZeigen(); document.body.classList.add('bereit'); nr = await p; document.body.classList.remove('bereit'); }
  if (nr === -1) { document.body.classList.remove('bild'); g.MenueEreignis = 21; await MENUE_AUSWAHL(); return; }   // Zurueck: Grundbild neu zeichnen
  document.body.classList.add('bild');
  menueFrei = WF_KORR.has(7) && VERLASSBAR.has(nr); menueZeigen(); g.MenueEreignis = 20; g.MenuePunkt = nr; await MENUE_AUSWAHL(); menueFrei = false;
}
document.addEventListener('pointerdown', e => { if (menueOffen && !e.target.closest('#menue')) menueZu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') menueZu(); });
function QUIT() { if (window.WF_ORDNER && window.WF_ORDNER.beenden) window.WF_ORDNER.beenden(); $('ende').style.display = 'flex'; return new Promise(() => {}); }

// ---------- Groesse ----------
// PC und hochkant: Buehne ganz sichtbar. Tablet und Handy quer: volle Breite, wenn noetig scrollen. Dazu der gewaehlte Zoom.
const ANSICHT = { schrift: 1, zoom: 1, einhand: 0 };
try { Object.assign(ANSICHT, JSON.parse(localStorage.getItem('wf-ansicht') || '{}')); } catch (e) { /* ohne Speicher */ }
ANSICHT.einhand = 0;   // Ein-Hand ist beim Start immer aus
function ansichtSetzen() { document.documentElement.style.setProperty('--fs', ANSICHT.schrift); try { localStorage.setItem('wf-ansicht', JSON.stringify(ANSICHT)); } catch (e) { /* ohne Speicher */ } einpassen(); }
function einpassen() {
  const b = $('buehne'), r = $('rolle'), finger = document.body.classList.contains('beruehrung');
  document.documentElement.style.setProperty('--fs', ANSICHT.schrift); r.style.paddingBottom = '0px';
  const s = getComputedStyle(r), B = r.offsetWidth, quer = B > r.offsetHeight; if (finger && !quer) r.style.paddingBottom = '66px';
  const W = B - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), H = r.offsetHeight - parseFloat(s.paddingTop) - (finger && !quer ? 66 : 0);
  const k = (finger && quer ? W / b.offsetWidth : Math.min(W / b.offsetWidth, H / b.offsetHeight)) * ANSICHT.zoom * (typeof ZOOM === 'object' ? ZOOM.bild : 1);
  b.style.transform = `scale(${k})`; const m = $('rahmen'); m.style.width = Math.floor(b.offsetWidth * k) + 'px'; m.style.height = Math.floor(b.offsetHeight * k) + 'px';
}
