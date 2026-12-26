'use strict';
/* Weltfussball – Zoom mit zwei Fingern in jedem Fenster, Einpassen nach dem Drehen, Knopf "Weiter / Zurueck" ohne Ueberdeckung.
   Der Zoom des Browsers ist abgeschaltet: Er bleibt beim Drehen des Geraets stehen und verschiebt dann das ganze Bild. */
const ZOOM = { bild: 1, tafel: 1, max: 5 };
const zGrenze = (k, max) => { k = Math.max(1, Math.min(max || ZOOM.max, k)); return k < 1.04 ? 1 : k; };

// ---------- die drei Arten von Flaechen ----------
// Spielbild samt Meldungen darin: Punkt unter den Fingern bleibt stehen
function zBild(k, x, y) {
  const r = $('rolle'), f = $('rahmen'), a = f.getBoundingClientRect(), px = (x - a.left) / a.width, py = (y - a.top) / a.height;
  ZOOM.bild = zGrenze(k); einpassen(); const b = f.getBoundingClientRect(); r.scrollLeft += b.left + px * b.width - x; r.scrollTop += b.top + py * b.height - y;
}
// Vollbild-Fenster: Breite waechst, die Hoehe bleibt sichtbar, damit die Knoepfe unten erreichbar sind
function zFenster(w, k, x) {
  const i = w.firstElementChild; if (!i) return; k = zGrenze(k, 3);
  if (!w.zBreite) { w.zBreite = i.offsetWidth; const s = getComputedStyle(w); w.zHoehe = w.clientHeight - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom); }
  const a = i.getBoundingClientRect(), px = (x - a.left) / a.width; w.zoomk = k;
  if (k === 1) { i.style.cssText = i.zAlt || ''; w.classList.remove('gezoomt'); w.zBreite = 0; w.scrollLeft = w.scrollTop = 0; return; }
  if (!w.classList.contains('gezoomt')) { i.zAlt = i.style.cssText; w.classList.add('gezoomt'); }
  Object.assign(i.style, { flex: 'none', width: w.zBreite + 'px', maxWidth: 'none', height: Math.max(w.zHoehe / k, Math.min(w.zHoehe, 300)) + 'px', transformOrigin: '0 0', transform: `scale(${k})` });
  const b = i.getBoundingClientRect(); w.scrollLeft += b.left + px * b.width - x;
}
function zTafel(k) { ZOOM.tafel = zGrenze(k, 2.5); document.documentElement.style.setProperty('--tz', ZOOM.tafel); }
const zZiel = e => {
  const t = e.target && e.target.closest ? e.target : null, w = t && t.closest('.vollfenster'); if (w) return { k: w.zoomk || 1, tun: (k, x) => zFenster(w, k, x) };
  if (t && t.closest('#einhandtafel')) return { k: ZOOM.tafel, tun: zTafel };
  return { k: ZOOM.bild, tun: zBild };
};

// ---------- Gesten ----------
function zGesten(doc, ziel) {
  let g2 = null; const mass = t => ({ d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY), x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 });
  let zeit = 0; doc.addEventListener('touchstart', e => { if (e.touches.length !== 2) { g2 = null; return; } if (e.cancelable) e.preventDefault(); const m = mass(e.touches), z = ziel(e); g2 = { d: Math.max(20, m.d), k: z.k, z, x: m.x, y: m.y }; }, { passive: false, capture: true });
  doc.addEventListener('touchmove', e => {
    if (e.touches.length < 2) return; if (e.cancelable) e.preventDefault(); if (!g2) return; const m = mass(e.touches); zeit = Date.now();
    g2.z.tun(g2.k * m.d / g2.d, m.x, m.y); if (g2.z.schieben) g2.z.schieben(g2.x - m.x, g2.y - m.y); g2.x = m.x; g2.y = m.y;
  }, { passive: false, capture: true });
  const ende = e => { if (e.touches.length < 2) g2 = null; }; doc.addEventListener('touchend', ende, true); doc.addEventListener('touchcancel', ende, true);
  let gz = null; doc.addEventListener('gesturestart', e => { e.preventDefault(); const z = ziel(e); gz = { z, k: z.k }; }, { passive: false, capture: true });
  doc.addEventListener('gesturechange', e => { e.preventDefault(); if (gz && Date.now() - zeit > 120) gz.z.tun(gz.k * e.scale, e.clientX, e.clientY); }, { passive: false, capture: true });
  doc.addEventListener('gestureend', e => { e.preventDefault(); gz = null; }, { passive: false, capture: true });
}
zGesten(document, zZiel);
// Textseiten (Anleitung) liegen in einem eigenen Rahmen
function zSeite(f) {
  try { const d = f.contentDocument, start = ANSICHT.schrift || 1; let k = start; d.body.style.zoom = k; d.documentElement.style.touchAction = 'pan-x pan-y'; zGesten(d, () => ({ k, tun: n => { k = Math.max(start, Math.min(4, n)); d.body.style.zoom = k; } })); } catch (e) { /* fremde Seite */ }
}
// Strg + Mausrad am PC
addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); const z = zZiel(e); z.tun(z.k * Math.exp(-e.deltaY / 300), e.clientX, e.clientY); }, { passive: false });

// ---------- Drehen: alles auf Anfang und neu einpassen ----------
let zLage = '';
function zNeu() {
  const r = $('rolle'), lage = (r.clientWidth > r.clientHeight ? 'q' : 'h') + r.clientWidth;
  if (lage !== zLage) {
    zLage = lage; ZOOM.bild = 1; zTafel(1); for (const w of document.querySelectorAll('.vollfenster')) if (w.zoomk > 1) zFenster(w, 1, 0);
    einpassen(); r.scrollLeft = r.scrollTop = 0;
  } else einpassen();
  scrollTo(0, 0); document.documentElement.scrollLeft = document.body.scrollLeft = document.body.scrollTop = 0; knopfSetzen();
}
for (const a of ['resize', 'orientationchange', 'pageshow']) addEventListener(a, () => { for (const t of [0, 60, 250, 600, 1200]) setTimeout(zNeu, t); });
if (window.ResizeObserver) new ResizeObserver(() => zNeu()).observe($('rolle'));
