// QR-Code, selbst erzeugt (Byte-Modus, Fehlerstufe M, Version 1 bis 10). WFqr(text) -> SVG
(function(){
'use strict';
// [Datencodewoerter gesamt, EC je Block, Bloecke Gruppe1, Daten je Block1, Bloecke Gruppe2, Daten je Block2]
const V=[null,[16,10,1,16,0,0],[28,16,1,28,0,0],[44,26,1,44,0,0],[64,18,2,32,0,0],[86,24,2,43,0,0],[108,16,4,27,0,0],[124,18,4,31,0,0],[154,22,2,38,2,39],[182,22,3,36,2,37],[216,26,4,43,1,44]];
const AL=[null,[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]];
const EX=[],LO=[];let x=1;for(let i=0;i<255;i++){EX[i]=x;LO[x]=i;x<<=1;if(x&256)x^=285;}for(let i=255;i<512;i++)EX[i]=EX[i-255];
const mul=(a,b)=>a&&b?EX[LO[a]+LO[b]]:0;
function ec(d,n){let g=[1];for(let i=0;i<n;i++){const q=new Array(g.length+1).fill(0);g.forEach((c,j)=>{q[j]^=c;q[j+1]^=mul(c,EX[i]);});g=q;}const r=d.concat(new Array(n).fill(0));for(let i=0;i<d.length;i++){const c=r[i];if(c)for(let j=0;j<g.length;j++)r[i+j]^=mul(g[j],c);}return r.slice(d.length);}
function matrix(text){const b=Array.from(new TextEncoder().encode(text));let v=1;while(v<=10&&b.length+(v>9?3:2)>V[v][0])v++;if(v>10)throw new Error('Text zu lang fuer den QR-Code');const T=V[v];
  const bits=[];const p=(w,n)=>{for(let i=n-1;i>=0;i--)bits.push((w>>i)&1);};p(4,4);p(b.length,v>9?16:8);b.forEach(c=>p(c,8));const max=T[0]*8;for(let i=0;i<4&&bits.length<max;i++)bits.push(0);while(bits.length%8)bits.push(0);const D=[];for(let i=0;i<bits.length;i+=8)D.push(parseInt(bits.slice(i,i+8).join(''),2));for(let k=0;D.length<T[0];k++)D.push(k%2?17:236);
  const B=[];let o=0;for(let i=0;i<T[2]+T[4];i++){const n=i<T[2]?T[3]:T[5];const d=D.slice(o,o+n);o+=n;B.push([d,ec(d,T[1])]);}const W=[];const m=Math.max(T[3],T[5]);for(let i=0;i<m;i++)for(const q of B)if(i<q[0].length)W.push(q[0][i]);for(let i=0;i<T[1];i++)for(const q of B)W.push(q[1][i]);
  const n=17+4*v;const M=[],F=[];for(let i=0;i<n;i++){M.push(new Array(n).fill(0));F.push(new Array(n).fill(0));}const s=(r,c,w)=>{M[r][c]=w?1:0;F[r][c]=1;};
  const auge=(r,c)=>{for(let i=-1;i<8;i++)for(let j=-1;j<8;j++){const a=r+i,e=c+j;if(a<0||e<0||a>=n||e>=n)continue;s(a,e,i>=0&&i<7&&j>=0&&j<7&&(i===0||i===6||j===0||j===6||(i>1&&i<5&&j>1&&j<5)));}};auge(0,0);auge(0,n-7);auge(n-7,0);
  for(const r of AL[v])for(const c of AL[v]){if(F[r][c])continue;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)s(r+i,c+j,Math.max(Math.abs(i),Math.abs(j))!==1);}
  for(let i=8;i<n-8;i++){if(!F[6][i])s(6,i,i%2===0);if(!F[i][6])s(i,6,i%2===0);}s(n-8,8,1);
  for(let i=0;i<9;i++){if(!F[8][i])s(8,i,0);if(!F[i][8])s(i,8,0);}for(let i=0;i<8;i++){if(!F[8][n-1-i])s(8,n-1-i,0);if(!F[n-1-i][8])s(n-1-i,8,0);}
  if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>11)*0x1F25);const w=(v<<12)|r;for(let i=0;i<18;i++){const a=(w>>i)&1;s(Math.floor(i/3),n-11+i%3,a);s(n-11+i%3,Math.floor(i/3),a);}}
  let k=0,auf=true;const Z=W.flatMap(w=>[7,6,5,4,3,2,1,0].map(i=>(w>>i)&1));for(let c=n-1;c>0;c-=2){if(c===6)c--;for(let i=0;i<n;i++){const r=auf?n-1-i:i;for(const e of [c,c-1])if(!F[r][e]){M[r][e]=Z[k]||0;k++;}}auf=!auf;}
  const MA=[(r,c)=>(r+c)%2===0,r=>r%2===0,(r,c)=>c%3===0,(r,c)=>(r+c)%3===0,(r,c)=>(Math.floor(r/2)+Math.floor(c/3))%2===0,(r,c)=>(r*c)%2+(r*c)%3===0,(r,c)=>((r*c)%2+(r*c)%3)%2===0,(r,c)=>((r+c)%2+(r*c)%3)%2===0];
  let best=null;for(let q=0;q<8;q++){const X=M.map((z,r)=>z.map((w,c)=>F[r][c]?w:w^(MA[q](r,c)?1:0)));let f=q;let r=f;for(let i=0;i<10;i++)r=(r<<1)^((r>>9)*0x537);const w=((f<<10)|r)^0x5412;for(let i=0;i<15;i++){const a=(w>>i)&1;if(i<6)X[i][8]=a;else if(i<8)X[i+1][8]=a;else X[n-15+i][8]=a;if(i<8)X[8][n-1-i]=a;else if(i<9)X[8][15-i]=a;else X[8][15-i-1]=a;}X[n-8][8]=1;
    let st=0;for(let t=0;t<2;t++)for(let a=0;a<n;a++){let l=1;for(let e=1;e<n;e++){const g=t?X[e][a]===X[e-1][a]:X[a][e]===X[a][e-1];if(g){l++;if(l===5)st+=3;else if(l>5)st++;}else l=1;}}let du=0;for(let a=0;a<n;a++)for(let e=0;e<n;e++){du+=X[a][e];if(a&&e&&X[a][e]===X[a-1][e]&&X[a][e]===X[a][e-1]&&X[a][e]===X[a-1][e-1])st+=3;}st+=Math.floor(Math.abs(du/(n*n)*100-50)/5)*10;if(!best||st<best[0])best=[st,X];}
  return best[1];}
window.WFqr=function(t,g){const M=matrix(t),n=M.length;let d='';M.forEach((z,r)=>z.forEach((w,c)=>{if(w)d+=`M${c} ${r}h1v1h-1z`;}));return `<svg class="qr" width="${g||220}" height="${g||220}" viewBox="-2 -2 ${n+4} ${n+4}" shape-rendering="crispEdges" role="img" aria-label="QR-Code"><rect x="-2" y="-2" width="${n+4}" height="${n+4}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;};
window.WFqr.matrix=matrix;
})();
