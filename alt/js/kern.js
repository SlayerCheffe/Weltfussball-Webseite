'use strict';
/* Weltfussball – Nachbau als Webseite. Rechenkern: Zahlen, Texte, Zufall, Felder, Dateien.
   Verhaelt sich wie die Laufzeit von GFA-BASIC 16 (im Original nachgemessen, siehe ARCHIV.md). */
const g = {};                                   // alle Variablen des Spiels
const T = { fehler: {}, rnd: 0 };               // Zustand der Laufzeit
for (const k of WF_VARIABLEN) g[k] = k.endsWith('$') ? '' : 0;

// ---------- Zahlen ----------
const idiv = (a, b) => { if (b === 0) throw new Error('Division durch 0'); return Math.trunc(a / b); };
const HI = x => (x >> 16) & 0xffff, HIBYTE = x => (x >> 8) & 255;
const TRUNC = Math.trunc, INT = Math.floor, ABS = Math.abs;
const CINT = x => { const f = Math.floor(x), d = x - f; return d > .5 || (d === .5 && f % 2) ? f + 1 : f; };
const VAL = s => { const m = /^\s*([+-]?\d*\.?\d*(?:[eE][+-]?\d+)?)/.exec(String(s)); const v = parseFloat(m && m[1]); return isNaN(v) ? 0 : v; };
const MK32 = (l, h) => (l & 0xffff) | (h << 16);

// ---------- Zufall: 48-Bit-Generator des Originals ----------
let SEED = 0n; const M48 = (1n << 48n) - 1n;
function setSeed(hi, mid, lo) { SEED = (BigInt(hi) << 32n) | (BigInt(mid) << 16n) | BigInt(lo); }
const seedtext = () => [SEED >> 32n, (SEED >> 16n) & 0xffffn, SEED & 0xffffn].map(x => x.toString(16)).join(' ');
function RANDOM(x) { SEED = (SEED * 0x5DEECE66Dn + 0xBn) & M48; T.rnd++; return Number((SEED * BigInt(Math.trunc(x))) >> 48n); }

// ---------- Texte ----------
const LEN = s => s.length;
const LEFT$ = (s, n) => n < 0 ? s : s.slice(0, n);
const RIGHT$ = (s, n) => n < 0 ? s : n === 0 ? '' : s.slice(-n);
const MID$ = (s, p, n) => { p = Math.max(1, p); return n === undefined || n < 0 ? s.slice(p - 1) : s.substr(p - 1, n); };
const SPACE$ = n => n < 0 ? '' : ' '.repeat(n);   // Original: negative Anzahl = Absturz (Fehler 014)
const TRIM$ = s => s.replace(/^ +| +$/g, ''), CHR$ = n => String.fromCharCode(n), STR$ = n => String(n);
const MKI$ = n => String.fromCharCode(n & 255, (n >> 8) & 255);
const MKL$ = n => String.fromCharCode(n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255);
const INSTR = (a, b, n) => a.indexOf(b, Math.max(0, (n || 1) - 1)) + 1;
const ASC = s => s.charCodeAt(0) || 0;
function USING(f, v) {
  const m = /[#,.]+/.exec(f); if (!m) return f;
  const dec = m[0].includes('.') ? m[0].length - m[0].lastIndexOf('.') - 1 : 0, neg = v < 0; const z = Math.abs(v).toFixed(dec);
  const ip = dec ? z.slice(0, -dec - 1) : z, np = dec ? z.slice(-dec) : '', maske = dec ? m[0].slice(0, m[0].lastIndexOf('.')) : m[0];
  let r = '', i = ip.length - 1, minus = neg;
  for (let k = maske.length - 1; k >= 0; k--) { if (maske[k] === '#') { if (i >= 0) r = ip[i--] + r; else if (minus) { r = '-' + r; minus = false; } else r = ' ' + r; } else if (maske[k] === '.') r = '.' + r; else if (i < 0 && minus && WF_KORR.has(4)) { r = '-' + r; minus = false; } else r = ((i >= 0 || minus) ? ',' : ' ') + r; }   // Nr. 4: im Original stand vor dem Minus noch ein Komma
  if (WF_KORR.has(4)) { const k = maske.includes(','); while (i >= 0) { if (k && (ip.length - 1 - i) % 3 === 0) r = ',' + r; r = ip[i--] + r; } if (minus) r = '-' + r; }   // Betrag breiter als das Feld: alle Ziffern zeigen, das Original schnitt vorne ab
  if (WF_KORR.has(19)) r = r.replace(/,/g, '.');   // Nr. 19: ueberall Tausenderpunkte
  return f.slice(0, m.index) + r + (dec ? '.' + np : '') + f.slice(m.index + m[0].length);
}

// ---------- Felder ----------
function DIM(d, v) { const mk = i => { const n = d[i], a = new Array(n + 1); for (let k = 0; k <= n; k++) a[k] = i === d.length - 1 ? v : mk(i + 1); return a; }; return mk(0); }
const ERASE = () => {};
function ARRAYFILL(a, v) { for (let i = 1; i < a.length; i++) if (Array.isArray(a[i])) ARRAYFILL(a[i], v); else a[i] = v; }
// Sortierung wie im Original (nicht stabil, deshalb nachgebaut)
function QSORT(a, n, ab, off) {
  const c = typeof a[1] === 'string' ? (x, y) => { x = x.slice(off); y = y.slice(off); return x < y ? -1 : x > y ? 1 : 0; } : (x, y) => x - y;
  const v = ab ? (x, y) => -c(x, y) : c, t = (i, j) => { const h = a[i]; a[i] = a[j]; a[j] = h; };
  const q = (lo, hi) => { for (;;) { const m = (lo + hi) >> 1, p = a[m]; if (lo === m) { if (v(p, a[hi]) > 0) t(lo, hi); return; } let i = lo, j = hi; for (;;) { while (v(p, a[i]) > 0) i++; while (v(p, a[j]) < 0) j--; if (j < i) break; t(i, j); i++; j--; if (j < 1) return; } if (lo < j) q(lo, j); if (hi > i) lo = i; else return; } };
  n = Math.min(n, a.length - 1); if (n > 1) q(1, n);
}
async function P14_0000(feld, ab, x, off, n) { QSORT({ 0x1d30: g.TabSortText$, 0x1b80: g.A1b80, 0x1ea0: g.A1ea0$ }[feld], n, ab, off); }

// ---------- DATA-Zeilen des Programms ----------
const DATEN = [], datAdr = {}; let dp = 0;
for (const [adr, werte] of WF_DATA) { datAdr[adr] = DATEN.length; DATEN.push(...werte); }
const RESTORE = a => { dp = datAdr[a]; }, READ$ = () => DATEN[dp++], READ_ZAHL = () => VAL(DATEN[dp++]);

// ---------- Dateien ----------
// Reihenfolge: gespeicherte Datei (Browser-Speicher bzw. Ordner "spielerdaten" in der .exe), sonst Originaldatei
const Speicher = (() => {
  const P = 'weltfussball/';
  if (window.WF_ORDNER) { const o = window.WF_ORDNER; return { lies: n => o.lies(n), schreib: (n, s) => o.schreib(n, s), loesche: n => o.loesche(n), liste: () => o.liste(), art: 'ordner' }; }
  let ls = null; try { ls = window.localStorage; ls.setItem(P + 'test', '1'); ls.removeItem(P + 'test'); } catch (e) { ls = null; }
  const m = {}; // Notbehelf ohne Browser-Speicher: nur bis zum Schliessen der Seite
  return ls ? { lies: n => ls.getItem(P + n), schreib: (n, s) => { ls.setItem(P + n, s); ls.setItem(P + 'zeit/' + n, String(Date.now())); }, loesche: n => { ls.removeItem(P + n); ls.removeItem(P + 'zeit/' + n); },
    liste: () => { const r = []; for (let i = 0; i < ls.length; i++) { const k = ls.key(i); if (k.startsWith(P) && !k.startsWith(P + 'zeit/')) r.push({ name: k.slice(P.length), zeit: +(ls.getItem(P + 'zeit/' + k.slice(P.length)) || 0) }); } return r; }, art: 'browser' }
    : { lies: n => n in m ? m[n].s : null, schreib: (n, s) => { m[n] = { s, zeit: Date.now() }; }, loesche: n => { delete m[n]; }, liste: () => Object.keys(m).map(n => ({ name: n, zeit: m[n].zeit })), art: 'keiner' };
})();
const dateiname = p => p.replace(/\\/g, '/').split('/').pop().toUpperCase();
function dateiLesen(p) { const n = dateiname(p), s = Speicher.lies(n); return s !== null && s !== undefined ? s : n in WF_DATEIEN ? WF_DATEIEN[n] : null; }
let chan = 0, datei = null;
const namenBerichtigen = s => { for (const [a, b] of WF_NAMEN) s = s.split(a).join(b); return s; };   // Nr. 5: alte Spielstaende enthalten noch die falsch geschriebenen Namen (feste Spalten)
const EXIST = p => dateiname(p).endsWith('.BMP') || dateiLesen(p) !== null, DIR$ = () => '';
function OPEN(m, ch, p) { datei = { m, p, buf: '', i: 0, p0: 0, roh: '' }; if (m === 'I') { let s = dateiLesen(p); if (s === null) throw new Error('Datei fehlt: ' + p); if (WF_KORR.has(5) && dateiname(p).endsWith('.SST')) s = namenBerichtigen(s); datei.roh = s; const z = s.split('\r\n'); if (z[z.length - 1] === '') z.pop(); datei.z = z; } }
function CLOSE() { if (datei && datei.m === 'O') { let s = datei.buf; if (T.beimSchreiben) s = T.beimSchreiben(dateiname(datei.p), s); Speicher.schreib(dateiname(datei.p), s); } datei = null; }
const KANAL = n => { chan = n; };
// liest bis Zeilenende oder Komma; das erste Zeichen wird immer uebernommen (leere Zeile = CHR$(13)), genau wie im Original
function LINE_INPUT() {
  chan = 0; const r = datei.roh; if (datei.p0 >= r.length) throw new Error('Dateiende: ' + datei.p);
  let z = '', dh = ''; const dl = r[datei.p0++];
  if (dl !== '\n') { if (dl !== '"') z = dl;
    for (;;) { const c = datei.p0 < r.length ? r[datei.p0++] : '\n'; if (c === '\n') break; if (c === ',' && (dl !== '"' || dh === dl)) break; z += c; dh = c; if (z.length >= 256) { z = z.slice(0, -1); break; } }
    if (dh === '\r') z = z.slice(0, -1);
    if (dl === '"' && z.endsWith('"')) z = z.slice(0, -1); }
  return z;
}
function FPRINT(n, s) { chan = 0; datei.buf += s + '\r\n'; }
function RECALL(a, n) { chan = 0; let k = 0; while (datei.i < datei.z.length && k < a.length - 1) a[++k] = datei.z[datei.i++]; return k; }
function STORE(a, n) { chan = 0; for (let i = 1; i <= n; i++) datei.buf += a[i] + '\r\n'; }
