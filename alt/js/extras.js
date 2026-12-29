'use strict';
/* Weltfussball – Start, Menue EXTRAS und die Sicherung sehr grosser Geldbetraege im Spielstand */

// ---------- Spielstand: Betraege, die nicht in die festen Spalten der .SST-Datei passen ----------
// Das Original stuerzt beim Speichern ab, wenn z. B. das Kapital 10 Stellen hat. Hier kommt in die Spalte der groesste
// passende Wert und der genaue Betrag in eine Zusatzzeile am Dateiende. Dateien ohne solche Betraege bleiben unveraendert.
const SPALTEN = { Kapital: 9, Schulden: 8, A19b0: 9, A19c0: 9, A1af0: 9, EinnahmenSumme: 11, AusgabenSumme: 11 };
const speichernOriginal = M_Speichern, ladenOriginal = M_Laden;
M_Speichern = async function () {
  const wahl = g.Wahl; if (g.Wahl !== 2 && WF_KORR.has(6) && (!/\.SST$/i.test(g.A1ca0$[13]) || (!automatisch && /^AUTO\d\.SST$/i.test(g.A1ca0$[13])))) g.Wahl = 2;   // Nr. 6: noch kein Name vergeben (nach Laden/Abbrechen steht dort "anf.ss"), also danach fragen
  const z = {}, alt = [];
  for (const [f, n] of Object.entries(SPALTEN)) for (let i = 1; i <= g.Spielerzahl; i++) { const v = g[f][i]; if (String(v).length > n) { (z[f] = z[f] || {})[i] = v; alt.push([f, i, v]); g[f][i] = v < 0 ? -(10 ** (n - 1) - 1) : 10 ** n - 1; } }
  T.zusatz = alt.length ? z : null; T.speichernUnter = g.Wahl === 2;
  try { await speichernOriginal(); } finally { g.Wahl = wahl; T.speichernUnter = false; T.zusatz = null; for (const [f, i, v] of alt) g[f][i] = v; }
};
T.beimSchreiben = (name, s) => name.endsWith('.SST') && T.zusatz ? s + 'ZUSATZ ' + JSON.stringify(T.zusatz) + '\r\n' : s;
M_Laden = async function () {
  await ladenOriginal(); const s = g.A1ca0$[13] ? dateiLesen(g.A1ca0$[13]) : null, m = s && /^ZUSATZ (\{.*\})/m.exec(s);
  if (m) for (const [f, w] of Object.entries(JSON.parse(m[1]))) for (const [i, v] of Object.entries(w)) if (f in SPALTEN) g[f][+i] = v;
  if (s && g.Spielerzahl === 2 && s.charAt(3) === '2') { g.AktSpieler = 2; g.v1360 = g.LigaVon[2]; }   // gespeichert, als Manager 2 am Zug war
};

// ---------- Automatische Spielstaende: AUTO1 = nach dem letzten Spieltag, AUTO2 und AUTO3 = einen und zwei davor ----------
let automatisch = false;
async function autoSichern() {
  const name = g.A1ca0$[13], wahl = g.Wahl;
  for (let i = 2; i >= 1; i--) { const alt = Speicher.lies(`AUTO${i}.SST`); if (alt !== null) Speicher.schreib(`AUTO${i + 1}.SST`, alt); }
  automatisch = true;
  try { g.A1ca0$[13] = 'AUTO1.SST'; g.Wahl = 1; await M_Speichern(); }
  finally { automatisch = false; g.A1ca0$[13] = name; g.Wahl = wahl; DEFMOUSE(0); }
}
const spieltagOriginal = SPIELTAG;
SPIELTAG = async function () {
  EILE.faktor = 1; EILE.sprung = false; $('eileschnell').textContent = '⏩ Schneller'; document.body.classList.add('spieltag');
  try { await spieltagOriginal(); } finally { document.body.classList.remove('spieltag'); EILE.faktor = 1; EILE.sprung = false; }
  try { await autoSichern(); } catch (e) { console.error(e); }
};
$('eileschnell').addEventListener('click', () => { EILE.faktor = EILE.faktor === 1 ? 4 : 1; $('eileschnell').textContent = EILE.faktor === 1 ? '⏩ Schneller' : '▶ Normal'; });
$('eileende').addEventListener('click', () => { EILE.sprung = true; });
const standInfo = e => { const m = /^AUTO(\d)\.SST$/.exec(e.name); return m ? `automatisch, Spieltag ${parseInt((dateiLesen(e.name) || '').slice(0, 2), 10)} · ${datum(e.zeit)}` : datum(e.zeit); };

// ---------- Fenster des Menues EXTRAS ----------
const blatt = (titel, fuellen) => fenster((d, zu, taste) => { const b = document.createElement('div'); b.className = 'blatt'; b.innerHTML = '<h2></h2><div class="fuss"><button type="button" class="vor">Schließen</button></div>'; b.querySelector('h2').textContent = titel; b.insertBefore(fuellen(zu), b.lastChild); b.querySelector('.fuss button').onclick = () => zu(0); b.querySelector('.fuss button').dataset.fokus = '1'; taste(e => { if (e.key === 'Escape') zu(0); }); return b; });
const zeigeVersionen = () => blatt('Versionsübersicht', () => { const t = document.createElement('div'); t.className = 'text'; for (const v of VERSIONEN) { const h = document.createElement('h3'); h.textContent = `Version ${v.nr} (${v.datum}) – ${v.titel}`; const u = document.createElement('ul'); for (const p of v.punkte) { const l = document.createElement('li'); l.textContent = p; u.appendChild(l); } t.append(h, u); } return t; });
const zeigeSeite = (titel, datei) => blatt(titel, () => { const f = document.createElement('iframe'); f.onload = () => zSeite(f); f.src = window.WF_URL && window.WF_URL[datei] || datei; return f; });
const LATIN = '€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ', LATINC = [0x80, 0x82, 0x83, 0x84, 0x85, 0x86, 0x87, 0x88, 0x89, 0x8a, 0x8b, 0x8c, 0x8e, 0x91, 0x92, 0x93, 0x94, 0x95, 0x96, 0x97, 0x98, 0x99, 0x9a, 0x9b, 0x9c, 0x9e, 0x9f];
const alsBytes = s => Uint8Array.from(s, c => { const i = LATIN.indexOf(c); return i >= 0 ? LATINC[i] : c.charCodeAt(0) & 255; });
const waehleStand = titel => fenster((d, zu, taste) => { const b = document.createElement('div'); b.className = 'meldung dateien'; b.innerHTML = `<div class="kopf">${titel}</div><div class="liste"></div><div class="knoepfe"><button>Abbrechen</button></div>`; if (!dateiListe('.SST').length) b.querySelector('.liste').textContent = 'Es gibt noch keinen Spielstand.'; for (const e of dateiListe('.SST')) { const z = document.createElement('div'); z.className = 'eintrag'; z.innerHTML = '<span></span><small></small>'; z.children[0].textContent = e.name; z.children[1].textContent = standInfo(e); z.onclick = () => zu(e.name); b.querySelector('.liste').appendChild(z); } b.querySelector('button').onclick = () => zu(''); taste(e => { if (e.key === 'Escape') zu(''); }); return b; });
async function standSichern() { const n = await waehleStand('Welchen Spielstand als Datei sichern?'); if (!n) return; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([alsBytes(dateiLesen(n))], { type: 'application/octet-stream' })); a.download = n; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
function standEinlesen() { const i = document.createElement('input'); i.type = 'file'; i.onchange = async () => { const f = i.files[0]; if (!f) return; const s = new TextDecoder('windows-1252').decode(await f.arrayBuffer()); let n = f.name.toUpperCase().replace(/[^A-Z0-9ÄÖÜ _.-]/g, ''); if (!n.endsWith('.SST')) n += '.SST'; const z = s.split('\r\n'); if (z.length < 160 || !/^[ \d]\d[12]/.test(z[0])) { await ALERT(3, ' Das ist kein Spielstand von Weltfussball.', 1, 'OK'); return; } Speicher.schreib(n, s); await ALERT(1, ` ${n} ist eingelesen.| Jetzt über DATEI - Spielstand laden öffnen.`, 1, 'OK'); }; i.click(); }
async function standLoeschen() { const n = await waehleStand('Welchen Spielstand löschen?'); if (!n) return; if (Speicher.lies(n) === null) { await ALERT(1, ` ${n} ist mitgeliefert und kann nicht gelöscht werden.`, 1, 'OK'); return; } if (await ALERT(3, ` ${n} wirklich löschen?`, 2, 'Löschen|Abbrechen') === 1) Speicher.loesche(n); }
async function namenZurueck() { const l = dateiListe('.DAT').map(e => e.name).filter(n => !/^REKORD/.test(n) && Speicher.lies(n) !== null); if (!l.length) { await ALERT(1, ' Es sind keine geänderten Vereine oder Spieler gespeichert.', 1, 'OK'); return; } if (await ALERT(3, ' Alle geänderten Vereine und Spieler löschen?| Das nächste neue Spiel nutzt dann wieder die mitgelieferten Namen.', 2, 'Löschen|Abbrechen') === 1) for (const n of l) Speicher.loesche(n); }
async function zurWahl() { if (await ALERT(2, ' Zurück zur Auswahl Alte / Neue Regeln?| Nicht gespeicherte Spiele gehen verloren.', 2, 'Ja|Abbrechen') === 1) location.href = '../index.html'; }
async function zurUebersicht() { if (await ALERT(2, ' Spiel wirklich verlassen?' + (g.Spielerzahl > 0 ? '| Es wird vorher gesichert.' : ''), 2, 'Ja|Abbrechen') !== 1) return; if (g.Spielerzahl > 0) try { await autoSichern(); } catch (e) { console.error(e); } window.UEBERSICHT.zurueck(); }
const zeigeAnsicht = () => fenster((d, zu, taste) => {
  const b = document.createElement('div'); b.className = 'meldung ansicht';
  const zeile = (titel, feld, liste) => `<p>${titel}</p><div class="wahlreihe">${liste.map(([w, t]) => `<button type="button" data-f="${feld}" data-w="${w}">${t}</button>`).join('')}</div>`;
  b.innerHTML = '<div class="kopf">Schrift und Zoom</div>' + zeile('Zoom (Spielbild und alles andere)', 'zoom', [[1, '100 %'], [1.25, '125 %'], [1.5, '150 %'], [2, '200 %']]) + zeile('Schriftgröße (Menü, Meldungen, Textseiten)', 'schrift', [[1, 'Normal'], [1.15, 'Groß'], [1.3, 'Sehr groß']]) + zeile('Ein-Hand-Modus (wirkt nur, wenn das Handy hochkant ist)', 'einhand', [[0, 'Aus'], [1, 'An']]) + '<div class="knoepfe"><button type="button" class="vor">OK</button></div>';
  const zeigen = () => b.querySelectorAll('[data-f]').forEach(k => k.classList.toggle('an', +k.dataset.w === ANSICHT[k.dataset.f]));
  b.querySelectorAll('[data-f]').forEach(k => k.onclick = () => { ANSICHT[k.dataset.f] = +k.dataset.w; ansichtSetzen(); zeigen(); k.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
  b.querySelector('.vor').onclick = () => zu(); taste(e => { if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); zu(); } }); zeigen(); return b;
});
const nurBereit = f => () => { if ((menueWarter || menueFrei) && $('dialog').style.display !== 'flex') f(); };
const EXTRAS = [['Schrift, Zoom und Ein-Hand', nurBereit(zeigeAnsicht)], ['Versionsübersicht', nurBereit(zeigeVersionen)], ['Bedienungs-Anleitung', nurBereit(() => zeigeSeite('Bedienungs-Anleitung', 'Anleitung_Spieler.html'))], ['Technische Beschreibung', nurBereit(() => zeigeSeite('Technische Beschreibung', 'Anleitung_Technik.html'))], ['Spielstand als Datei sichern', nurBereit(standSichern)], ['Spielstand-Datei einlesen', nurBereit(standEinlesen)], ['Spielstand löschen', nurBereit(standLoeschen)], ['Geänderte Namen zurücksetzen', nurBereit(namenZurueck)], ['Zur Auswahl Alte / Neue Regeln', nurBereit(zurWahl)]];
if (window.UEBERSICHT && window.UEBERSICHT.an) EXTRAS.push(['Zur Spieleübersicht', nurBereit(zurUebersicht)]);

// ---------- Start ----------
async function spielStarten() {
  try { await Promise.all([document.fonts.load('700 28px "WF Mono"'), document.fonts.load('400 16px "WF Mono"')]); } catch (e) { /* Ersatzschrift */ }
  const z = new Uint16Array(3); (window.crypto || window.msCrypto).getRandomValues(z); setSeed(z[0], z[1], z[2]);
  g.FensterBreite = 1440; g.FensterHoehe = 900; if (matchMedia('(pointer:coarse)').matches) document.body.classList.add('beruehrung');
  einpassen(); $('lade').style.display = 'none';
  if (/[?&]weiter=1/.test(location.search)) {   // von der Startseite: neuesten Spielstand ohne Nachfrage laden
    history.replaceState(null, '', location.pathname);
    const s = Speicher.liste().filter(e => /\.SST$/.test(e.name)).sort((a, b) => b.zeit - a.zeit)[0];
    if (s) { T.alert = (t, m, d, k) => { T.alert = null; if (!String(k).startsWith('Neustart|Laden')) return ALERT(t, m, d, k); T.dateiwahl = () => { T.dateiwahl = null; return s.name; }; return 2; }; }
  }
  try { await HAUPTPROGRAMM(); } catch (e) { console.error(e); await ALERT(3, ' Es ist ein Fehler aufgetreten:| ' + String(e.message).slice(0, 80) + '| | Bitte dem Entwickler melden. Das Spiel startet neu.', 1, 'OK'); location.reload(); }
}
