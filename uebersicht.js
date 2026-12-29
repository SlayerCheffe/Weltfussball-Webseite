/* Spieleübersicht (nur online): Rückweg, wenn das Spiel von dort geöffnet wurde (?von=uebersicht) */
(function(){
  let an=/[?&]von=uebersicht(&|$)/.test(location.search);
  try{if(an)sessionStorage.setItem('von_uebersicht','1');an=an||sessionStorage.getItem('von_uebersicht')==='1';}catch(e){}
  window.UEBERSICHT={an:an,zurueck:function(){location.replace('/Spieleuebersicht_Online/');}};
})();
