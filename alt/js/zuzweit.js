'use strict';
/* Weltfussball – zu zweit mit zwei Handys (handy.html): beide stellen gleichzeitig auf, und alles Uebrige laesst sich vom Handy aus steuern.
   Fernseher/PC rechnet und zeigt synchron mit an. */

const ZWEI = { chef: '', vorher: 0, vtag: '', bn: Date.now(), bild2: '', ov: null, ovn: 0, an: false, weg: null, code: '', handys: {}, fertig: [false, false, false], fenster: null, verdeckt: false, stand: '', gezeigt: '', laeuft: false };
const ZW_WEBSEITE = 'https://slayercheffe.github.io/Weltfussball-Webseite/alt/';
const zwAdresse = () => (/^https:/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname) ? location.href.split(/[?#]/)[0].replace(/[^/]*$/, '') : ZW_WEBSEITE) + 'handy.html#' + ZWEI.code;
const zwDa = m => Object.values(ZWEI.handys).some(h => h.m === m && Date.now() - h.zeit < 12000);
const zwBereit = () => !!menueWarter && g.Spielerzahl === 2 && g.Spieltag >= 1 && $('dialog').style.display !== 'flex';

async function zwOeffnen() {
  ZWEI.an = true; ZWEI.verdeckt = false;
  if (ZWEI.weg) return;
  ZWEI.code = sessionStorage.getItem('wf-zw') || WFRelais.code(); sessionStorage.setItem('wf-zw', ZWEI.code);
  ZWEI.weg = await WFRelais.weg(ZWEI.code, 'h', zwNachricht, () => {});
}
function zwAus() { ZWEI.an = false; zwZu(); if (ZWEI.weg) { ZWEI.weg.ende(); ZWEI.weg = null; } ZWEI.handys = {}; ZWEI.chef = ''; }

function zwNachricht(p) {
  if (!p || typeof p.v !== 'string' || p.v === 'h') return;
  const h = ZWEI.handys[p.v] || (ZWEI.handys[p.v] = { m: 0, nr: 0, kette: Promise.resolve() });
  h.zeit = Date.now(); if (p.m === 1 || p.m === 2 || p.m === 0) h.m = p.m; if (p.y === 'hallo') h.bn = p.bn || 0;
  if (p.y === 'a' && p.nr > h.nr && h.m) {
    h.nr = p.nr;
    if (p.art === 'spieler' || p.art === 'taktik' || p.art === 'spielweise' || p.art === 'fertig' || p.art === 'steuern') h.kette = h.kette.then(() => zwAktion(h.m, p, p.v)).catch(e => console.error(e)).then(() => zwSenden(true));
    else { zwBedienen(p.v, p); setTimeout(() => zwSenden(true), 250); }   // nicht anstellen: ein Befehl kann auf den naechsten Tipp warten
  } else zwSenden(false);
}
const zwFrei = id => !ZWEI.chef || ZWEI.chef === id || !ZWEI.handys[ZWEI.chef] || Date.now() - ZWEI.handys[ZWEI.chef].zeit > 15000;
function zwNeuzeichnen() { if (menueWarter && $('dialog').style.display !== 'flex') menueWahl(-1); }
function zwLoslassen() {
  if (!ZWEI.chef) return; ZWEI.chef = '';
  if (ZWEI.vorher && ZWEI.vtag === g.Spieltag + '/' + g.Saison[1] && g.AktSpieler !== ZWEI.vorher && menueWarter) { g.AktSpieler = ZWEI.vorher; zwNeuzeichnen(); }
  ZWEI.vorher = 0;
}
// alles ausser Aufstellung: Tippen, Menue, Fenster, Eingaben
function zwBedienen(id, p) {
  if (!zwFrei(id)) return;
  if (p.art === 'tipp' && !(ZWEI.ov && ZWEI.ov.isConnected && getComputedStyle(ZWEI.ov).display !== 'none')) { mausDruck(p.x, p.y, p.k === 2 ? 2 : 1); setTimeout(() => { maus.k = 0; }, 60); }
  else if (p.art === 'zurueck') $('zurueck').click();
  else if (p.art === 'menue') { if (p.mp !== 57) menueWahl(p.mp); }
  else if (p.art === 'extra') { const e = EXTRAS.find(x => x[0] === p.t); if (e && menueWarter) e[1](); }
  else if (p.art === 'eile') { const k = $(p.ende ? 'eileende' : 'eileschnell'); if (k) k.click(); }
  else if ((p.art === 'klick' || p.art === 'wert') && ZWEI.ov && p.ovn === ZWEI.ovn && ZWEI.ov.isConnected) {
    const e = ZWEI.ov.querySelectorAll('*')[p.i]; if (!e) return;
    if (p.art === 'klick') e.click(); else { e.value = p.w; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }
  } else if (p.art === 'eingabe') { const i = document.querySelector('input.eingabe'), ok = document.querySelector('button.eingabeok'); if (i && ok) { i.value = String(p.w).slice(0, i.maxLength); ok.click(); } }
}
// Was gerade auf dem Fernseher zu sehen und zu bedienen ist
let zwKlein = null;
function zwSchirm() {
  const c = $('flaeche'); if (!zwKlein) zwKlein = document.createElement('canvas'); zwKlein.width = 800; zwKlein.height = Math.round(800 * c.height / c.width);
  zwKlein.getContext('2d').drawImage(c, 0, 0, zwKlein.width, zwKlein.height);
  const fenster = [...document.querySelectorAll('.vollfenster:not(.zw)')].pop(), ov = $('dialog').style.display === 'flex' ? $('dialog') : fenster || null;
  if (ov !== ZWEI.ov) { ZWEI.ov = ov; ZWEI.ovn++; }
  let html = null;
  if (ov) { const k = ov.cloneNode(true), alt = ov.querySelectorAll('*'); k.querySelectorAll('*').forEach((e, i) => { e.setAttribute('data-z', i); if (e.tagName === 'INPUT') e.setAttribute('value', alt[i].value); if (e.tagName === 'OPTION') { if (alt[i].selected) e.setAttribute('selected', ''); else e.removeAttribute('selected'); } const weg = e.style.display === 'none'; e.removeAttribute('style'); if (weg) e.style.display = 'none'; }); html = k.innerHTML; }
  let menue = null;
  if (!ov && (menueWarter || menueFrei)) {
    menue = []; let neu = true, gruppe = null; const a = g.A1c00$;
    for (let i = 1; i < a.length; i++) { if (a[i] === '') { neu = true; continue; } if (neu) { gruppe = [/^(\S )+\S$/.test(a[i].trim()) ? a[i].replace(/ /g, '') : a[i].trim(), []]; menue.push(gruppe); neu = false; } else if (i - 1 !== 57) gruppe[1].push([i - 1, a[i].trim()]); }
    menue = menue.filter(x => x[1].length);
    if (menueWarter) menue.push(['EXTRAS', EXTRAS.filter(e => !/Datei|Auswahl|Alte/.test(e[0])).map(e => [e[0], e[0]])]);
  }
  const ein = document.querySelector('input.eingabe');
  return { bild: zwKlein.toDataURL('image/jpeg', .5), mass: [BR, HO], html, ovn: ZWEI.ovn, menue, eile: document.body.classList.contains('spieltag') && !document.body.classList.contains('wartet'), eingabe: ein ? { wert: ein.value, max: ein.maxLength } : null };
}
// Ein Befehl vom Handy: dieselben Regeln wie beim Antippen im Bild
async function zwAktion(m, p, id) {
  if (p.art === 'fertig') { ZWEI.fertig[m] = !!p.an; if (ZWEI.chef === id) zwLoslassen(); return; }
  if (p.art === 'steuern') {
    if (!p.an) { if (ZWEI.chef === id) zwLoslassen(); return; }
    if (!zwFrei(id) || ZWEI.laeuft) return; ZWEI.fertig[m] = false; if (!ZWEI.chef) { ZWEI.vorher = g.AktSpieler; ZWEI.vtag = g.Spieltag + '/' + g.Saison[1]; } ZWEI.chef = id;
    if (menueWarter && g.Spielerzahl === 2 && g.AktSpieler !== m && $('dialog').style.display !== 'flex') { g.AktSpieler = m; zwNeuzeichnen(); }
    return;
  }
  if (!zwBereit() || ZWEI.chef) return;
  const alt = g.AktSpieler; ZWEI.fertig[m] = false;
  try {
    g.AktSpieler = m;
    if (p.art === 'spieler' && TEILE.some(t => t[1] === p.feld)) {
      const anzahl = TEILE.find(t => t[1] === p.feld)[2], x = g[p.feld][m][p.i];
      if (!(p.i >= 1 && p.i <= g[anzahl][m]) || !x) return;
      if (!p.an) x[2] = 0; else if (x[7] < 1 && x[3] !== 0) x[2] = 1;
    } else if (p.art === 'taktik') { const L = ['Normal', 'Offensiv', 'Defensiv']; g.Taktik$[m] = L[(L.indexOf(g.Taktik$[m]) + 1) % 3]; }
    else if (p.art === 'spielweise') { g.Spielweise[m] = (g.Spielweise[m] + 1) % 3; g.SpielweiseT$[m] = ['Technisch  ', 'Kämpferisch', 'Hart       '][g.Spielweise[m]]; }
    else return;
    await MANNSCHAFTSSTAERKE();
  } finally { g.AktSpieler = alt; }
}
function zwManager(m) {
  const l = g.LigaVon[m], n = g.NrVon[m], spieler = [];
  TEILE.forEach(([, feld, anzahl, namen], t) => { for (let i = 1; i <= g[anzahl][m]; i++) { const x = g[feld][m][i]; if (x[1] < 1) continue; spieler.push([t, i, g[namen][m][i].trim(), x[1], t ? x[13] : null, x[2] === 1 ? 'an' : x[7] >= 1 ? 'gesperrt' : x[3] === 0 ? 'ohne' : '']); } });
  return { name: g.ManagerName$[m].trim(), verein: g.VereinName$[l][n].trim(), abwehr: g.Abwehr[l][n], sturm: g.Sturm[l][n], n: spieler.filter(s => s[5] === 'an').length, taktik: g.Taktik$[m], spielweise: (g.SpielweiseT$[m] || '').trim(), fertig: ZWEI.fertig[m], spieler };
}
let zwLetzt = 0, zwBildZeit = 0;
function zwSenden(sofort) {
  if (!ZWEI.weg) return;
  const ids = Object.keys(ZWEI.handys).filter(id => Date.now() - ZWEI.handys[id].zeit < 30000); if (!ids.length) return;
  const spiel = g.Spielerzahl === 2 && g.Spieltag >= 1;
  const stand = { y: 's', frei: zwBereit() && !ZWEI.chef, ruhig: zwBereit(), laeuft: !menueWarter || $('dialog').style.display === 'flex', chef: ZWEI.chef, tag: g.Spieltag, m: spiel ? [zwManager(1), zwManager(2)] : null }, text = JSON.stringify(stand);
  if (sofort || text !== ZWEI.stand || Date.now() - zwLetzt >= 3000) { ZWEI.stand = text; zwLetzt = Date.now(); for (const id of ids) ZWEI.weg.sende(id, Object.assign({ quittung: ZWEI.handys[id].nr }, stand)); }
  if (document.body.classList.contains('spieltag') && !document.body.classList.contains('wartet') && $('dialog').style.display !== 'flex' && Date.now() - zwBildZeit < 900) return;   // waehrend des Spiels hoechstens ein Bild je Sekunde
  const b = zwSchirm(), t = JSON.stringify(b);
  if (t !== ZWEI.bild2) { ZWEI.bild2 = t; ZWEI.bn++; zwBildZeit = Date.now(); for (const id of ids) ZWEI.weg.sende(id, Object.assign({ y: 'b', bn: ZWEI.bn }, b)); }
  else if (Date.now() - zwBildZeit > 2000) for (const id of ids) if (ZWEI.handys[id].bn !== ZWEI.bn) { zwBildZeit = Date.now(); ZWEI.weg.sende(id, Object.assign({ y: 'b', bn: ZWEI.bn }, b)); }
}

// ---------- Fenster am Fernseher: beide Aufstellungen untereinander ----------
function zwZu() { if (ZWEI.fenster) { ZWEI.fenster.remove(); ZWEI.fenster = null; ZWEI.bild = ''; } }
function zwZeigen() {
  const M = [zwManager(1), zwManager(2)], da = [zwDa(1), zwDa(2)], bild = JSON.stringify([M, da, ZWEI.code]);
  if (ZWEI.fenster && bild === ZWEI.bild) return;
  zwZu(); ZWEI.bild = bild;
  const f = HE('div', 'vollfenster gross zw'), b = HE('div', 'meldung markt aufst zwb'); f.append(b);
  const kopf = HE('div', 'kopf'); kopf.append(HE('span', '', `Aufstellen – ${g.Spieltag}. Spieltag`), HK('Hier weiter verwalten', 'vor', () => { ZWEI.verdeckt = true; zwZu(); }));
  b.append(kopf);
  if (!da[0] || !da[1]) {
    const q = HE('div', 'zwqr'), bild2 = HE('div'); bild2.innerHTML = window.WFqr(zwAdresse(), 180);
    const t = HE('div'); t.append(HE('b', '', 'Jeder scannt den Code mit der Handykamera.'), HE('p', '', 'Raumcode ' + ZWEI.code)); q.append(bild2, t); b.append(q);
  }
  M.forEach((x, i) => {
    const k = HE('div', 'zwm' + (x.fertig ? ' fertig' : '')); const z = HE('div', 'zwk');
    z.append(HE('b', '', `${x.name} · ${x.verein}`), HE('span', '', `Abwehr ${x.abwehr} · Sturm ${x.sturm} · ${x.n} aufgestellt · ${x.taktik} · ${x.spielweise}`), HE('em', '', x.fertig ? '✔ Fertig' : da[i] ? 'stellt auf …' : 'Handy fehlt'));
    const l = HE('div', 'zwl');
    TEILE.forEach(([titel], t) => { const r = HE('div'); r.append(HE('i', '', titel)); for (const s of x.spieler) if (s[0] === t && s[5] === 'an') r.append(HE('span', '', `${s[2]} ${s[3]}`)); l.append(r); });
    k.append(z, l); b.append(k);
  });
  const kn = HE('div', 'knoepfe'); kn.append(HK('Ohne Handys weiter: Spieltag starten', '', () => { ZWEI.fertig = [false, true, true]; }), HK('Handys trennen', '', zwAus)); b.append(kn);
  ZWEI.fenster = f; document.body.append(f);
}
async function zwSpieltag() {
  ZWEI.laeuft = true; ZWEI.chef = ''; zwZu(); ZWEI.fertig = [false, false, false];
  const idle = () => new Promise(r => { const t = setInterval(() => { if (menueWarter && $('dialog').style.display !== 'flex') { clearInterval(t); r(); } }, 100); });
  try {
    g.AktSpieler = 1; menueWahl(57); await idle();
    if (g.AktSpieler === 2) { menueWahl(57); await idle(); }
  } finally { ZWEI.laeuft = false; }
}
const zwKnopf = HK('📱 Aufstellen mit Handys', '', async () => { await zwOeffnen(); }); zwKnopf.id = 'zwknopf'; document.body.append(zwKnopf);
setInterval(() => {
  if (!ZWEI.an) { zwKnopf.style.display = 'none'; return; }
  if (ZWEI.chef && (!ZWEI.handys[ZWEI.chef] || Date.now() - ZWEI.handys[ZWEI.chef].zeit > 15000)) zwLoslassen();
  const bereit = zwBereit() && !ZWEI.chef && !ZWEI.laeuft && !document.querySelector('.vollfenster:not(.zw)');
  if (ZWEI.gezeigt !== g.Spieltag + '/' + g.Saison[1]) { ZWEI.gezeigt = g.Spieltag + '/' + g.Saison[1]; ZWEI.verdeckt = false; ZWEI.fertig = [false, false, false]; }
  if (bereit && ZWEI.fertig[1] && ZWEI.fertig[2]) { zwSpieltag(); return; }
  if (bereit && !ZWEI.verdeckt && ZWEI.weg) zwZeigen(); else if (ZWEI.fenster) zwZu();
  zwKnopf.style.display = bereit && ZWEI.verdeckt ? 'block' : 'none';
  zwSenden(false);
}, 500);

// Bei einem neuen Spiel zu zweit fragen; im Menue EXTRAS jederzeit umstellbar
const zwNeu = NEUES_SPIEL;
NEUES_SPIEL = async function () {
  await zwNeu(); if (g.Spielerzahl !== 2) zwAus();
  if (g.Spielerzahl === 2 && !ZWEI.an && await ALERT(2, ' Wie wollt ihr aufstellen ?| |Nacheinander wie früher oder| gleichzeitig mit zwei Handys ?', 1, 'Nacheinander|Gleichzeitig') === 2) await zwOeffnen();
};
EXTRAS.splice(1, 0, ['Zu zweit: Aufstellen mit 2 Handys', nurBereit(async () => { if (g.Spielerzahl !== 2 || !g.Spieltag) await ALERT(1, ' Das geht nur in einem Spiel mit zwei Managern.', 1, 'OK'); else if (ZWEI.an && await ALERT(2, ' Die Handys sind eingeschaltet.| Wieder nacheinander aufstellen ?', 2, 'Ja|Nein') === 1) zwAus(); else await zwOeffnen(); })]);
const zwWeiter = M_Weiter;
M_Weiter = async function () { if (ZWEI.chef && !ZWEI.laeuft) { await ALERT(1, ' Den Spieltag starten beide| mit Fertig bei der Aufstellung.', 1, 'OK'); return; } return zwWeiter(); };
