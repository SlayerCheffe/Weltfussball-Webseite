'use strict';
/* Weltfussball (alte Regeln) – gemeinsames Spiel an zwei Geraeten: beide machen alles gleichzeitig.
   Aufbau:
   - Der Gastgeber (Rolle host) fuehrt das Spiel. Zwischen den Spieltagen hat jedes Geraet eine volle Kopie, auf der sein Manager arbeitet.
   - Nach jeder Aenderung geht das "Paket" des Managers (seine Felder, sein Verein) an das andere Geraet. Was beide betrifft (Transferliste,
     Vereine in Realistisch), laeuft ueber olNimm (wer zuerst kauft, bekommt den Spieler) und olMelde.
   - Haben beide "Fertig" getippt, rechnet der Gastgeber den Spieltag. Alle Zeichenbefehle gehen an das andere Geraet und werden dort im selben
     Takt nachgezeichnet. Fragen (ALERT), Eingaben und Klicks holt sich der Gastgeber beim richtigen Manager.
   - Danach bekommt der Gast den neuen Stand. Fernseher-Modus: Der Gastgeber hat keinen eigenen Manager, zwei Handys spielen. */

Object.assign(OL, { tv: false, code: '', gaeste: {}, fertig: [false, false, false], pk: [null, '', ''], frageNr: 0, fragen: {}, ops: [], opsZeit: 0, weg: null, bereit: false, fenster: null, verdeckt: false, gespeichert: 0, tausch: null });
const OL_WEBSEITE = 'https://slayercheffe.github.io/Weltfussball-Webseite/alt/';
const olAdresse = () => (/^https:/.test(location.protocol) || PARAM.has('test') ? location.href.split(/[?#]/)[0].replace(/[^/]*$/, '') : OL_WEBSEITE) + 'index.html' + (PARAM.has('test') ? '?test=1' : '') + '#raum=' + OL.code;
const olName = m => (g.ManagerName$[m] || '').trim() || 'Manager ' + m;
const olSchlaf = ms => new Promise(r => setTimeout(r, ms));
const olFrei = () => !!menueWarter && $('dialog').style.display !== 'flex' && !document.querySelector('.vollfenster:not(.online):not(.gross)');
const olWarte = async f => { while (!f()) await olSchlaf(60); };

// ---------- eigene Fenster (liegen ueber allem) ----------
function olFenster(titel, bauen, art) {
  const w = HE('div', 'vollfenster online' + (art ? ' ' + art : '')), b = HE('div', 'meldung markt'); w.append(b); document.body.append(w);
  const zu = () => w.remove(); w.fuellen = () => { b.textContent = ''; b.append(HE('div', 'kopf', titel)); bauen(b, zu); }; w.fuellen(); w.zu = zu; return w;
}
const olFrage = (titel, zeilen, knoepfe) => new Promise(ok => {
  const w = olFenster(titel, b => { const l = HE('div', 'oltext'); for (const z of zeilen) l.append(typeof z === 'string' ? HE('p', '', z) : z); const kn = HE('div', 'knoepfe'); knoepfe.forEach((t, i) => kn.append(HK(t, i === 0 ? 'vor' : '', () => { w.zu(); ok(i + 1); }))); b.append(l, kn); }, 'frage'); OL.frageFenster = w; w.abbruch = () => { w.zu(); ok(0); };
});
async function olCodeEingabe() {
  const i = HE('input'); i.type = 'text'; i.maxLength = 6; i.autocomplete = 'off'; i.setAttribute('autocapitalize', 'characters'); i.className = 'olcode';
  setTimeout(() => i.focus(), 100); const w = await olFrage('Mitspielen', ['Raumcode vom anderen Gerät eingeben:', i], ['Mitspielen', 'Zurück']);
  return w === 1 ? i.value.toUpperCase().replace(/[^A-Z0-9]/g, '') : '';
}

// ---------- Stand uebertragen ----------
const OL_OHNE = new Set(['A1c00$', 'A1ca0$', 'v15d4', 'v0210', 'v1609', 'Tempo', 'ChanceAnzeige', 'FensterBreite', 'FensterHoehe', 'Pfad$']);
const OL_MANAGER = [], OL_VEREIN = [];   // Felder je Manager [0..2], Felder je Liga und Verein
function olFelder() { OL_MANAGER.length = OL_VEREIN.length = 0; for (const [k, v] of Object.entries(g)) if (Array.isArray(v)) { if (v.length === 3) OL_MANAGER.push(k); else if (Array.isArray(v[1]) && v[1].length === 17) OL_VEREIN.push(k); } }
function olStand() { const s = {}; for (const [k, v] of Object.entries(g)) if (!OL_OHNE.has(k) && (Array.isArray(v) || typeof v !== 'object')) s[k] = v; return JSON.stringify({ g: s, REAL: REAL || null, runde: OL.runde }); }
function olStandNehmen(t) { const s = JSON.parse(t); for (const [k, v] of Object.entries(s.g)) g[k] = v; REAL = s.REAL; OL.runde = s.runde; olFelder(); }
const olB64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
const olUn64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
async function olPacke(t) { if (!window.CompressionStream) return ['n', t]; const s = new Blob([t]).stream().pipeThrough(new CompressionStream('gzip')); return ['z', olB64(new Uint8Array(await new Response(s).arrayBuffer()))]; }
async function olEntpacke(a, t) { if (a === 'n') return t; return new Response(new Blob([olUn64(t)]).stream().pipeThrough(new DecompressionStream('gzip'))).text(); }
async function olStandSenden(k, extra) {
  const s = olStand(), nr = ++OL.frageNr, echt = k.sende, stau = []; k.sende = o => { stau.push(o); };   // was waehrend des Packens anfaellt, kommt erst nach dem Stand
  let a, t; try { [a, t] = await olPacke(s); } finally { k.sende = echt; } const n = Math.ceil(t.length / 12000);
  for (let i = 0; i < n; i++) k.sende(Object.assign({ y: 'st', nr, i, n, a, d: t.slice(i * 12000, (i + 1) * 12000) }, i === n - 1 ? extra : null));
  for (const o of stau) k.sende(o);
}

// ---------- Paket eines Managers ----------
function olPaket(m) {
  const p = { m, runde: OL.runde, a: {}, z: {}, b: [], al: {}, re: {} }, l = g.LigaVon[m], n = g.NrVon[m];
  for (const k of OL_MANAGER) p.a[k] = g[k][m]; for (const k of OL_VEREIN) if (g[k][l]) p.z[k] = g[k][l][n];
  for (let i = 1; i <= 20; i++) if (g.A1b00[i] >= 3) p.b.push([i, g.A1b00[i], g.A1b10[i]]);
  if (REAL) for (let q = 0; q < 4; q++) for (const s of rKader(m, q)) { p.al[s.n] = REAL.alter[s.n]; if (REAL.rente[s.n]) p.re[s.n] = 1; }
  return JSON.stringify(p);
}
function olPaketNehmen(t) {
  const p = JSON.parse(t); if (p.runde !== OL.runde || p.m === OL.mein) return; if (OL.mein && !OL.laeuft && g.AktSpieler !== OL.mein) { OL.spaeter = t; return; } OL.spaeter = null;   // beim Abwerben wird gerade die fremde Mannschaft gezeigt
  OL.pk[p.m] = t; const l = p.a.LigaVon, n = p.a.NrVon;
  for (const k of OL_MANAGER) if (k in p.a) g[k][p.m] = p.a[k]; for (const k of OL_VEREIN) if (k in p.z) g[k][l][n] = p.z[k];
  if (OL.rolle === 'host') for (const [i, a, b] of p.b) { g.A1b00[i] = a; g.A1b10[i] = b; }
  if (REAL) { Object.assign(REAL.alter, p.al); Object.assign(REAL.rente, p.re); }
}
function olPaketPruefen(sofort) {               // eigene Aenderungen weitergeben, sobald gerade nichts offen ist
  if (!OL.an || !OL.mein || OL.laeuft || OL.replay || !OL.bereit || !(menueWarter || sofort)) return;
  const t = olPaket(OL.mein); if (t === OL.pk[OL.mein]) return; OL.pk[OL.mein] = t; olAlle({ y: 'pk', t });
}

// ---------- was beide betrifft: Transferliste und Vereine ----------
function olEreignis(e) {
  if (e.e === 'weg') {
    const [art, a, n] = e.k.split('|'); if (art === 'k') g.A1a00[+a] = 1; else if (art === 'r' && REAL) { const L = REAL.liste[+a], i = L.findIndex(p => p.n === n); if (i >= 0) L.splice(i, 1); }
  } else if (e.e === 'liste' && REAL) { if (!REAL.liste[e.q].some(p => p.n === e.p.n)) REAL.liste[e.q].push(e.p); delete OL.weg2[`r|${e.q}|${e.p.n}`]; }
  else if (e.e === 'markt') { g.A17b0[e.i] = e.s; g.A1a00[e.i] = e.sp; delete OL.weg2['k|' + e.i]; }
  else if (e.e === 'klub' && REAL) { const v = REAL.v[e.n]; v.k[e.j] = e.k; v.a[e.j] = e.a; v.nm[e.j] = e.nm; v.r[e.j] = e.r; v.geld += e.geld; v.ein += e.geld; v.verk++; v.ja = []; rEintragen(); }
  else if (e.e === 'nein' && REAL) { const v = REAL.v[e.n]; if (!v.nein.includes(e.j)) v.nein.push(e.j); }
}
function olMelde(e) { if (!OL.an || OL.laeuft) return; if (e.e === 'liste') delete OL.weg2[`r|${e.q}|${e.p.n}`]; else if (e.e === 'markt') delete OL.weg2['k|' + e.i]; olAlle({ y: 'ev', e }); }
OL.weg2 = {};
function olVergeben(k, wer) { if (OL.weg2[k]) return false; OL.weg2[k] = wer; const e = { e: 'weg', k }; olAlle({ y: 'ev', e }, wer); if (wer !== OL.mein) olEreignis(e); return true; }
async function olNimm(k) {
  if (!OL.an || OL.laeuft) return true; if (OL.rolle === 'host') return olVergeben(k, OL.mein);
  return await olFernfrage(OL.kanal, { y: 'nimm', k }, 'Frage beim Mitspieler nach …') === true;
}
const olMarktAlt = aufDenMarkt;
aufDenMarkt = function (von, bis, name, staerke, sperre) {
  const vorher = g.A1a00.slice(von, bis + 1); const r = olMarktAlt(von, bis, name, staerke, sperre);
  if (OL.an && !OL.laeuft && !(istReal() && von <= 120)) for (let i = von; i <= bis; i++) if (g.A1a00[i] !== vorher[i - von]) olMelde({ e: 'markt', i, s: g.A17b0[i], sp: g.A1a00[i] });
  return r;
};

// Frage an ein anderes Geraet; die Antwort kommt mit derselben Nummer zurueck
function olFernfrage(kanal, o, text, abbrechen) {
  return new Promise(ok => {
    const nr = 'f' + (++OL.frageNr) + Math.random().toString(36).slice(2, 6); let w = null;
    const t = setTimeout(() => { w = olFenster('Zu zweit', b => { b.append(HE('p', 'oltext', text)); if (abbrechen) { const kn = HE('div', 'knoepfe'); kn.append(HK('Abbrechen', '', () => { kn.remove(); kanal.sende({ y: 'fragezu', nr }); })); b.append(kn); } }); }, abbrechen ? 0 : 500);
    OL.fragen[nr] = { ok: v => { clearTimeout(t); if (w) w.zu(); delete OL.fragen[nr]; ok(v); } }; kanal.sende(Object.assign({}, o, { nr }));
  });
}

// ---------- Abwerben beim Mitspieler: nur mit seiner Zustimmung ----------
async function olTausch() {                       // laeuft beim Kaeufer; g.AktSpieler ist hier der Verkaeufer
  if (!OL.an || OL.laeuft) return true; const m = g.AktSpieler, v = g.v141c, q = v < 3 ? 0 : v < 11 ? 1 : v < 17 ? 2 : 3, ab = [0, 3, 10, 17][q], i = v - ab, [, nm, f, t] = R_FELD[q];
  const ziel = OL.rolle === 'host' ? (olGastVon(m) || {}).k : OL.kanal; if (!ziel) { await ALERT(1, ' Der Mitspieler ist gerade| nicht verbunden.', 1, 'OK'); return false; }
  const name = g[nm][m][i].trim(), a = await olFernfrage(ziel, { y: 'tausch', m, q, name, preis: g.v1424, von: OL.mein }, `Warte auf die Antwort von ${olName(m)} …`, true);
  if (!a || !a.ja) { await ALERT(1, a && a.weg ? ' Diesen Spieler gibt es| dort nicht mehr.' : ` ${olName(m)} gibt| ${name} nicht her.`, 1, 'OK'); return false; }
  g[nm][m][i] = a.nm; g[f][m][i] = a.f; g[t][m][i] = a.t; if (REAL) REAL.alter[name] = a.alter; return true;
}
async function olTauschAnfrage(p, antworte) {     // laeuft beim Verkaeufer
  OL.tausch = p.nr; const [c, nm, f, t] = R_FELD[p.q], m = OL.mein, finde = () => { for (let i = 1; i <= g[c][m]; i++) if (g[nm][m][i].trim() === p.name) return i; return 0; };
  await olWarte(() => OL.tausch !== p.nr || (!OL.laeuft && !OL.replay && $('dialog').style.display !== 'flex' && !document.querySelector('.vollfenster:not(.gross):not(.warten)') && !document.querySelector('.eingabe')));
  if (OL.tausch !== p.nr || !finde()) { antworte({ ja: false, weg: OL.tausch === p.nr }); OL.tausch = null; return; }
  const w = await olFrage('Angebot vom Mitspieler', [`${olName(p.von)} bietet dir`, rEuro(p.preis), `für ${p.name} (Stärke ${g[f][m][finde()][1]}).`], ['Verkaufen', 'Ablehnen']);
  if (w !== 1 || OL.tausch !== p.nr) { antworte({ ja: false }); OL.tausch = null; return; }
  if (!menueWarter) { menueWunsch = -1; rausZahl = 0; menueFrei = true; if (maus.warter) { const x = maus.warter; maus.warter = null; x(); } } await olWarte(() => !!menueWarter);
  const i = finde(); if (!i) { antworte({ ja: false, weg: true }); OL.tausch = null; return; }
  const r = { ja: true, nm: g[nm][m][i], f: g[f][m][i].slice(), t: g[t][m][i].slice(), alter: REAL ? REAL.alter[p.name] : 0 };
  g.AktSpieler = m; g.v141c = i + [0, 3, 10, 17][p.q]; g.v1424 = p.preis; g.v1370 = 1; await P10_41B4(); g.v1370 = 0; g.v141c = 0; if (REAL) { delete REAL.alter[p.name]; }
  await MANNSCHAFTSSTAERKE(); OL.tausch = null; olPaketPruefen(true); antworte(r);
  if (OL.fertig[m]) olFertigSetzen(m, false); menueWahl(-1);
}

// ---------- Verbindung ----------
const olGastVon = m => Object.values(OL.gaeste).find(x => x.m === m && x.da && Date.now() - x.k.letzt < 14000);
const olDa = m => m === OL.mein || (OL.rolle === 'host' ? !!olGastVon(m) : Date.now() - OL.kanal.letzt < 14000);
function olAlle(o, ohne) { if (OL.rolle === 'gast') OL.kanal.sende(o); else for (const x of Object.values(OL.gaeste)) if (x.da && x.m && x.m !== ohne) x.k.sende(o); }
const olMerke = () => { try { localStorage.setItem('wf-raum', JSON.stringify({ code: OL.code, rolle: OL.rolle, id: OL.id, m: OL.mein, zeit: Date.now(), g: Object.values(OL.gaeste).filter(x => x.m).map(x => [x.id, x.m]) })); } catch (e) { /* ohne Speicher */ } };
const olGemerkt = () => { try { const r = JSON.parse(localStorage.getItem('wf-raum')); return r && Date.now() - r.zeit < 5 * 864e5 ? r : null; } catch (e) { return null; } };
async function olHost(tv, mein) {
  olAus(); const alt = olGemerkt(), weiter = alt && alt.rolle === 'host'; Object.assign(OL, { an: true, rolle: 'host', tv, mein, id: 'h', code: weiter ? alt.code : WFRelais.code(), gaeste: {}, fertig: [false, false, false], pk: [null, '', ''], weg2: {}, bereit: false, verdeckt: false, runde: 'r' + Math.random().toString(36).slice(2, 8), alteGaeste: weiter && alt.g || [] });
  const ich = { id: 'h', sid: WFRelais.id() }; OL.weg = await WFRelais.weg(OL.code, 'h', rein, () => {});
  function rein(p) { if (!p || typeof p.v !== 'string' || p.v === 'h') return; let x = OL.gaeste[p.v]; if (!x) { if (Object.keys(OL.gaeste).length >= 8) return; x = neuer(p.v); } x.k.rein(p); }
  function neuer(id) {
    const x = OL.gaeste[id] = { id, m: 0, da: false };
    x.rtc = WFRelais.rtc(x, s => x.k.sende(s), q => x.k.rein(q), () => { if (!x.rtc.auf && OL.an) setTimeout(() => { if (!x.rtc.auf && x.da && OL.an && Date.now() - x.k.letzt < 9000) x.rtc.rufe(); }, 7000); });
    x.k = WFRelais.kanal(ich, id, (an, o) => { if (!x.rtc.sende(o) || Date.now() - x.k.letzt > 5500) OL.weg.sende(an, o); }, o => olVomGast(x, o), war => { x.da = false; if (war) x.rtc.zu(); }); return x;
  }
  olMerke();
}
function olAus() {
  if (!OL.an) return; olAlle({ y: 'aus' }); const w = OL.weg, L = Object.values(OL.gaeste), k = OL.kanal, r = OL.rtc; OL.an = false; OL.replay = false; OL.bereit = false; OL.mein = 0; T.op = null; document.querySelectorAll('.online').forEach(e => e.remove()); OL.fenster = OL.wartet = null;
  setTimeout(() => { for (const x of L) { x.k.ende(); x.rtc.zu(); } if (k) k.ende(); if (r) r.zu(); if (w) w.ende(); }, 700); OL.kanal = null; OL.rtc = null; OL.gaeste = {}; olTitel();
}
function olPlatz(x, wunsch) {                      // welcher Manager ist dieses Geraet?
  const belegt = m => m === OL.mein || Object.values(OL.gaeste).some(y => y !== x && y.m === m && y.da && Date.now() - y.k.letzt < 14000);
  if (x.m && !belegt(x.m)) return x.m; const a = OL.alteGaeste.find(y => y[0] === x.id); for (const m of [wunsch, a && a[1]]) if ((m === 1 || m === 2) && !belegt(m)) return m;
  const frei = [1, 2].filter(m => !belegt(m)); if (!frei.length) return 0; return OL.tv && frei.length === 2 && g.Spieltag >= 1 ? -1 : frei[0];
}
async function olVomGast(x, o) {
  switch (o.y) {
    case 'hallo': {
      x.da = true; if (!x.rtc.auf) x.rtc.rufe(); const m = olPlatz(x, o.m); if (m === 0) { x.k.sende({ y: 'voll' }); x.da = false; return; } if (m < 0) { x.k.sende({ y: 'wer', namen: [olName(1), olName(2)] }); return; }
      for (const y of Object.values(OL.gaeste)) if (y !== x && y.m === m) y.m = 0; x.m = m; olMerke(); olGastAuffrischen(x); break; }
    case 'pk': if (!OL.laeuft && JSON.parse(o.t).m === x.m) { olPaketNehmen(o.t); olAlle(o, x.m); } break;
    case 'ev': if (!OL.laeuft) { olEreignis(o.e); olAlle(o, x.m); } break;
    case 'nimm': x.k.sende({ y: 'antwort', nr: o.nr, v: !OL.laeuft && olVergeben(o.k, x.m) }); break;
    case 'fertig': if (!OL.laeuft && o.runde === OL.runde) olFertigSetzen(x.m, !!o.an); break;
    case 'tausch': if (o.m === OL.mein) olTauschAnfrage(o, v => x.k.sende({ y: 'antwort', nr: o.nr, v })); else { const z = olGastVon(o.m); if (z) { x.leite = z; z.zurueck = z.zurueck || {}; z.zurueck[o.nr] = x; z.k.sende(o); } else x.k.sende({ y: 'antwort', nr: o.nr, v: { ja: false } }); } break;
    case 'fragezu': if (OL.tausch === o.nr) { OL.tausch = null; if (OL.frageFenster) OL.frageFenster.abbruch(); } else if (x.leite) x.leite.k.sende(o); break;
    case 'antwort': if (x.zurueck && x.zurueck[o.nr]) { x.zurueck[o.nr].k.sende(o); delete x.zurueck[o.nr]; } else if (OL.fragen[o.nr]) OL.fragen[o.nr].ok(o.v); break;
    case 'eile': olEile(o.ende, x.m); break;
    case 'rtc': x.rtc.signal(o); break;
    case 'aus': x.da = false; break;
  }
}
async function olGastAuffrischen(x) {
  if (!OL.laeuft && OL.bereit) { olStandSenden(x.k, { ziel: 'plan', m: x.m, fertig: OL.fertig, tv: OL.tv, frei: !OL.verdeckt }); return; }
  olOpsRaus(); x.k.sende({ y: 'spiel', m: x.m, tv: OL.tv, bild: OL.laeuft ? $('flaeche').toDataURL('image/jpeg', .6) : '', namen: [olName(1), olName(2)], klasse: document.body.classList.contains('spieltag') });
  for (const f of Object.values(OL.fragen)) if (f.m === x.m && f.o) x.k.sende(f.o);
}

// ---------- Gast ----------
async function olGast(code) {
  olAus(); const alt = olGemerkt(), selbe = alt && alt.rolle === 'gast' && alt.code === code; Object.assign(OL, { an: true, rolle: 'gast', tv: false, code, id: selbe ? alt.id : 'g' + WFRelais.id(), mein: 0, wunsch: selbe ? alt.m : 0, fertig: [false, false, false], pk: [null, '', ''], bereit: false, weg2: {}, runde: '', replay: true });
  history.replaceState(null, '', location.pathname + location.search + '#raum=' + code);
  const ich = { id: OL.id, sid: WFRelais.id() }; let teile = [];
  const rtc = OL.rtc = WFRelais.rtc(null, s => OL.kanal.sende(s), q => OL.kanal && OL.kanal.rein(q), () => {});
  const k = OL.kanal = WFRelais.kanal(ich, 'h', (an, o) => { if (!rtc.sende(o) || Date.now() - k.letzt > 5500) if (OL.weg) OL.weg.sende(an, o); }, o => { OL.kette = OL.kette.then(() => olVomHost(o, teile)).catch(e => console.error(e)); }, war => { if (war) { rtc.zu(); teile.length = 0; hallo(); } });
  OL.kette = Promise.resolve(); OL.weg = await WFRelais.weg(code, OL.id, p => { if (p && p.v === 'h' && OL.kanal) OL.kanal.rein(p); }, () => {});
  function hallo() { if (OL.kanal) OL.kanal.sende({ y: 'hallo', m: OL.mein || OL.wunsch }); } OL.hallo = hallo; hallo();
  const w = olFenster('Mitspielen', b => { b.append(HE('p', 'oltext', `Raum ${code}: Suche das andere Gerät …`)); const kn = HE('div', 'knoepfe'); kn.append(HK('Abbrechen', '', () => { olAus(); location.hash = ''; location.reload(); })); b.append(kn); });
  await new Promise(ok => { OL.erst = () => { w.zu(); OL.erst = () => {}; }; OL.da = ok; });
}
async function olVomHost(o, teile) {
  if (!OL.an) return;
  if ((o.y === 'spiel' || (o.y === 'st' && o.i === o.n - 1)) && !OL.da && !OL.replay && !menueWarter) { location.reload(); await olSchlaf(9e6); }   // mitten in einem Bild: frisch in den Raum zurueckkehren
  switch (o.y) {
    case 'st': {
      if (o.i === 0) teile.length = 0; teile[o.i] = o.d; if (o.i !== o.n - 1) return; const t = await olEntpacke(o.a, teile.join('')); teile.length = 0; OL.erst();
      await olReplayLeer(); olFragenZu(); OL.mein = o.m; OL.tv = o.tv; olStandNehmen(t); OL.pk = [null, '', '']; OL.fertig = o.fertig; OL.weg2 = {}; g.AktSpieler = o.m; g.v1360 = g.LigaVon[o.m]; olMerke();
      OL.pk[o.m] = olPaket(o.m); await P8_4D1A(); document.body.classList.remove('spieltag', 'wartet'); OL.replay = false; OL.bereit = true;
      if (OL.da) { const d = OL.da; OL.da = null; d(); } else { document.body.classList.toggle('bereit', !!menueWarter); if (menueWarter) menueWahl(-1); } olWartefenster(); olTitel(); break; }
    case 'spiel': OL.erst(); OL.mein = o.m; OL.tv = o.tv; OL.bereit = false; olMerke(); olFragenZu(); OL.replay = true; document.body.classList.remove('bereit', 'wartet'); document.body.classList.toggle('spieltag', !!o.klasse); olWartefenster();
      OL.namen = o.namen; if (o.bild) await new Promise(ok => { const i = new Image(); i.onload = () => { Anz.x.drawImage(i, 0, 0, BR, HO); ok(); }; i.onerror = ok; i.src = o.bild; }); olTitel(); break;
    case 'ops': OL.ops.push(...o.L); olReplay(); break;
    case 'klasse': await olReplayLeer(); document.body.classList.toggle('spieltag', o.an); $('eileschnell').textContent = '⏩ Schneller'; break;
    case 'eile': EILE.faktor = o.f; $('eileschnell').textContent = o.f === 1 ? '⏩ Schneller' : '▶ Normal'; if (o.sprung) OL.hin = Date.now(); if (o.text) olHinweis(o.text); break;
    case 'pk': olPaketNehmen(o.t); break;
    case 'ev': olEreignis(o.e); break;
    case 'fertig': OL.fertig = o.f; olWartefenster(); olTitel(); break;
    case 'antwort': if (OL.fragen[o.nr]) OL.fragen[o.nr].ok(o.v); break;
    case 'tausch': olTauschAnfrage(o, v => OL.kanal.sende({ y: 'antwort', nr: o.nr, v })); break;
    case 'fragezu': if (OL.tausch === o.nr) { OL.tausch = null; if (OL.frageFenster) OL.frageFenster.abbruch(); } break;
    case 'frage': await olReplayLeer(); olBeantworte(o); break;
    case 'vorbei': if (OL.offen && OL.offen.nr === o.nr) olFragenZu(); break;
    case 'hinweis': olHinweis(o.t); break;
    case 'wer': { OL.erst(); olFrage('Wer bist du?', [], o.namen).then(m => { OL.wunsch = m; OL.hallo(); }); break; }
    case 'voll': OL.erst(); await olFrage('Zu zweit', ['In diesem Raum spielen schon zwei.'], ['OK']); olAus(); location.hash = ''; location.reload(); break;
    case 'aus': { const w = OL.da; olAus(); await olFrage('Zu zweit', ['Der Gastgeber hat das gemeinsame Spiel beendet.'], ['OK']); location.hash = ''; location.reload(); break; }
    case 'rtc': OL.rtc.signal(o); break;
  }
}

// ---------- Fragen waehrend des Spieltags ----------
function olFragenZu() { const o = OL.offen; OL.offen = null; if (!o) return; if (o.zu) o.zu(); }
function olBeantworte(o) {
  olFragenZu(); const q = o.q, meine = OL.offen = { nr: o.nr, zu: null }, antworte = v => { if (OL.offen !== meine) return; OL.offen = null; OL.kanal.sende({ y: 'antwort', nr: o.nr, v }); };
  if (q.art === 'alert') { meine.zu = () => { const d = $('dialog').querySelector('button'); if (d && $('dialog').style.display === 'flex') d.click(); }; olAlertHier(q.typ, q.msg, q.def, q.kn).then(antworte); }
  else if (q.art === 'liste') { rListeHier(q.titel, q.zeilen).then(() => antworte(1)); }
  else if (q.art === 'eingabe') { Anz.cx = q.x; Anz.cy = q.yy; SELECT_FONT(q.f); Anz.farbe = q.farbe; FORM_INPUT_HIER(q.n, q.v).then(antworte); }
  else if (q.art === 'maus') {
    document.body.classList.add('wartet'); let aus = false; meine.zu = () => { aus = true; document.body.classList.remove('wartet'); maus.warter = null; };
    (async () => { await olSchlaf(250); if (aus) return; maus.k = 0; await aufKlick(); if (aus) return; document.body.classList.remove('wartet'); const a = [maus.x, maus.y, maus.k || 1]; maus.k = 0; antworte(a); if (q.beide) olHinweis('Warte auf den Mitspieler …'); })();
  }
}
// Gastgeber: Frage an Manager m; ist er laenger nicht verbunden, wird sie hier gestellt
function olAn(m, q, hier) {
  return new Promise(ok => {
    const nr = 'q' + (++OL.frageNr), o = { y: 'frage', nr, q }; let fertig = false, weg = 0;
    const ende = v => { if (fertig) return; fertig = true; clearInterval(uhr); delete OL.fragen[nr]; ok(v); };
    const uhr = setInterval(() => { if (olGastVon(m)) { weg = 0; return; } if (++weg >= 20 && hier && !OL.hierLaeuft) { OL.hierLaeuft = true; clearInterval(uhr); hier().then(v => { OL.hierLaeuft = false; ende(v); }); } else if (weg >= 20 && !hier) ende(null); }, 1000);
    OL.fragen[nr] = { ok: ende, m, o }; const x = olGastVon(m); olOpsRaus(); if (x) x.k.sende(o);
  });
}
const olManager = () => g.Spielerzahl === 2 || OL.aufbau ? [1, 2] : [1];
const olAlertHier = ALERT, FORM_INPUT_HIER = FORM_INPUT, mausHier = mausWarten;
ALERT = async function (typ, msg, def, kn) {
  if (!OL.laeuft) return olAlertHier(typ, msg, def, kn); EILE.sprung = false; if (/Zu wenig Spieler aufgestellt/.test(msg) || (OL.aufbau && /oder 2 Spielern/.test(msg))) return 2;
  const q = { art: 'alert', typ, msg, def, kn }, hier = () => olAlertHier(typ, msg, def, kn);
  if (kn.includes('|')) { const m = OL.nur || g.AktSpieler || 1; if (m === OL.mein) { olAlle({ y: 'hinweis', t: `${olName(m)} entscheidet …` }); return hier(); } olHinweis(`${olName(m)} entscheidet …`); olAlle({ y: 'hinweis', t: `${olName(m)} entscheidet …` }, m); return await olAn(m, q, hier) || def || 1; }
  const wer = OL.nur ? [OL.nur] : olManager();   // reine Mitteilung: beide lesen sie, nach 20 Sekunden geht es ohne den Zweiten weiter
  await olBeide(wer.map(m => m === OL.mein ? { l: hier, zu: () => { const d = $('dialog').querySelector('button'); if (d) d.click(); } } : { m, q })); return 1;
};
async function olBeide(L) {
  const lokal = L.find(x => x.l), fern = L.filter(x => !x.l).map(x => ({ m: x.m, p: olAn(x.m, x.q, null), nr: 'q' + OL.frageNr })); let offen = L.length, erste = null; const erg = [];
  await new Promise(ok => {
    const da = v => { erg.push(v); if (--offen <= 0) ok(); else if (!erste) { erste = setTimeout(ok, 20000); } }; if (!L.length) ok();
    for (const f of fern) f.p.then(v => { f.fertig = true; da(v); }); if (lokal) lokal.l().then(v => { lokal.fertig = true; da(v); });
  });
  clearTimeout(erste); for (const f of fern) if (!f.fertig) { const x = olGastVon(f.m); if (x) x.k.sende({ y: 'vorbei', nr: f.nr }); if (OL.fragen[f.nr]) OL.fragen[f.nr].ok(null); } if (lokal && !lokal.fertig) lokal.zu(); return erg;
}
mausWarten = async function () {
  if (!OL.laeuft) return mausHier(); EILE.sprung = false; await PAUSE(5);
  const lokal = async () => { document.body.classList.add('wartet'); maus.k = 0; await aufKlick(); document.body.classList.remove('wartet'); const a = [maus.x, maus.y, maus.k || 2]; maus.k = 0; return a; };
  if (OL.nur) { const m = OL.nur; if (m === OL.mein) { olAlle({ y: 'hinweis', t: `${olName(m)} ist am Zug …` }); const a = await lokal(); [g.v1398, g.v139c, g.v1354] = a; } else { olHinweis(`${olName(m)} ist am Zug …`); olAlle({ y: 'hinweis', t: `${olName(m)} ist am Zug …` }, m); const a = await olAn(m, { art: 'maus' }, lokal); [g.v1398, g.v139c, g.v1354] = a || [0, 0, 2]; } }
  else { let hier = null; await olBeide(olManager().map(m => m === OL.mein ? { l: () => lokal().then(v => { if (olManager().length > 1) olHinweis('Warte auf den Mitspieler …'); return v; }), zu: () => { document.body.classList.remove('wartet'); maus.warter = null; } } : { m, q: { art: 'maus', beide: 1 } })); g.v1398 = 0; g.v139c = 0; g.v1354 = 2; }
  olHinweis(''); olAlle({ y: 'hinweis', t: '' }); await PAUSE(6);
};
FORM_INPUT = async function (n, v) {
  const m = OL.nur || g.AktSpieler; if (!OL.laeuft || m === OL.mein) return FORM_INPUT_HIER(n, v); olHinweis('Der Mitspieler gibt etwas ein …');
  const f = Object.entries(MASSE[700]).find(([, w]) => w === Anz.schrift), w = String(await olAn(m, { art: 'eingabe', n, v, x: Anz.cx, yy: Anz.cy, f: { h: f ? +f[0] : 48, w: 700 }, farbe: Anz.farbe }, () => FORM_INPUT_HIER(n, v)) || v).slice(0, n); olHinweis(''); PRINT(w.padEnd(n).slice(0, n), 1); return w;
};
async function olListe(titel, zeilen) { const m = g.AktSpieler; if (m === OL.mein) { olAlle({ y: 'hinweis', t: `${olName(m)} liest …` }); await rListeHier(titel, zeilen); } else { olHinweis(`${olName(m)} liest …`); await olAn(m, { art: 'liste', titel, zeilen }, () => rListeHier(titel, zeilen)); } olHinweis(''); olAlle({ y: 'hinweis', t: '' }); }
// Angebote nach dem Spieltag und die Vereinswahl gehoeren einem Manager allein
for (const [n, f] of [['P5_1630', P5_1630], ['P1_1C7A', P1_1C7A]]) { const neu = async function () { if (!OL.laeuft) return f(); const alt = OL.nur; OL.nur = g.AktSpieler; try { return await f(); } finally { OL.nur = alt; } }; if (n === 'P5_1630') P5_1630 = neu; else P1_1C7A = neu; }
function olEile(ende, m) {
  if (!document.body.classList.contains('spieltag')) return;
  if (!ende) { EILE.faktor = EILE.faktor === 1 ? 4 : 1; $('eileschnell').textContent = EILE.faktor === 1 ? '⏩ Schneller' : '▶ Normal'; olAlle({ y: 'eile', f: EILE.faktor }); return; }
  OL.sprung = OL.sprung || {}; OL.sprung[m] = true; if (olManager().every(x => OL.sprung[x] || !olDa(x))) { OL.sprung = {}; EILE.sprung = true; olAlle({ y: 'eile', f: EILE.faktor, sprung: 1 }); } else { const t = `${olName(m)} möchte zum Ende springen`; olHinweis(t); olAlle({ y: 'hinweis', t }); }
}
for (const [id, ende] of [['eileschnell', false], ['eileende', true]]) $(id).addEventListener('click', e => { if (!OL.an) return; e.stopImmediatePropagation(); if (OL.rolle === 'gast') OL.kanal.sende({ y: 'eile', ende }); else olEile(ende, OL.mein); }, true);

// ---------- Zeichenbefehle: senden und nachzeichnen ----------
let olPuffer = [], olLetzt = 0, olBildPfade = {};
function olOpsAn() { olPuffer = []; olLetzt = performance.now(); T.op = a => { const j = performance.now(); if (j - olLetzt > 25) { olPuffer.push(['_', Math.round(j - olLetzt)]); olLetzt = j; } olPuffer.push(a); if (olPuffer.length > 400) olOpsRaus(); }; }
function olOpsRaus() { if (!olPuffer.length) return; const L = olPuffer; olPuffer = []; olAlle({ y: 'ops', L }); }
setInterval(olOpsRaus, 120);
const olBilder = new Map();
async function olReplay() {
  if (OL.zeichnet) return; OL.zeichnet = true; let schuld = performance.now();
  try {
    while (OL.ops.length) {
      const a = OL.ops.shift();
      switch (a[0]) {
        case '_': { let rest = 0; if (OL.ops.length > 60) for (const x of OL.ops) if (x[0] === '_') rest += x[1]; if (rest > 1500) { schuld = performance.now(); break; } schuld += Math.min(a[1], 3000); const d = schuld - performance.now(); if (d > 8) await olSchlaf(d); else if (d < -400) schuld = performance.now(); break; }
        case 'c': COLOR(a[1]); break; case 'h': BACKCOLOR(a[1]); break; case 'm': DEFFILL(a[1]); break; case 'f': SELECT_FONT({ h: a[1], w: a[2] }); break;
        case 'r': rahmen(a[1], a[2], a[3], a[4]); break; case 'b': PBOX(a[1], a[2], a[3], a[4]); break; case 'l': LINIE_VON(a[1], a[2]); LINIE_BIS(a[3], a[4]); break; case 'w': CLEARW(); break; case 't': schreibe(a[1], a[2], a[3]); break;
        case 'g': olBilder.set(a[5], holeAusschnitt(a[1], a[2], a[3], a[4])); if (olBilder.size > 24) { const [k, h] = olBilder.entries().next().value; FREEBMP(h); olBilder.delete(k); } break;
        case 'x': { const h = olBilder.get(a[1]); if (h) { FREEBMP(h); olBilder.delete(a[1]); } break; }
        case 'p': { const h = a[3] ? olBilder.get(a[3]) : a[4] ? await bildHolen(a[4]) : null; if (h) PUT(a[1], a[2], h); break; }
        case 's': if (g.v1609 !== 0) Ton.spiele(a[1], (a[2] + 1) * 55 / EILE.faktor); break;
      }
    }
  } catch (e) { console.error(e); } finally { OL.zeichnet = false; }
}
const olReplayLeer = async () => { while (OL.ops.length || OL.zeichnet) { if (!OL.zeichnet) olReplay(); await olSchlaf(20); } };

// ---------- Fertig, Spieltag ----------
const olWeiterAlt = M_Weiter;
M_Weiter = async function () {
  if (!OL.an || OL.laeuft) return olWeiterAlt(); const m = OL.mein; if (!m) return; if (OL.rolle === 'gast' && OL.replay) return;
  if (g.Spieltag < 31 && !pauseArt() && !(g.WeltTag === 0 && g.Spieltag === 30)) { g.AktSpieler = m; g.Wahl = 0; await AUFSTELLUNG_PRUEFEN(); if (g.Wahl !== 2) return; await MANNSCHAFTSSTAERKE(); }
  olPaketPruefen(true); olFertigSetzen(m, true);
};
function olFertigSetzen(m, an) {
  if (OL.rolle === 'gast') { OL.fertig[m] = an; OL.kanal.sende({ y: 'fertig', an, runde: OL.runde }); olWartefenster(); olTitel(); return; }
  if (OL.laeuft) return; OL.fertig[m] = an; olAlle({ y: 'fertig', f: OL.fertig }); olWartefenster(); olTitel(); olStarten();
}
let olStartet = false;
async function olStarten() {
  if (olStartet || OL.laeuft || !OL.an || !OL.bereit || OL.rolle !== 'host' || !(OL.fertig[1] && OL.fertig[2])) return; olStartet = true;
  try {
    while (!(olFrei() && !OL.tausch && !OL.spaeter)) { await olSchlaf(80); if (!OL.an || !(OL.fertig[1] && OL.fertig[2])) return; }
    await olPhase(async () => {
      const los = async () => { menueWahl(57); await olSchlaf(50); await olWarte(() => olFrei()); };
      g.AktSpieler = 1; g.v1360 = g.LigaVon[1]; await MANNSCHAFTSSTAERKE(); g.AktSpieler = 2; await MANNSCHAFTSSTAERKE(); g.AktSpieler = 1; const tag = g.Spieltag; await los();
      if (g.AktSpieler === 2) await los(); if (g.AktSpieler === 2) g.AktSpieler = 1;
    });
  } finally { olStartet = false; }
}
// alles, was beide zusammen sehen (Spieltag, Saisonende, Anlegen eines neuen Spiels)
async function olPhase(tun, still) {
  OL.laeuft = true; OL.bereit = false; OL.sprung = {}; olWartefenster(); if (OL.fenster) { OL.fenster.zu(); OL.fenster = null; } olOpsAn(); for (const x of Object.values(OL.gaeste)) if (x.da && x.m) olGastAuffrischen(x);
  try { await tun(); } finally { olOpsRaus(); T.op = null; OL.laeuft = false; OL.nur = 0; olHinweis(''); }
  if (!still) await olNeuerStand();
}
async function olNeuerStand() {                    // neuer gemeinsamer Stand: an alle verteilen, jeder verwaltet wieder
  if (!OL.an) return; OL.runde = 'r' + Math.random().toString(36).slice(2, 8); OL.fertig = [false, false, false]; OL.pk = [null, '', '']; OL.weg2 = {}; olFelder(); if (OL.mein) { g.AktSpieler = OL.mein; g.v1360 = g.LigaVon[OL.mein]; OL.pk[OL.mein] = ''; }
  for (const x of Object.values(OL.gaeste)) if (x.da && x.m) await olStandSenden(x.k, { ziel: 'plan', m: x.m, fertig: OL.fertig, tv: OL.tv }); if (OL.mein) await P8_4D1A(); OL.bereit = true; if (menueWarter) menueWahl(-1); olTitel();
}
const olSpieltagAlt = SPIELTAG;
SPIELTAG = async function () { if (!OL.laeuft) return olSpieltagAlt(); olOpsRaus(); olAlle({ y: 'klasse', an: true }); OL.sprung = {}; try { await olSpieltagAlt(); } finally { olOpsRaus(); olAlle({ y: 'klasse', an: false }); } };

// ---------- Anzeigen ----------
let olHinweisFeld = null, olHinweisUhr = 0;
function olHinweis(t) { if (!olHinweisFeld) { olHinweisFeld = HE('div'); olHinweisFeld.id = 'olhinweis'; document.body.append(olHinweisFeld); } olHinweisFeld.textContent = t; olHinweisFeld.style.display = t ? 'block' : 'none'; clearTimeout(olHinweisUhr); if (t) olHinweisUhr = setTimeout(() => olHinweis(''), 25000); }
function olTitel() {
  const s = document.querySelector('#titelzeile span'); if (!s) return; if (!s.dataset.alt) s.dataset.alt = s.textContent; let t = s.dataset.alt;
  if (OL.an) { const m = OL.mein ? 3 - OL.mein : 0; t = OL.tv && !OL.mein ? 'Zu zweit mit Handys · Raumcode ' + OL.code : 'Zu zweit · ' + (!olDa(m) ? 'Mitspieler nicht verbunden · Raumcode ' + OL.code : OL.bereit ? olName(m) + (OL.fertig[m] ? ' ist fertig' : ' stellt auf') : 'verbunden'); }
  if (s.textContent !== t) s.textContent = t;
}
function olWartefenster() {                         // nach "Fertig": warten, bis der andere auch fertig ist
  const m = OL.mein, soll = OL.an && m && OL.bereit && !OL.laeuft && OL.fertig[m] && !(OL.fertig[1] && OL.fertig[2]);
  if (!soll) { if (OL.wartet) { OL.wartet.zu(); OL.wartet = null; } return; }
  const da = olDa(3 - m), z = da + olName(3 - m); if (OL.wartet && OL.wartet.stand === z) return; if (OL.wartet) OL.wartet.zu();
  OL.wartet = olFenster('Fertig', b => {
    b.append(HE('p', 'oltext', da ? `Warte, bis ${olName(3 - m)} auch fertig ist …` : `${olName(3 - m)} ist nicht verbunden. Raumcode ${OL.code}`)); const kn = HE('div', 'knoepfe');
    kn.append(HK('Doch noch etwas ändern', '', () => olFertigSetzen(m, false))); if (!da && OL.rolle === 'host') kn.append(HK('Ohne ihn weiterspielen', '', () => olFertigSetzen(3 - m, true))); b.append(kn);
  }, 'warten'); OL.wartet.stand = z;
}
function olManagerBild(m) {
  const l = g.LigaVon[m], n = g.NrVon[m]; return { name: olName(m), verein: (g.VereinName$[l] && g.VereinName$[l][n] || '').trim(), abwehr: g.Abwehr[l][n], sturm: g.Sturm[l][n], n: g.AnzahlAufgestellt[m], taktik: String(g.Taktik$[m]).trim(), art: String(g.SpielweiseT$[m]).trim(),
    teile: TEILE.map(([titel, f, c, nm]) => [titel, Array.from({ length: g[c][m] }, (_, i) => i + 1).filter(i => g[f][m][i][2] === 1).map(i => `${g[nm][m][i].trim()} ${g[f][m][i][1]}`)]) };
}
function olRaumInhalt(b, zu) {                       // Raumfenster: Link, Code, wer ist da
  const q = HE('div', 'zwqr'), bild = HE('div'); bild.innerHTML = window.WFqr(olAdresse(), 180); const t = HE('div'); t.append(HE('b', '', 'Raumcode ' + OL.code), HE('p', '', OL.tv ? 'Beide scannen den Code mit der Handykamera.' : 'Der Mitspieler scannt den Code, öffnet den Link oder gibt den Raumcode unter „Zu zweit online“ ein.'));
  if (!OL.tv) t.append(HK('Link schicken', '', async () => { const url = olAdresse(); try { if (navigator.share) await navigator.share({ title: 'Weltfussball', text: 'Spiel mit mir Weltfussball! Raumcode ' + OL.code, url }); else { await navigator.clipboard.writeText(url); olHinweis('Link kopiert'); setTimeout(() => olHinweis(''), 2500); } } catch (e) { /* abgebrochen */ } })); q.append(bild, t); b.append(q);
}
function olLobby(knoepfe) {                          // wartet auf eine Auswahl; Knoepfe erst, wenn alle da sind
  return new Promise(ok => {
    const w = olFenster(OL.tv ? 'Fernseher und zwei Handys' : 'Zu zweit online', b => { olRaumInhalt(b); w0.s = HE('p', 'oltext'); w0.k = HE('div', 'knoepfe'); b.append(w0.s, w0.k); }); let alt = null;
    const uhr = setInterval(() => { const n = [1, 2].filter(m => olGastVon(m)).length, soll = OL.tv ? 2 : 1, s = n >= soll; if (n === alt) return; alt = n; w0.s.textContent = s ? 'Verbunden!' : OL.tv ? `${n} von 2 Handys verbunden …` : 'Warte auf den Mitspieler …'; w0.k.textContent = ''; if (s) knoepfe.forEach((t, i) => w0.k.append(HK(t, 'vor', () => ende(i + 1)))); w0.k.append(HK('Abbrechen', '', () => ende(0))); }, 200);
    function ende(v) { clearInterval(uhr); w.zu(); ok(v); }
  });
}
const w0 = {};

// ---------- Beginn ----------
// Aus dem Startbild: "Zu zweit online". Kommt zurueck, wenn das Spiel laeuft.
async function olStart(code) {
  for (;;) {
    if (!code) {
      const w = await olAlertHier(2, ' Zu zweit online:| |Jeder spielt an seinem eigenen Gerät.', 1, 'Raum eröffnen|Mitspielen|Fernseher + 2 Handys|Zurück');
      if (w === 4) { g.Wahl = await olAlertHier(1, '     Ein neues Spiel beginnen ?|    Oder einen Spielstand laden ?', 2, 'Neustart|Laden|Zu zweit online'); if (g.Wahl === 3) continue; if (g.Wahl === 1) await NEUES_SPIEL(); else { await P10_5C70(); await M_Laden(); } return; }
      if (w === 2) { code = await olCodeEingabe(); if (code.length !== 6) { if (code) await olAlertHier(1, ' Der Raumcode hat 6 Zeichen.', 1, 'OK'); code = ''; continue; } }
      else { await olHost(w === 3, w === 3 ? 0 : 1); const a = await olLobby(['Neues Spiel', 'Spielstand laden']); if (!a) { olAus(); continue; } if (a === 1) { await P10_5C70(); OL.neu = true; g.AktSpieler = 1; await olPhase(() => { OL.aufbau = true; return NEUES_SPIEL(); }); OL.aufbau = OL.neu = false; return; }
        await P10_5C70(); await M_Laden(); if (g.Spielerzahl !== 2) { await olAlertHier(1, ' Dieser Spielstand hat nur| einen Manager.', 1, 'OK'); olAus(); return; } if (!OL.tv) { OL.mein = await olAlertHier(2, ' Wer bist du ?', 0, olName(1) + '|' + olName(2)); for (const x of Object.values(OL.gaeste)) if (x.m) x.m = 3 - OL.mein; } olMerke(); await olNeuerStand(); return; }
    }
    await P10_5C70(); await olGast(code); return;
  }
}
// laufendes Spiel mit zwei Managern auf zwei Geraete verteilen
async function olVerteilen(tv) {
  const mein = tv ? 0 : await olAlertHier(2, ' Wer spielt an diesem Gerät ?', 0, olName(1) + '|' + olName(2)); await olHost(tv, mein); const a = await olLobby(['Weiterspielen']); if (!a) { olAus(); return; } await olNeuerStand();
}
const olNeuesSpiel = NEUES_SPIEL;
NEUES_SPIEL = async function () {
  if (!OL.neu) olAus(); await olNeuesSpiel(); if (OL.neu || g.Spielerzahl !== 2 || OL.an) return;
  const w = await olAlertHier(2, ' Wie wollt ihr spielen ?', 1, 'Beide an diesem Gerät|Jeder am eigenen Gerät|Fernseher + 2 Handys'); if (w > 1) await olVerteilen(w === 3);
};
EXTRAS.splice(1, 0, ['Zu zweit an zwei Geräten', nurBereit(async () => {
  if (OL.an) { const w = OL.rolle === 'host' ? await olAlertHier(2, ` Raumcode ${OL.code}| |Das gemeinsame Spiel beenden ?`, 2, 'Beenden|Weiterspielen') : await olAlertHier(2, ' Das gemeinsame Spiel| verlassen ?', 2, 'Verlassen|Weiterspielen'); if (w === 1) { olAus(); if (OL.rolle === 'gast') setTimeout(() => { location.hash = ''; location.reload(); }, 900); } return; }
  if (g.Spielerzahl !== 2 || !g.Spieltag) { await olAlertHier(1, ' Das geht in einem Spiel mit zwei Managern.| |Neu beginnen: im Startbild| „Zu zweit online“ wählen.', 1, 'OK'); return; }
  const w = await olAlertHier(2, ' Wie wollt ihr spielen ?', 1, 'Jeder am eigenen Gerät|Fernseher + 2 Handys|Zurück'); if (w < 3) await olVerteilen(w === 2);
})]);
// Laden, Speichern, Namen aendern: nur am Geraet des Gastgebers
const olGastSperre = async f => { if (OL.an && OL.rolle === 'gast') { await olAlertHier(1, ' Das geht nur am Gerät| des Gastgebers.', 1, 'OK'); return; } return f(); };
{ const s = M_Speichern, l = M_Laden, d = M_DateienAendern; M_Speichern = () => olGastSperre(s); M_DateienAendern = () => olGastSperre(async () => { if (OL.an) { await olAlertHier(1, ' Das geht nicht, während ihr| zu zweit online spielt.', 1, 'OK'); return; } return d(); });
  M_Laden = () => olGastSperre(async () => {
    const lief = OL.an && OL.bereit; OL.gespeichert = 0; await l(); if (lief) { if (g.Spielerzahl === 2) await olNeuerStand(); else olAus(); return; }
    if (!OL.an && OL.gespeichert && g.Spielerzahl === 2 && await olAlertHier(2, ' Dieses Spiel lief an| zwei Geräten.| |Wieder so weiterspielen ?', 1, 'Ja|Nein') === 1) await olVerteilen(OL.gespeichert === 2);
  }); }
// Das Hauptprogramm fragt zuerst "Neustart oder Laden"; mit einem Einladungslink geht es direkt in den Raum
const olRaumLink = (/raum=([A-Za-z0-9]{6})/.exec(location.hash) || [])[1];
if (olRaumLink) { const alt = ALERT; ALERT = async function (t, msg, d, kn) { if (/Neustart\|Laden/.test(kn)) { ALERT = alt; OL.link = olRaumLink.toUpperCase(); return 3; } return alt(t, msg, d, kn); }; const s = olStart; olStart = () => s(OL.link); }

// ---------- Takt ----------
setInterval(() => {
  if (!OL.an) return; if (OL.weg && !document.hidden) OL.weg.wecken(); if (OL.spaeter && g.AktSpieler === OL.mein) olPaketNehmen(OL.spaeter); olPaketPruefen(); olTitel(); olWartefenster(); if (OL.rolle === 'host') olStarten();
  if (OL.rolle === 'gast' && !OL.bereit && OL.kanal) olDa(1);
  // Fernseher: beide Aufstellungen zeigen, solange die Handys arbeiten
  if (OL.tv && !OL.mein && OL.bereit && !OL.laeuft && !OL.verdeckt) {
    const M = [olManagerBild(1), olManagerBild(2)], st = JSON.stringify([M, OL.fertig, olDa(1), olDa(2)]);
    if (!OL.fenster) { OL.fenster = olFenster(`${g.Spieltag}. Spieltag`, b => { b.classList.add('aufst', 'zwb'); if (!olDa(1) || !olDa(2)) olRaumInhalt(b);
      [1, 2].forEach(m => { const x = olManagerBild(m), k = HE('div', 'zwm' + (OL.fertig[m] ? ' fertig' : '')), z = HE('div', 'zwk'); z.append(HE('b', '', `${x.name} · ${x.verein}`), HE('span', '', `Abwehr ${x.abwehr} · Sturm ${x.sturm} · ${x.n} aufgestellt · ${x.taktik} · ${x.art}`), HE('em', '', OL.fertig[m] ? '✔ Fertig' : olDa(m) ? 'ist dran …' : 'Handy fehlt')); const l = HE('div', 'zwl'); for (const [t, L] of x.teile) { const r = HE('div'); r.append(HE('i', '', t)); for (const s of L) r.append(HE('span', '', s)); l.append(r); } k.append(z, l); if (!olDa(m)) k.append(HK(`Ohne ${x.name} weiterspielen`, '', () => olFertigSetzen(m, true))); b.append(k); });
      const kn = HE('div', 'knoepfe'); kn.append(HK('Handys trennen', '', () => { olAus(); if (menueWarter) menueWahl(-1); })); b.append(kn); }, 'tv'); OL.fenster.stand = st; } else if (OL.fenster.stand !== st) { OL.fenster.stand = st; OL.fenster.fuellen(); }
  } else if (OL.fenster) { OL.fenster.zu(); OL.fenster = null; }
}, 500);
document.addEventListener('visibilitychange', () => { if (!document.hidden && OL.an && OL.weg) { OL.weg.wecken(); if (OL.kanal) OL.kanal.roh(); else for (const x of Object.values(OL.gaeste)) x.k.roh(); } });
let olWach = null; setInterval(async () => { if (!OL.an || document.hidden || !navigator.wakeLock || (olWach && !olWach.released)) return; try { olWach = await navigator.wakeLock.request('screen'); } catch (e) { /* nicht erlaubt */ } }, 8000);

if (!PARAM.has('test')) spielStarten();
