'use strict';
/* Weltfussball – zu zweit gleichzeitig aufstellen: Fernseher/PC zeigt beide Aufstellungen, jeder Manager bedient sein Handy (handy.html).
   Gekauft und verkauft wird weiter wie gewohnt am Fernseher/PC. */

const ZWEI = { an: false, weg: null, code: '', handys: {}, fertig: [false, false, false], fenster: null, verdeckt: false, stand: '', gezeigt: '', laeuft: false };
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
function zwAus() { ZWEI.an = false; zwZu(); if (ZWEI.weg) { ZWEI.weg.ende(); ZWEI.weg = null; } ZWEI.handys = {}; }

function zwNachricht(p) {
  if (!p || typeof p.v !== 'string' || p.v === 'h') return;
  const h = ZWEI.handys[p.v] || (ZWEI.handys[p.v] = { m: 0, nr: 0, kette: Promise.resolve() });
  h.zeit = Date.now(); if (p.m === 1 || p.m === 2 || p.m === 0) h.m = p.m;
  if (p.y === 'a' && p.nr > h.nr && h.m) { h.nr = p.nr; h.kette = h.kette.then(() => zwAktion(h.m, p)).catch(e => console.error(e)).then(() => zwSenden(true)); }
  else zwSenden(true);
}
// Ein Befehl vom Handy: dieselben Regeln wie beim Antippen im Bild
async function zwAktion(m, p) {
  if (!zwBereit()) return;
  if (p.art === 'fertig') { ZWEI.fertig[m] = !!p.an; return; }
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
let zwLetzt = 0;
function zwSenden(sofort) {
  if (!ZWEI.weg || g.Spielerzahl !== 2 || !g.Spieltag) return;
  const ids = Object.keys(ZWEI.handys).filter(id => Date.now() - ZWEI.handys[id].zeit < 30000); if (!ids.length) return;
  const stand = { y: 's', frei: zwBereit(), tag: g.Spieltag, m: [zwManager(1), zwManager(2)] }, text = JSON.stringify(stand);
  if (!sofort && text === ZWEI.stand && Date.now() - zwLetzt < 3000) return;
  ZWEI.stand = text; zwLetzt = Date.now();
  for (const id of ids) ZWEI.weg.sende(id, Object.assign({ quittung: ZWEI.handys[id].nr }, stand));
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
  ZWEI.laeuft = true; zwZu(); ZWEI.fertig = [false, false, false];
  const idle = () => new Promise(r => { const t = setInterval(() => { if (menueWarter && $('dialog').style.display !== 'flex') { clearInterval(t); r(); } }, 100); });
  try {
    g.AktSpieler = 1; menueWahl(57); await idle();
    if (g.AktSpieler === 2) { menueWahl(57); await idle(); }
  } finally { ZWEI.laeuft = false; }
}
const zwKnopf = HK('📱 Aufstellen mit Handys', '', async () => { await zwOeffnen(); }); zwKnopf.id = 'zwknopf'; document.body.append(zwKnopf);
setInterval(() => {
  if (!ZWEI.an) { zwKnopf.style.display = 'none'; return; }
  const bereit = zwBereit() && g.AktSpieler === 1 && !ZWEI.laeuft && !document.querySelector('.vollfenster:not(.zw)');
  if (ZWEI.gezeigt !== g.Spieltag + '/' + g.Saison[1]) { ZWEI.gezeigt = g.Spieltag + '/' + g.Saison[1]; ZWEI.verdeckt = false; ZWEI.fertig = [false, false, false]; }
  if (bereit && ZWEI.fertig[1] && ZWEI.fertig[2]) { zwSpieltag(); return; }
  if (bereit && !ZWEI.verdeckt && ZWEI.weg) zwZeigen(); else if (ZWEI.fenster) zwZu();
  zwKnopf.style.display = bereit && ZWEI.verdeckt ? 'block' : 'none';
  zwSenden(false);
}, 500);

// Bei einem neuen Spiel zu zweit fragen; im Menue EXTRAS jederzeit umstellbar
const zwNeu = NEUES_SPIEL;
NEUES_SPIEL = async function () {
  await zwNeu(); zwAus();
  if (g.Spielerzahl === 2 && await ALERT(2, ' Wie wollt ihr aufstellen ?| |Nacheinander wie früher oder| gleichzeitig mit zwei Handys ?', 1, 'Nacheinander|Gleichzeitig') === 2) await zwOeffnen();
};
EXTRAS.splice(1, 0, ['Zu zweit: Aufstellen mit 2 Handys', nurBereit(async () => { if (g.Spielerzahl !== 2 || !g.Spieltag) await ALERT(1, ' Das geht nur in einem Spiel mit zwei Managern.', 1, 'OK'); else if (ZWEI.an && await ALERT(2, ' Die Handys sind eingeschaltet.| Wieder nacheinander aufstellen ?', 2, 'Ja|Nein') === 1) zwAus(); else await zwOeffnen(); })]);
