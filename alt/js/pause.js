'use strict';
/* Weltfussball (alte Regeln) – Winterpause nach Spieltag 15 und Sommerpause nach Spieltag 30 (ab Version 1.6)
   Die Pause ist eine Runde ohne eigenes Spiel: keine Aufstellung; "Fertig" zeigt die Auswertung aller Spieler.
   Torhueter bleiben aussen vor (sie haben keine Kraft und keine Technik). Alle Zahlen stehen in PAUSE_PAR.
   Muss vor online.js geladen werden. */
const PAUSE_PAR = {
  winter: 16,                                             // die Winterpause liegt vor diesem Spieltag
  kraft: [[5, 50], [10, 30], [15, 15], [20, 5]],          // Erholung im Winter: [Punkte, Prozent]
  technik: [[0, 50], [5, 25], [10, 15], [15, 7], [20, 3]],   // Technik im Sommer
  verletzt: 2, push: 35,                                  // Prozent je Spieler; Technik fuer den Push-Spieler
};
const PAUSE_TEILE = [['Abwehr', 'Verteidiger', 'A1840', 'A1dc0$'], ['Mittelfeld', 'Mittelfeld', 'A1870', 'A1dd0$'], ['Sturm', 'Stuermer', 'A1880', 'A1de0$']];
function pauseArt() {                                     // 0 = keine, 1 = Winter, 2 = Sommer
  if (!(g.Spielerzahl >= 1) || g.DFBTag === 1 || g.EuropaTag === 1 || g.WeltTag === 1) return 0;
  if (g.Spieltag === PAUSE_PAR.winter && (g.WFWinter | 0) !== g.Saison[1]) return 1;
  return g.Spieltag >= 31 ? 2 : 0;
}
const pauseName = a => a === 1 ? 'Winterpause' : 'Sommerpause';
function pauseWurf(tafel) { let z = RANDOM(100); for (const [wert, p] of tafel) { if (z < p) return wert; z -= p; } return tafel[tafel.length - 1][0]; }
function pauseKader(m) {
  const L = [];
  for (const [teil, f, anz, nm] of PAUSE_TEILE) for (let i = 1; i <= g[anz][m]; i++) { const x = g[f][m][i]; if (x[1] >= 1) L.push({ teil, f, i, x, name: g[nm][m][i].trim(), nm }); }
  return L;
}
// Los je Spieler = sein Technikwert: wer in der Halbserie besser war, hat die etwas groessere Chance
function pauseLos(L) {
  const summe = L.reduce((s, p) => s + Math.max(1, p.x[12]), 0); if (!L.length) return null;
  let z = RANDOM(summe); for (const p of L) { z -= Math.max(1, p.x[12]); if (z < 0) return p; } return L[L.length - 1];
}
function pauseVerletzen(x) {                              // wie im Trainingslager: fehlt beim naechsten Spiel
  x[6] += 1; x[7] = 1; x[2] = 0;
}

// Winter: Kraft, Verletzungen, Push. Liefert die Zeilen der Auswertung.
function pauseWinter(m) {
  const L = pauseKader(m), zeilen = [];
  for (const p of L) { p.alt = p.x[13]; p.x[13] = Math.min(100, p.x[13] + pauseWurf(PAUSE_PAR.kraft)); p.neu = p.x[7] <= 0 && RANDOM(100) < PAUSE_PAR.verletzt; if (p.neu) pauseVerletzen(p.x); }
  const push = pauseLos(L.filter(p => p.x[7] <= 0));
  if (push) { push.x[13] = 100; push.x[12] += PAUSE_PAR.push; zeilen.push(`★ PUSH: ${push.name} – Kraft 100, Technik +${PAUSE_PAR.push} (jetzt ${push.x[12]})`); }
  for (const p of L) zeilen.push(`${p.name} (${p.teil}): Kraft ${p.alt} → ${p.x[13]}${p === push ? ' ★' : ''}${p.neu ? ' – VERLETZT, fehlt 1 Spiel' : ''}`);
  return zeilen;
}
// Sommer, 1. Teil (alte Saison): wer mit dem Bonus 200 Technik erreicht, steigt auf; alle anderen nehmen den Bonus mit
function pauseSommerVorher(m) {
  const L = pauseKader(m);
  for (const p of L) { p.bonus = pauseWurf(PAUSE_PAR.technik); p.neu = RANDOM(100) < PAUSE_PAR.verletzt; }
  const push = pauseLos(L.filter(p => !p.neu));
  return L.map(p => {
    const plus = p.bonus + (p === push ? PAUSE_PAR.push : 0), auf = p.x[1] < 9 && p.x[12] + plus >= 200;
    if (auf) { p.x[1] += 1; p.x[12] = 100; p.x[13] = 100; }
    return { name: p.name, teil: p.teil, f: p.f, plus, auf, push: p === push, verletzt: p.neu };
  });
}
// Sommer, 2. Teil (neue Saison): Bonus gutschreiben und Verletzte eintragen; gesucht wird ueber den Namen
function pauseSommerNachher(m, vorher) {
  const L = pauseKader(m), zeilen = [], push = vorher.find(v => v.push);
  if (push) zeilen.push(`★ PUSH: ${push.name} – Technik +${PAUSE_PAR.push}`);
  for (const v of vorher) {
    const p = L.find(q => q.f === v.f && q.name === v.name); if (!p) { zeilen.push(`${v.name} (${v.teil}): nicht mehr im Kader`); continue; }
    if (!v.auf) p.x[12] += v.plus; if (v.verletzt) pauseVerletzen(p.x);
    zeilen.push(`${v.name} (${v.teil}): ${v.auf ? `AUFSTIEG (+1 Stärke)` : v.plus ? `Technik +${v.plus} (jetzt ${p.x[12]})` : 'keine Veränderung'}${v.push ? ' ★' : ''}${v.verletzt ? ' – VERLETZT, fehlt 1 Spiel' : ''}`);
  }
  return zeilen;
}

async function pauseBild() {                              // Hauptbild neu zeichnen
  g.v1360 = g.LigaVon[g.AktSpieler]; await M_Tabelle(); await P8_4D1A(); await P1_1660();
}
async function pauseStaerken() { const wer = g.AktSpieler; for (let m = 1; m <= g.Spielerzahl; m++) { g.AktSpieler = m; await MANNSCHAFTSSTAERKE(); } g.AktSpieler = wer; }
async function pauseAuswerten(art) {
  const titel = m => `${pauseName(art)} – ${g.ManagerName$[m].trim()}`, listen = [];
  if (art === 1) {
    for (let m = 1; m <= g.Spielerzahl; m++) listen[m] = pauseWinter(m);
    g.WFWinter = g.Saison[1];
  } else {
    const vorher = []; for (let m = 1; m <= g.Spielerzahl; m++) vorher[m] = pauseSommerVorher(m);
    await SAISONENDE(); g.Spieltag = g.Spieltag + 1;
    for (let m = 1; m <= g.Spielerzahl; m++) listen[m] = pauseSommerNachher(m, vorher[m]);
  }
  await pauseStaerken();
  for (let m = 1; m <= g.Spielerzahl; m++) { g.AktSpieler = m; await rListe(titel(m), listen[m]); }
  g.AktSpieler = 1;
}

const pauseWeiterAlt = M_Weiter;
M_Weiter = async function () {
  const art = pauseArt(); if (!art) return pauseWeiterAlt();
  if (g.AktSpieler === 1 && g.Spielerzahl === 2) { g.AktSpieler = 2; SETMOUSE(460, 50); await pauseBild(); return; }   // erst ist Manager 2 dran
  await pauseAuswerten(art);
  await pauseBild();
  try { await autoSichern(); } catch (e) { console.error(e); }
};
let pauseAbwerben = false;                                // "Abwerben" nutzt dasselbe Bild und bleibt offen
const pauseAbwerbenAlt = M_Abwerben;
M_Abwerben = async function () { pauseAbwerben = true; try { await pauseAbwerbenAlt(); } finally { pauseAbwerben = false; } };
const pauseAufstellungAlt = M_Aufstellung_Verkauf_Vertrag;
M_Aufstellung_Verkauf_Vertrag = async function () {
  const art = pauseArt();
  if (art && !g.v136c && !g.v1368 && !pauseAbwerben) { await ALERT(1, ` ${pauseName(art)}:| Eine Aufstellung gibt es erst danach wieder.`, 1, 'OK'); return; }
  return pauseAufstellungAlt();
};
const pauseKnopfAlt = P1_1660;
P1_1660 = async function () {                             // Knopf unten: statt "Auf geht's" steht die Pause da
  await pauseKnopfAlt(); const art = pauseArt(); if (!art) return;
  DEFFILL(8); PBOX(460, 740, 940, 787); await SCHRIFT(0, 700, 0, 36, 0, 1); TEXT(480, 748, `${pauseName(art)} – Fertig`);
};
const pauseSpieltagAlt = SPIELTAG;
SPIELTAG = async function () {                            // Hinweis, sobald die Pause beginnt
  await pauseSpieltagAlt(); const art = pauseArt(); if (!art) return;
  const wer = g.AktSpieler;
  for (let m = 1; m <= g.Spielerzahl; m++) { if (m > 1 && !OL.laeuft) break; g.AktSpieler = m; await ALERT(1, ` ${pauseName(art).toUpperCase()}| Keine Aufstellung in dieser Runde.| Mit „Fertig“ geht es weiter.`, 1, 'OK'); }
  g.AktSpieler = wer;
};
const pauseNeuAlt = NEUES_SPIEL;
NEUES_SPIEL = async function () { g.WFWinter = 0; return pauseNeuAlt(); };
