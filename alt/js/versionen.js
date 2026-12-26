'use strict';
// Versionsuebersicht (Menue EXTRAS): eine Liste fuer alte und neue Regeln, siehe ../versionen.js
const VERSIONEN = (window.WF_VERSIONEN_FUER ? window.WF_VERSIONEN_FUER('alt') : []).map(v => ({ nr: v.v, datum: v.d, titel: v.t, punkte: v.p }));
const VERSION = VERSIONEN.length ? VERSIONEN[0].nr : '1.0';
