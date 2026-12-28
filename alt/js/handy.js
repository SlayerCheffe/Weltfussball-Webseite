'use strict';
/* Weltfussball – grosse Aufstellung (dicke Finger) und Ein-Hand-Modus fuer das Handy im Hochformat.
   Die Fenster liegen ueber den Bildern des Originals und aendern dieselben Daten wie ein Klick im Bild. */

const HANDY = { aufstellung: false, markt: false, gegner: null, offen: false, weg: false, gezeigt: false };
const hochkant = () => innerHeight > innerWidth;
const einhand = () => !!ANSICHT.einhand && hochkant() && !OL.laeuft;
const HE = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const HK = (text, cls, tun) => { const k = HE('button', cls, text); k.type = 'button'; k.onclick = tun; return k; };

// ---------- Werte des Gegners beim Zeichnen des Aufstellungsbildes mitlesen ----------
const gegnerOriginal = P4_3F70;
P4_3F70 = async function () {
  const alt = T.texte; T.texte = [];
  try { await gegnerOriginal(); } finally {
    const L = T.texte; T.texte = alt;
    const bei = (x, y) => { for (let i = L.length - 1; i >= 0; i--) if (Math.abs(L[i][0] - x) < 2 && Math.abs(L[i][1] - y) < 2) return L[i][2].trim(); return ''; };
    const namen = L.filter(t => Math.abs(t[1] - 115) < 2).map(t => t[2].trim()).filter(n => n && n !== ':');
    if (namen.length >= 2) HANDY.gegner = { namen, abwehr: [bei(680, 347), bei(1235, 347)], sturm: [bei(680, 407), bei(1235, 407)] };
  }
};

// ---------- Grosse Aufstellung ----------
const TEILE = [['Torhüter', 'Torhueter', 'A1830', 'A1db0$'], ['Abwehr', 'Verteidiger', 'A1840', 'A1dc0$'], ['Mittelfeld', 'Mittelfeld', 'A1870', 'A1dd0$'], ['Sturm', 'Stuermer', 'A1880', 'A1de0$']];
async function neuZeichnen() { await MANNSCHAFTSSTAERKE(); await P4_312C(); await P4_35D4(); await SCHRIFT(0, 700, 0, 22, 0, 1); }
async function spielerAntippen(feld, i) {
  const x = g[feld][g.AktSpieler][i];
  if (x[2] === 1) x[2] = 0;
  else if (x[7] >= 1) { await ALERT(1, ' Der Spieler ist noch gesperrt.', 1, 'OK'); return; }
  else if (x[3] === 0) { await verlaengern(feld, i); return; }
  else x[2] = 1;
  await neuZeichnen();
}
// Nummer des Spielers, wie sie das Aufstellungsbild des Originals zaehlt, dann die Vertragsfrage des Originals
const NUMMER = { Torhueter: 0, Verteidiger: 3, Mittelfeld: 10, Stuermer: 17 };
async function verlaengern(feld, i) { g.v141c = NUMMER[feld] + i; await P9_3E90(); g.v1544 = 0; }
function verlaengernFuellen(b) {
  const m = g.AktSpieler, rolle = b.querySelector('.liste'), oben = rolle ? rolle.scrollTop : 0; b.textContent = '';
  const kopf = HE('div', 'kopf'); kopf.append(HE('span', '', 'Vertrag verlängern'), HK('Schließen', 'vor', () => { aufstellungZu(); mausDruck(700, 450, 2); setTimeout(() => { maus.k = 0; }, 30); }));
  const liste = HE('div', 'liste');
  for (const [titel, feld, anzahl, namen] of TEILE) {
    liste.append(HE('h3', '', titel));
    for (let i = 1; i <= g[anzahl][m]; i++) {
      const x = g[feld][m][i]; if (x[1] < 1) continue;
      const offen = x[3] === 0;
      const k = HK('', 'spieler ' + (offen ? 'ohne' : 'gesperrt'), async () => { if (!offen) return; await verlaengern(feld, i); verlaengernFuellen(b); });
      k.append(HE('i', '', ''), HE('span', 'name', g[namen][m][i].trim()), HE('small', '', offen ? 'jetzt verlängern' : `Vertrag läuft noch ${x[3]} Spiele`), HE('b', '', String(x[1])));
      liste.append(k);
    }
  }
  b.append(kopf, HE('div', 'hinweis', 'Verlängern geht nur bei abgelaufenem Vertrag.'), liste); liste.scrollTop = oben;
}
async function taktikWeiter() {
  const m = g.AktSpieler, L = ['Normal', 'Offensiv', 'Defensiv']; g.Taktik$[m] = L[(L.indexOf(g.Taktik$[m]) + 1) % 3];
  await SCHRIFT(0, 700, 0, 22, 0, 1); COLOR(g.FarbeDunkelrot); TEXT(995, 36, '         '); TEXT(995, 36, g.Taktik$[m]); COLOR(0); await neuZeichnen();
}
async function spielweiseWeiter() {
  const m = g.AktSpieler; g.Spielweise[m] = (g.Spielweise[m] + 1) % 3; g.SpielweiseT$[m] = ['Technisch  ', 'Kämpferisch', 'Hart       '][g.Spielweise[m]];
  await SCHRIFT(0, 700, 0, 22, 0, 1); COLOR([g.FarbeBlau, g.FarbeDunkelrot, g.FarbeRot][g.Spielweise[m]]); TEXT(1250, 35, '           '); TEXT(1250, 35, g.SpielweiseT$[m]); COLOR(0); await neuZeichnen();
}
function aufstellungFuellen(b) {
  if (HANDY.verlaengern) return verlaengernFuellen(b);
  const m = g.AktSpieler, l = g.LigaVon[m], n = g.NrVon[m], G = HANDY.gegner;
  const rolle = b.querySelector('.liste'), oben = rolle ? rolle.scrollTop : 0; b.textContent = '';
  const kopf = HE('div', 'kopf'); kopf.append(HE('span', '', `${g.AnzahlAufgestellt[m]} Spieler aufgestellt`), HK('Fertig', 'vor', () => aufstellungZu()));
  const staerke = HE('div', 'staerken');
  const eigen = g.VereinName$[l][n].trim();
  const spalte = i => { const d = HE('div'); d.append(HE('b', '', G.namen[i]), HE('span', '', `Abwehr ${G.namen[i] === eigen ? g.Abwehr[l][n] : G.abwehr[i]} · Sturm ${G.namen[i] === eigen ? g.Sturm[l][n] : G.sturm[i]}`)); return d; };
  if (G && G.namen.includes(eigen)) staerke.append(spalte(0), spalte(1));
  else { const d = HE('div'); d.append(HE('b', '', eigen), HE('span', '', `Abwehr ${g.Abwehr[l][n]} · Sturm ${g.Sturm[l][n]}`)); staerke.append(d); }
  const wahl = HE('div', 'optionen');
  wahl.append(HK('Taktik: ' + g.Taktik$[m], '', async () => { await taktikWeiter(); aufstellungFuellen(b); }), HK('Spielweise: ' + g.SpielweiseT$[m].trim(), '', async () => { await spielweiseWeiter(); aufstellungFuellen(b); }));
  const liste = HE('div', 'liste');
  for (const [titel, feld, anzahl, namen] of TEILE) {
    liste.append(HE('h3', '', titel));
    for (let i = 1; i <= g[anzahl][m]; i++) {
      const x = g[feld][m][i]; if (x[1] < 1) continue;
      const zustand = x[2] === 1 ? 'an' : x[7] >= 1 ? 'gesperrt' : x[3] === 0 ? 'ohne' : '';
      const k = HK('', 'spieler ' + zustand, async () => { await spielerAntippen(feld, i); aufstellungFuellen(b); });
      const kraft = feld === 'Torhueter' ? '' : `Kraft ${x[13]} · Technik ${x[12]}`;
      k.append(HE('i', '', x[2] === 1 ? '✔' : ''), HE('span', 'name', g[namen][m][i].trim()), HE('small', '', zustand === 'gesperrt' ? 'gesperrt' : zustand === 'ohne' ? 'ohne Vertrag' : kraft), HE('b', '', String(x[1])));
      liste.append(k);
    }
  }
  b.append(kopf, staerke, wahl, liste); liste.scrollTop = oben;
}
let aufstellungFenster = null;
function aufstellungZu() { HANDY.weg = true; if (aufstellungFenster) { aufstellungFenster.remove(); aufstellungFenster = null; } }
async function aufstellungZeigen() {
  if (aufstellungFenster) return;
  await MANNSCHAFTSSTAERKE();
  aufstellungFenster = HE('div', 'vollfenster gross'); const b = HE('div', 'meldung markt aufst'); aufstellungFenster.append(b); document.body.append(aufstellungFenster); aufstellungFuellen(b);
}
const aufstellungOriginal = M_Aufstellung_Verkauf_Vertrag;
M_Aufstellung_Verkauf_Vertrag = async function () {
  HANDY.felder = [[0, 0, 1422, 60], [0, 60, 500, 836], [500, 460, 1422, 836]]; HANDY.aufstellung = !g.v136c && !g.v1368; HANDY.verlaengern = g.v136c === 1 && !g.v1368; HANDY.weg = false;
  try { await aufstellungOriginal(); } finally { HANDY.felder = null; HANDY.aufstellung = false; HANDY.verlaengern = false; aufstellungZu(); HANDY.gezeigt = false; }
};

// ---------- Transferliste untereinander (Klassisch / Nationalspieler), nur im Ein-Hand-Modus ----------
let marktFenster = null, marktStand = '';
const marktOriginal = M_Transfermarkt;
M_Transfermarkt = async function () {
  HANDY.markt = g.Wahl >= 1 && g.Wahl <= 5 && !(istReal() && g.Wahl <= 4); const wahl = g.Wahl;
  HANDY.wahl = wahl;
  try { await marktOriginal(); } finally { HANDY.markt = false; marktZu(); }
};
function marktZu() { if (marktFenster) { marktFenster.remove(); marktFenster = null; marktStand = ''; } }
function marktZeigen() {
  const von = (HANDY.wahl - 1) * 30, m = g.AktSpieler, stand = [HANDY.wahl, g.Kapital[m], g.A1a00.slice(von + 1, von + 31).join('')].join('|');
  if (marktFenster && stand === marktStand) return;
  const rollePos = marktFenster ? marktFenster.querySelector('.liste').scrollTop : 0; marktZu(); marktStand = stand;
  marktFenster = HE('div', 'vollfenster gross'); const b = HE('div', 'meldung markt aufst'); const kopf = HE('div', 'kopf');
  kopf.append(HE('span', '', ['Torhüter', 'Verteidiger', 'Mittelfeld', 'Stürmer', 'Trainer'][HANDY.wahl - 1]), HK('Schließen', 'vor', () => { marktZu(); mausDruck(700, 450, 2); setTimeout(() => { maus.k = 0; }, 30); }));
  const liste = HE('div', 'liste');
  for (let i = 1; i <= 30; i++) {
    const k = von + i; if (!g.A1cb0$[k] || !g.A1cb0$[k].trim()) continue;
    const weg = g.A1a00[k] >= 1, s = g.A17b0[k];
    const z = HK('', 'spieler' + (weg ? ' gesperrt' : ''), () => { const x = i <= 15 ? 400 : 1000, y = 172 + 31 * ((i - 1) % 15); marktZu(); mausDruck(x, y, 1); setTimeout(() => { maus.k = 0; }, 30); });
    z.append(HE('span', 'name', g.A1cb0$[k].trim()), HE('small', '', weg ? 'verkauft' : rEuro(s * s * s * 100000)), HE('b', '', String(s)));
    liste.append(z);
  }
  b.append(kopf, HE('div', 'hinweis', 'Kapital ' + rEuro(g.Kapital[m])), liste); marktFenster.append(b); document.body.append(marktFenster); liste.scrollTop = rollePos;
}

// ---------- Stadion, Kredit, Bandenwerbung im Ein-Hand-Modus ----------
// Die grossen Knoepfe klicken dieselben Stellen wie im Originalbild an, damit alle Regeln und Rueckfragen gleich bleiben.
let seite = null, seiteFenster = null, seiteStand = '';
function seiteZu() { if (seiteFenster) { seiteFenster.remove(); seiteFenster = null; seiteStand = ''; } }
function seiteKlick(x, y, k = 1) { if (!maus.warter) return false; seiteZu(); mausDruck(x, y, k); setTimeout(() => { maus.k = 0; }, 30); return true; }
const zahl = n => Math.round(n).toLocaleString('de-DE');
const SEITEN = {
  stadion: {
    titel: 'Stadion umbauen',
    stand: () => [g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]], g.Kapital[g.AktSpieler], g.v13a0, g.v13f0, g.v140c],
    bauen(liste, zeile, knopf) {
      const gross = g.Stadion[g.LigaVon[g.AktSpieler]][g.NrVon[g.AktSpieler]], art = g.v13a0;
      zeile('Stadiongröße', zahl(gross) + ' Zuschauer'); zeile('Kapital', rEuro(g.Kapital[g.AktSpieler])); zeile('Höchstens', '220.000 Zuschauer');
      knopf(`Vergrößern (je 1.000: ${rEuro(g.v1480)})`, art === 1 ? 'an' : '', gross < 220000, () => seiteKlick(1095, 275));
      knopf('Verkleinern (je 1.000: ' + rEuro(100000) + ')', art === 2 ? 'an' : '', true, () => seiteKlick(1095, 420));
      zeile(art === 2 ? 'Verkleinern um' : 'Vergrößern um', zahl(g.v13f0) + ' Zuschauer'); zeile('Kosten', rEuro(g.v140c));
      knopf('+ 1.000 Zuschauer', 'gross', art === 1 || art === 2, () => seiteKlick(600, 450));
      knopf(art === 2 ? 'Jetzt verkleinern' : 'Jetzt bauen', 'vor', g.v13f0 > 0, () => seiteKlick(700, 450, 2));
      if (g.v13f0 > 0) knopf('Menge auf 0 setzen', '', true, () => seiteKlick(1095, art === 2 ? 420 : 275));
    },
    async schliessen() {   // erst die Menge zuruecksetzen, sonst fragt das Spiel nach dem Bauen
      if (g.v13f0 > 0) { if (!seiteKlick(1095, g.v13a0 === 2 ? 420 : 275)) return; for (let i = 0; i < 200 && !maus.warter; i++) await new Promise(f => setTimeout(f, 30)); }
      seiteKlick(700, 450, 2);
    },
  },
  kredit: {
    titel: 'Sparkasse',
    stand: () => [g.Kapital[g.AktSpieler], g.Schulden[g.AktSpieler], g.v1438],
    bauen(liste, zeile, knopf) {
      const m = g.AktSpieler;
      zeile('Kapital', rEuro(g.Kapital[m])); zeile('Schulden', rEuro(g.Schulden[m])); zeile('Kredit-Höhe', rEuro(g.v1438));
      knopf('Maximaler Kredit', 'gross', g.v1438 - g.Schulden[m] >= 1, () => seiteKlick(320, 400));
      knopf('Maximal tilgen', 'gross', g.Schulden[m] >= 1 && g.Kapital[m] >= 1, () => seiteKlick(320, 480));
      knopf('Umschulden', 'gross', g.Kapital[m] < 0, () => seiteKlick(320, 560));
      knopf('Cheat 100.000.000 €', '', true, () => seiteKlick(270, 70));
      if (g.Schulden[m] >= g.v1438) zeile('Hinweis', 'Mit den Schulden würdest Du keine Lizenz erhalten!');
    },
    schliessen: () => seiteKlick(700, 450, 2),
  },
  banden: {
    titel: 'Bandenwerbung',
    stand: () => [g.Kapital[g.AktSpieler], g.A1b20[g.AktSpieler], g.A1b00.slice(1, 21).join('')],
    bauen(liste, zeile, knopf) {
      zeile('Kapital', rEuro(g.Kapital[g.AktSpieler])); zeile('Angenommen', g.A1b20[g.AktSpieler] + ' von 3');
      for (let i = 1; i <= 20; i++) {
        const frei = g.A1b00[i] === 0, x = i <= 10 ? 400 : 1000, y = 271 + 36 * ((i - 1) % 10);
        knopf(`${g.A1e30$[i].trim()} · ${g.A1b10[i]}.000.000 €${frei ? '' : ' (vergeben)'}`, frei ? '' : 'weg', frei, () => seiteKlick(x, y));
      }
    },
    schliessen: () => seiteKlick(700, 450, 2),
  },
};
function seiteZeigen() {
  const S = SEITEN[seite], stand = [seite, g.AktSpieler, ...S.stand()].join('|');
  if (seiteFenster && stand === seiteStand) return;
  const rollePos = seiteFenster ? seiteFenster.querySelector('.liste').scrollTop : 0; seiteZu(); seiteStand = stand;
  seiteFenster = HE('div', 'vollfenster gross seite'); const b = HE('div', 'meldung markt aufst'); const kopf = HE('div', 'kopf');
  kopf.append(HE('span', '', S.titel), HK('Schließen', 'vor', () => S.schliessen()));
  const liste = HE('div', 'liste');
  const zeile = (name, wert) => { const z = HE('div', 'wert'); z.append(HE('span', '', name), HE('b', '', wert)); liste.append(z); };
  const knopf = (text, cls, geht, tun) => { const k = HK(text, 'wahl ' + cls, tun); k.disabled = !geht; liste.append(k); };
  S.bauen(liste, zeile, knopf);
  b.append(kopf, liste); seiteFenster.append(b); document.body.append(seiteFenster); liste.scrollTop = rollePos;
}
const stadionOriginal = M_Stadion;
M_Stadion = async function () { seite = 'stadion'; try { await stadionOriginal(); } finally { seite = null; seiteZu(); } };
const kreditOriginal = M_Kredit;
M_Kredit = async function () { seite = 'kredit'; try { await kreditOriginal(); } finally { seite = null; seiteZu(); } };
const bandenOriginal = M_BandenWerbung;
M_BandenWerbung = async function () { seite = g.Spieltag >= 3 && g.A1b20[g.AktSpieler] < 3 ? 'banden' : null; try { await bandenOriginal(); } finally { seite = null; seiteZu(); } };

// Jedes Bild mit "Auf geht's ..." ist ein Startbild (neues Spiel wie geladener Spielstand)
const startOriginal = P1_1660;
P1_1660 = async function () { window.WF_STARTBILD = true; return startOriginal(); };

// Neues Spiel von vorne: Ein-Hand ist aus. Ein geladener Spielstand bringt seine eigene Einstellung mit.
const neuesOriginal = NEUES_SPIEL;
NEUES_SPIEL = async function () { if (ANSICHT.einhand) { ANSICHT.einhand = 0; ansichtSetzen(); } return neuesOriginal(); };

// ---------- Menue untereinander ----------
const WF_STAND = 'Version 1.6 · Stand 28.12. 10:43';
const tafel = HE('div'); tafel.id = 'einhandtafel'; document.body.append(tafel);
let tafelOffen = '';
const schoen = t => /^(\S )+\S$/.test(t.trim().replace(/\s+/g, ' ')) ? t.replace(/(\S) (?=\S)/g, '$1').replace(/\s+/g, ' ').trim() : t.trim();
function tafelBauen() {
  tafel.textContent = '';
  const eintraege = [...document.querySelectorAll('#menue .mpunkt')];
  const finde = name => [...document.querySelectorAll('#menue .meintrag')].find(e => e.textContent === name);
  const schnell = HE('div', 'schnell');
  schnell.append(HK('Aufstellung', '', () => finde('Aufstellung').click()), HK(typeof pauseArt === 'function' && pauseArt() ? `Fertig – ${pauseName(pauseArt())}` : 'Fertig – Spieltag', 'vor', () => finde('Weiter').click()));
  tafel.append(schnell);
  for (const kopf of eintraege) {
    const titel = schoen(kopf.querySelector('span').textContent).replace('FERTIG', 'FERTIG'); if (/^F ?E ?R ?T/.test(titel)) continue;
    const block = HE('div', 'block'), auf = tafelOffen === titel;
    block.append(HK((auf ? '▾ ' : '▸ ') + titel, 'titel', () => { tafelOffen = auf ? '' : titel; tafelBauen(); }));
    if (auf) for (const e of kopf.querySelectorAll('.meintrag')) block.append(HK(e.textContent, '', () => e.click()));
    tafel.append(block);
  }
  tafel.append(HE('div', 'standzeile', `${WF_STAND} · Fenster ${innerWidth}×${innerHeight}, Gerät ${screen.width}×${screen.height}`));
}

// ---------- Knopf "Grosse Aufstellung" auf dem Aufstellungsbild ----------
const grossKnopf = HK('🔍 Große Aufstellung', '', () => { HANDY.weg = false; aufstellungZeigen(); }); grossKnopf.id = 'grossknopf'; document.body.append(grossKnopf);
let gebaut = false;
function handyTakt() {
  // Fragefenster im Ein-Hand-Modus auf den ganzen Bildschirm (sonst klein im alten Bild)
  { const d = $('dialog'), soll = einhand() ? document.body : $('buehne'); if (d.parentNode !== soll) soll.append(d); }
  const b = document.body, dialog = $('dialog').style.display === 'flex', andere = !!document.querySelector('.vollfenster:not(.gross)'), wartet = b.classList.contains('wartet');
  if (b.classList.contains('einhand') !== einhand()) { b.classList.toggle('einhand', einhand()); einpassen(); }
  { const o = einhand() && !(typeof OL === 'object' && OL.an); if (b.classList.contains('ohnetitel') !== o) { b.classList.toggle('ohnetitel', o); einpassen(); } }
  grossKnopf.style.display = HANDY.aufstellung && wartet && !aufstellungFenster && !dialog ? 'block' : 'none';
  if (einhand() && (HANDY.aufstellung || HANDY.verlaengern) && wartet && !HANDY.weg && !dialog) aufstellungZeigen();
  if (einhand() && HANDY.markt && wartet && !dialog) marktZeigen(); else if (marktFenster && (dialog || !einhand())) marktZu();
  if (einhand() && seite && wartet && !dialog && !andere) seiteZeigen(); else if (seiteFenster && !einhand()) seiteZu();
  if (seiteFenster) seiteFenster.style.visibility = dialog || andere ? 'hidden' : '';
  if (typeof rBlattZu === 'function' && !einhand() && !dialog) rBlattZu();
  if (HANDY.realMarkt && einhand() && wartet && !dialog) { mausDruck(0, 0, 3); setTimeout(() => { maus.k = 0; }, 30); }
  if (aufstellungFenster) aufstellungFenster.style.visibility = dialog ? 'hidden' : '';
  const tafelDa = einhand() && !OL.replay && !document.querySelector('.online') && !!menueWarter && !dialog && !andere && !aufstellungFenster && !marktFenster && !seiteFenster;
  if (tafelDa && !gebaut) { tafelBauen(); gebaut = true; }
  if (!tafelDa) gebaut = false;
  b.classList.toggle('fenster', dialog || !!document.querySelector('.vollfenster')); { const r = $('rolle'), s = [r.scrollLeft, r.scrollTop, document.querySelector('#rahmen').offsetWidth].join(); if (s === HANDY.rolle) knopfSetzen(); HANDY.rolle = s; }
  tafel.style.display = tafelDa ? 'block' : 'none';
  // Das Spielbild bleibt in einem festen Feld (auch gezoomt), die Liste bekommt den ganzen Rest
  const rahmen = $('rahmen'); let rest = '';
  // Das Startbild ("Es geht los ...") braucht im Ein-Hand-Modus niemand: das Menue bekommt den ganzen Bildschirm
  const ohne = tafelDa && !!window.WF_STARTBILD;
  b.classList.toggle('ohnebild', ohne);
  if (ohne) tafel.style.top = '0px';
  if (tafelDa && !ohne) {
    const feld = Math.ceil((parseFloat(getComputedStyle(rahmen).marginTop) || 0) + innerWidth * $('buehne').offsetHeight / $('buehne').offsetWidth);
    tafel.style.top = Math.min(Math.ceil(rahmen.getBoundingClientRect().bottom), feld) + 'px';
    if (rahmen.offsetWidth > innerWidth + 1) rest = Math.max(0, innerHeight - feld) + 'px';   // gezoomt: auch der untere Teil laesst sich ins Feld schieben
  }
  if (rahmen.style.marginBottom !== rest) rahmen.style.marginBottom = rest;
}
setInterval(handyTakt, 150);

// Vertragswahl beim Kauf: im Ein-Hand-Modus grosse Knoepfe statt der zwei Felder im Bild
const vertragOriginal = P3_7EA2;
P3_7EA2 = async function () {
  if (!einhand()) return vertragOriginal();
  const k = g.v13a0 + g.v13fc;
  const w = await ALERT(2, ` ${g.A1cb0$[k].trim()}, Stärke ${g.A17b0[k]}| Preis ${rEuro(g.A17b0[k] ** 3 * 100000)}| |Gehalt im Jahr:|1 Jahr: ${rEuro(g.v153c)}|2 Jahre: ${rEuro(g.v1540)}`, 3, '1 Jahr|2 Jahre|Zurück');
  g.v1538 = w === 1 ? 30 : w === 2 ? 60 : 0; g.v1354 = 0;
};
