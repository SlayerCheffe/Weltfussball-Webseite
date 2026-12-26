'use strict';
/* Verbindung zwischen Fernseher/PC und Handys ohne eigenen Server: freie oeffentliche MQTT-Relais, Inhalt mit dem Raumcode verschluesselt.
   Uebernommen aus den neuen Regeln (netz.js). */
(function (W) {
const STUN=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}];
const RELAIS=()=>{try{const x=JSON.parse(localStorage.getItem('wfn-relais'));if(x)return x;}catch(e){}return ['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt','wss://test.mosquitto.org:8081/mqtt'];};
const ZEICHEN='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const zufall=n=>{const a=new Uint8Array(n);crypto.getRandomValues(a);return a;};
const neuCode=()=>Array.from(zufall(6)).map(x=>ZEICHEN[x%32]).join('');
const neuId=()=>Array.from(zufall(6)).map(x=>x.toString(16).padStart(2,'0')).join('');
const enc=new TextEncoder(),dec=new TextDecoder();
// ---------- winziger MQTT-Client (3.1.1, QoS 0) ----------
function Mqtt(url,thema,onmsg,onstate){let ws=null,puf=new Uint8Array(0),ping=0,tot=false,warte=1500;const self={an:false,url:url};
  const len=n=>{const o=[];do{let b=n%128;n=Math.floor(n/128);if(n)b|=128;o.push(b);}while(n);return o;};const str=s=>{const b=enc.encode(s);return [b.length>>8,b.length&255,...b];};
  const paket=(art,k,d)=>{const l=k.length+(d?d.length:0);const h=[art,...len(l),...k];const o=new Uint8Array(h.length+(d?d.length:0));o.set(h);if(d)o.set(d,h.length);return o;};
  const raus=b=>{try{if(ws&&ws.readyState===1){ws.send(b);return true;}}catch(e){}return false;};
  function auf(){if(tot)return;try{ws=new WebSocket(url,'mqtt');}catch(e){return spaeter();}ws.binaryType='arraybuffer';
    ws.onopen=()=>{raus(paket(0x10,[...str('MQTT'),4,2,0,40,...str('wfm'+neuId())]));};
    ws.onmessage=e=>{const n=new Uint8Array(e.data);const z=new Uint8Array(puf.length+n.length);z.set(puf);z.set(n,puf.length);puf=z;lies();};
    ws.onclose=()=>{zu();spaeter();};ws.onerror=()=>{};}
  function zu(){clearInterval(ping);if(self.an){self.an=false;onstate();}puf=new Uint8Array(0);}
  function spaeter(){if(tot)return;setTimeout(auf,warte);warte=Math.min(20000,warte*1.7);}
  function lies(){while(puf.length>1){let l=0,m=1,i=1,b;do{if(i>=puf.length)return;b=puf[i++];l+=(b&127)*m;m*=128;}while(b&128);if(puf.length<i+l)return;const art=puf[0]>>4,k=puf.slice(i,i+l);puf=puf.slice(i+l);
      if(art===2){if(k[1]===0){raus(paket(0x82,[0,1,...str(thema),0]));}else{ws.close();}}else if(art===9){warte=1500;self.an=true;clearInterval(ping);ping=setInterval(()=>raus(new Uint8Array([0xC0,0])),25000);onstate();}else if(art===3){const t=(k[0]<<8)|k[1];onmsg(k.slice(2+t));}}}
  self.sende=(t,d)=>raus(paket(0x30,str(t),d));self.ende=()=>{tot=true;zu();try{ws.close();}catch(e){}};self.wecken=()=>{if(!self.an&&!tot&&(!ws||ws.readyState>1)){warte=1500;auf();}};auf();return self;}
// ---------- Verschluesselung mit dem Raumcode ----------
async function schluessel(code){if(!(crypto&&crypto.subtle))return {t:'wfm1/klar'+code,zu:async b=>b,auf:async b=>b};const h=async t=>new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(t+code)));const k=await crypto.subtle.importKey('raw',await h('wfm1|'),'AES-GCM',false,['encrypt','decrypt']);const t='wfm1/'+Array.from((await h('wfm1t|')).slice(0,12)).map(x=>x.toString(16).padStart(2,'0')).join('');
  return {t:t,zu:async b=>{const iv=zufall(12);const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,b));const o=new Uint8Array(12+c.length);o.set(iv);o.set(c,12);return o;},auf:async b=>new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12)))};}
// ---------- Wege: Relais oder WebSocket-Verteiler ----------
async function RelaisWeg(code,ich,onmsg,onstate){const s=await schluessel(code);const L=RELAIS().map(u=>Mqtt(u,s.t+'/'+ich,async b=>{try{onmsg(JSON.parse(dec.decode(await s.auf(b))));}catch(e){}},()=>onstate()));
  let kette=Promise.resolve();return {art:'relais',an:()=>L.some(x=>x.an),sende:(an,o)=>{kette=kette.then(async()=>{const d=await s.zu(enc.encode(JSON.stringify(o)));for(const x of L)if(x.an)x.sende(s.t+'/'+an,d);}).catch(()=>{});},ende:()=>L.forEach(x=>x.ende()),wecken:()=>L.forEach(x=>x.wecken())};}
// ---------- Zuverlaessiger Kanal zu einem Partner (Reihenfolge, Bestaetigung, Wiederholung) ----------
function Kanal(ich,er,roh,onmsg,onneu){const sid=ich.sid;let esid=null,nr=0,ein=0,raus=[],puf={},at=0;const k={letzt:Date.now(),er:er};
  const pack=x=>({v:ich.id,s:sid,z:esid,a:ein,...x});const weg=i=>{i.t=Date.now();roh(er,pack({n:i.n,o:i.o}));};
  k.sende=o=>{const i={n:++nr,o:o,t:0};raus.push(i);weg(i);};
  k.roh=()=>roh(er,pack({}));
  k.rein=p=>{k.letzt=Date.now();if(p.z&&p.z!==sid)return;                       // gilt einer frueheren Sitzung
    if(p.s!==esid){const war=esid!==null;esid=p.s;nr=0;ein=0;raus=war?[]:raus;puf={};if(!war)raus.forEach(i=>{i.n=++nr;});onneu(war);if(!war)raus.forEach(weg);}
    if(p.a)raus=raus.filter(i=>i.n>p.a);if(!p.n)return;if(p.n>ein)puf[p.n]=p.o;let neu=false;while(puf[ein+1]!==undefined){const o=puf[++ein];delete puf[ein];neu=true;onmsg(o);}
    if(!at)at=setTimeout(()=>{at=0;k.roh();},neu?250:60);};
  k.uhr=setInterval(()=>{const t=Date.now();for(const i of raus.slice(0,10))if(t-i.t>2600)weg(i);if(t-k.letzt>3500||raus.length===0)k.roh();},3000);
  k.ende=()=>{clearInterval(k.uhr);clearTimeout(at);};return k;}
// ---------- Direktverbindung ----------
function warteIce(pc){return new Promise(ok=>{if(pc.iceGatheringState==='complete')return ok();const t=setTimeout(ok,2500);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);ok();}});});}
function Rtc(partner,sendeSig,onroh,onstate){let pc=null,dc=null;const r={auf:false};
  const horch=d=>{dc=d;dc.onopen=()=>{r.auf=true;onstate();};dc.onclose=()=>{r.auf=false;onstate();};dc.onmessage=e=>{try{onroh(JSON.parse(e.data));}catch(x){}};};
  const neu=()=>{r.zu();if(!window.RTCPeerConnection)return null;pc=new RTCPeerConnection({iceServers:STUN});pc.onconnectionstatechange=()=>{if(pc&&(pc.connectionState==='failed'||pc.connectionState==='closed')){r.auf=false;onstate();}};return pc;};
  r.zu=()=>{r.auf=false;try{if(dc)dc.close();if(pc)pc.close();}catch(e){}pc=null;dc=null;};
  r.rufe=async()=>{try{const p=neu();if(!p)return;horch(p.createDataChannel('wf',{ordered:true}));await p.setLocalDescription(await p.createOffer());await warteIce(p);if(pc===p)sendeSig({y:'rtc',t:'o',d:p.localDescription.sdp});}catch(e){}};
  r.signal=async m=>{try{if(m.t==='o'){const p=neu();if(!p)return;p.ondatachannel=e=>horch(e.channel);await p.setRemoteDescription({type:'offer',sdp:m.d});await p.setLocalDescription(await p.createAnswer());await warteIce(p);if(pc===p)sendeSig({y:'rtc',t:'a',d:p.localDescription.sdp});}else if(m.t==='a'&&pc)await pc.setRemoteDescription({type:'answer',sdp:m.d});}catch(e){}};
  r.sende=o=>{if(r.auf&&dc&&dc.readyState==='open'){try{dc.send(JSON.stringify(o));return true;}catch(e){}}return false;};return r;}
W.WFRelais = { weg: RelaisWeg, code: neuCode, id: neuId, kanal: Kanal, rtc: Rtc };
})(window);
