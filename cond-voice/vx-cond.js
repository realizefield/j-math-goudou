/* 合同の証明GAMBA：説明（第0章 合同条件の基本・第6章 直角三角形の合同）の音声ポップ解説（動く図つき）  VOICEVOX:四国めたん
   vx_cond_data.js が window.VXC={key:{title,q,head,rows,steps:[{b,say,a,r,clr,quiz,f}]}} を入れる。
   head＝説明カードの見出し（h2）の文字。rows＝合同条件の表の行ごとに始める STEP 番号。
   f は図の場面 {k:'場面名',…}。その STEP に入ると図が動き出す（f がない STEP は前の図のまま）。 */
(function(){
const D=window.VXC||{};
const css=`
.vxb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0 12px;padding:8px 12px;border:2px solid #f5a3c7;border-radius:14px;background:linear-gradient(135deg,#fff0f6,#fff9db)}
.vxb .ava,.vxp .ava{width:38px;height:38px;border-radius:50%;background:#e64980;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:11px;letter-spacing:-.05em;flex:0 0 auto;box-shadow:0 2px 0 #a61e4d}
.vxb .t{font-weight:700;color:#a61e4d;font-size:.95em}
.vxb button,.vxp button,.vxr{font-family:inherit;font-size:.92em;font-weight:700;border:none;border-radius:999px;padding:7px 14px;cursor:pointer;background:#e64980;color:#fff;box-shadow:0 2px 0 #a61e4d}
.vxb button:active,.vxp button:active,.vxr:active{transform:translateY(2px);box-shadow:none}
.vxb .cr{font-size:10.5px;color:#868e96;margin-left:auto}
.vxr{display:inline-block;margin-top:6px;padding:3px 10px;font-size:.8em}
.vxo{position:fixed;inset:0;background:rgba(30,41,59,.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:10px;animation:vxfade .2s}
@keyframes vxfade{from{opacity:0}to{opacity:1}}
.vxp{background:#fff;border-radius:20px;width:min(980px,100%);max-height:96vh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.35);border:3px solid #f5a3c7;animation:vxin .35s cubic-bezier(.3,1.5,.6,1);color:#1e293b}
@keyframes vxin{from{transform:scale(.8);opacity:0}to{transform:scale(1);opacity:1}}
.vxp .hd{display:flex;align-items:center;gap:10px;padding:10px 14px;background:linear-gradient(135deg,#fff0f6,#fff9db);border-bottom:1px solid #fcc2d7;position:sticky;top:0;z-index:2}
.vxp .hd .tt{font-weight:700;color:#a61e4d;flex:1;line-height:1.35}
.vxp .hd .x{background:#fff;color:#a61e4d;border:1.5px solid #f5a3c7;box-shadow:none;padding:4px 11px}
.vxp.play .hd .ava{animation:vxbob .5s ease-in-out infinite alternate}
@keyframes vxbob{from{transform:translateY(0)}to{transform:translateY(-4px)}}
.vxp .qq{margin:12px 14px 0;padding:10px 14px;border-radius:12px;background:#dbeafe;color:#1a56a0;font-weight:700;font-size:1.05em;line-height:1.9}
.vxp .bd{margin:10px 14px 0;padding:12px 14px;min-height:96px;border-radius:12px;background:#24423a;color:#f8f9fa;font-size:1.15em;line-height:2;box-shadow:inset 0 0 0 4px #8d6e4a}
.vxp .bd .ln{padding:2px 8px;border-radius:8px;transition:background .3s}
.vxp .bd .ln.now{background:rgba(255,236,153,.18);box-shadow:inset 3px 0 0 #ffd43b}
.vxp .bd .ln.pop{animation:vxpop .45s cubic-bezier(.3,1.7,.6,1)}
@keyframes vxpop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}
.vxp .bd .y{color:#ffd43b;font-weight:700}.vxp .bd .p{color:#ff8fab;font-weight:700}.vxp .bd .c{color:#74c0fc;font-weight:700}.vxp .bd .g{color:#8ce99a;font-weight:700}.vxp .bd .r{color:#ff8787;font-weight:700}
.vxp .bd .sm{font-size:.8em;opacity:.9}
.vxp .bub{margin:10px 14px 0;background:#fff;border:1.5px solid #fcc2d7;border-radius:14px;padding:9px 13px;font-size:1.02em;line-height:1.85;min-height:3.8em;position:relative}
.vxp .bub:before{content:'';position:absolute;top:-9px;left:22px;border:8px solid transparent;border-bottom-color:#fcc2d7;border-top:0}
.vxp .bub .rest{color:#c9ced6}
.vxp .qz{margin:8px 14px 0;display:none;gap:8px;flex-wrap:wrap;align-items:center}
.vxp .qz.on{display:flex;animation:vxpop .4s cubic-bezier(.3,1.7,.6,1)}
.vxp .qz .k{font-weight:700;color:#d9480f;width:100%;font-size:.95em}
.vxp .qz button{background:#fff;color:#1a56a0;border:2px solid #74c0fc;box-shadow:0 2px 0 #74c0fc;font-size:1.02em}
.vxp .qz button.ok{background:#d3f9d8;border-color:#40c057;color:#2b8a3e}
.vxp .qz button.ng{background:#ffe3e3;border-color:#fa5252;color:#c92a2a;animation:vxshake .35s}
@keyframes vxshake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.vxp .qz .hint{width:100%;color:#c92a2a;font-size:.92em}
.vxp .ctl{display:flex;align-items:center;gap:7px;flex-wrap:wrap;padding:10px 14px 4px}
.vxp .ctl .g{background:#fff;color:#a61e4d;border:1.5px solid #f5a3c7;box-shadow:none}
.vxp .dots{display:flex;gap:5px;margin-left:auto;flex-wrap:wrap}
.vxp .dots i{width:10px;height:10px;border-radius:50%;background:#fcc2d7;cursor:pointer}
.vxp .dots i.on{background:#e64980;transform:scale(1.3)}
.vxp .bar{height:4px;background:#fcc2d7;border-radius:2px;margin:4px 14px 0;overflow:hidden}
.vxp .bar b{display:block;height:100%;width:0;background:#e64980}
.vxp .ft{display:flex;align-items:center;gap:8px;padding:8px 14px 12px}
.vxp .ft .cr{font-size:10.5px;color:#868e96;margin-left:auto}
.vxp .try{display:none;background:#16a34a;box-shadow:0 2px 0 #0f7a36}
.vxp .try.on{display:inline-block;animation:vxpop .45s cubic-bezier(.3,1.7,.6,1)}
.vxp .stg{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:10px;margin:10px 14px 0;align-items:start}
@media(max-width:720px){.vxp .stg{grid-template-columns:1fr}}
.vxp .stg .bd{margin:0}
.vxp .fg{background:#fff;border:2px solid #d0ebff;border-radius:12px;padding:6px;text-align:center}
.vxp .fg svg{width:100%;height:auto;max-height:46vh;border:none;background:#fff}
.vxp .fg .fi{font-size:1em;line-height:1.9;color:#1e293b;text-align:left;padding:2px 8px;min-height:1.9em}
.vxp .fg .fi b{color:#e64980}
.vxp .fg .fc{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;margin-top:4px}
.vxp .fg .fc button{background:#fff;color:#1971c2;border:1.5px solid #74c0fc;box-shadow:none;padding:4px 12px;font-size:.9em}
.vxp .fg .fc label{font-weight:700;color:#1971c2;font-size:.95em;display:flex;align-items:center;gap:6px}
.vxp .fg .fc input[type=range]{width:190px}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const base=(document.currentScript&&document.currentScript.src)||'';
const LIB=base.replace(/[^\/]*$/,'');
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* ===== 図のしくみ ===== */
const K={ink:'#343a40',red:'#e03131',blue:'#1c7ed6',grn:'#2f9e44',pink:'#e64980',or:'#f08c00',pur:'#7048e8',gray:'#adb5bd'};
const COL=[K.red,K.blue,K.grn];
const rad=d=>d*Math.PI/180;
const f1=v=>Math.round(v*10)/10;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const sg=(t,a,b)=>cl((t-a)/(b-a),0,1);
const ez=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const lerp=(a,b,u)=>a+(b-a)*u;
const L=(P,Q,c,w,da,ex)=>`<line x1="${f1(P[0])}" y1="${f1(P[1])}" x2="${f1(Q[0])}" y2="${f1(Q[1])}" stroke="${c||K.ink}" stroke-width="${w||2}" stroke-linecap="round" ${da?`stroke-dasharray="${da}"`:''} ${ex||''}/>`;
const T=(x,y,s,c,sz,an)=>`<text x="${f1(x)}" y="${f1(y)}" fill="${c||K.ink}" font-size="${sz||15}" text-anchor="${an||'middle'}" dominant-baseline="central" font-weight="700" paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round">${s}</text>`;
const Dot=(P,c,r)=>`<circle cx="${f1(P[0])}" cy="${f1(P[1])}" r="${r||4}" fill="${c||K.ink}"/>`;
const sub=(P,Q)=>[P[0]-Q[0],P[1]-Q[1]];
const len=v=>Math.hypot(v[0],v[1]);
const unit=v=>{const l=len(v)||1;return[v[0]/l,v[1]/l]};
const along=(P,Q,u)=>[lerp(P[0],Q[0],u),lerp(P[1],Q[1],u)];
const polar=(P,r,deg)=>[P[0]+r*Math.cos(rad(deg)),P[1]+r*Math.sin(rad(deg))];
const ang=(P,Q)=>Math.atan2(Q[1]-P[1],Q[0]-P[0])*180/Math.PI;
function arcPath(C,r,a0,a1){const s=polar(C,r,a0),e=polar(C,r,a1);return `M${f1(s[0])},${f1(s[1])} A${r},${r} 0 ${Math.abs(a1-a0)>180?1:0} ${a1>a0?1:0} ${f1(e[0])},${f1(e[1])}`}
const arcS=(C,r,a0,a1,c,w,da)=>`<path d="${arcPath(C,r,a0,a1)}" fill="none" stroke="${c}" stroke-width="${w||2.4}" stroke-linecap="round" ${da?`stroke-dasharray="${da}"`:''}/>`;
/* 辺のしるし（n本の線）・角のしるし（n本の弧）・直角のしるし */
function tick(P,Q,n,c){const M=along(P,Q,.5),d=unit(sub(Q,P)),nv=[-d[1],d[0]];let s='';
  for(let i=0;i<n;i++){const o=(i-(n-1)/2)*5;const C=[M[0]+d[0]*o,M[1]+d[1]*o];s+=L([C[0]-nv[0]*7,C[1]-nv[1]*7],[C[0]+nv[0]*7,C[1]+nv[1]*7],c,2.6);}return s}
function angM(V,P,Q,n,c,r0){let a0=ang(V,P),a1=ang(V,Q);let d=a1-a0;while(d>180)d-=360;while(d<-180)d+=360;a1=a0+d;r0=r0||15;
  const s0=polar(V,r0,a0),e0=polar(V,r0,a1);
  let s=`<path d="M${f1(V[0])},${f1(V[1])} L${f1(s0[0])},${f1(s0[1])} A${r0},${r0} 0 0 ${d>0?1:0} ${f1(e0[0])},${f1(e0[1])}Z" fill="${c}" fill-opacity=".22"/>`;
  for(let i=0;i<n;i++)s+=arcS(V,r0+i*4,a0,a1,c,2.4);return s}
function rightM(V,P,Q,c){const a=unit(sub(P,V)),b=unit(sub(Q,V)),z=11;const p1=[V[0]+a[0]*z,V[1]+a[1]*z],p2=[p1[0]+b[0]*z,p1[1]+b[1]*z],p3=[V[0]+b[0]*z,V[1]+b[1]*z];
  return `<path d="M${f1(p1[0])},${f1(p1[1])} L${f1(p2[0])},${f1(p2[1])} L${f1(p3[0])},${f1(p3[1])}" fill="none" stroke="${c||K.ink}" stroke-width="2"/>`}
/* 三角形の形（大きい図の座標）。g＝ふつう、r＝直角三角形（C が直角） */
const SH={g:{A:[152,63.5],B:[80,195],C:[260,195]},r:{A:[90,70],B:[270,195],C:[90,195]}};
function local(sh,sc){const S=SH[sh],g=[(S.A[0]+S.B[0]+S.C[0])/3,(S.A[1]+S.B[1]+S.C[1])/3],o={};
  'ABC'.split('').forEach(k=>o[k]=[(S[k][0]-g[0])*sc,(S[k][1]-g[1])*sc]);return o}
function place(lc,ps){const c=Math.cos(rad(ps.r||0)),s=Math.sin(rad(ps.r||0)),sx=ps.sx==null?1:ps.sx,o={};
  for(const k in lc){const x=lc[k][0]*sx,y=lc[k][1];o[k]=[ps.x+x*c-y*s,ps.y+x*s+y*c];}return o}
/* 三角形を1つ描く。m＝しるし {s:{AB:1},a:{B:2},r:'C'}、vis＝しるしの見える数、names＝頂点の名前 */
function drawTri(p,o){o=o||{};const m=o.m||{};let s=`<polygon points="${['A','B','C'].map(k=>f1(p[k][0])+','+f1(p[k][1])).join(' ')}" fill="${o.fill||'#e7f5ff'}" fill-opacity="${o.fo==null?1:o.fo}" stroke="${o.stroke||K.ink}" stroke-width="2.4" stroke-linejoin="round" ${o.da?`stroke-dasharray="${o.da}"`:''}/>`;
  (o.hl||[]).forEach(e=>{s+=L(p[e[0]],p[e[1]],o.hlc||K.pink,7,'',`opacity=".45"`)});
  if(m.r){const v=m.r,oth='ABC'.replace(v,'');s+=rightM(p[v],p[oth[0]],p[oth[1]]);}
  const list=[];for(const e in (m.s||{}))list.push(['s',e,m.s[e]]);for(const v in (m.a||{}))list.push(['a',v,m.a[v]]);
  const vis=o.vis==null?list.length:o.vis;
  list.slice(0,vis).forEach(([t,e,i])=>{const c=COL[i-1];if(t==='s')s+=tick(p[e[0]],p[e[1]],i,c);else{const oth='ABC'.replace(e,'');s+=angM(p[e],p[oth[0]],p[oth[1]],i,c);}});
  if(o.names!==false){const nm=o.names||{A:'A',B:'B',C:'C'};const fs=nm.A.length>1?14:16;const g=[(p.A[0]+p.B[0]+p.C[0])/3,(p.A[1]+p.B[1]+p.C[1])/3];
    for(const k of 'ABC'){const d=unit(sub(p[k],g));const col=o.corr?COL[{A:0,B:1,C:2}[k]]:K.ink;if(o.corr)s+=Dot(p[k],col,5);if(fs<16)s+=T(p[k][0]+d[0]*8,p[k][1]+(d[1]>0?20:-18),nm[k],col,fs);else s+=T(p[k][0]+d[0]*15,p[k][1]+d[1]*15,nm[k],col,fs);}}
  return {svg:s,n:list.length}}
const DEF={A:'D',B:'E',C:'F'};
/* 2つの三角形（左 △ABC・右 △DEF）。mv：右を左へ重ねる。u：スライダーで重ねる */
function pairSvg(f,t,u){const sh=f.sh||'g',lc=local(sh,.72);const PL={x:88,y:122,r:0},PR0={x:252,y:122,r:f.R0==null?180:f.R0,sx:f.flip?-1:1};
  const pL=place(lc,PL);const m=f.m||{};const nm=Object.keys(m.s||{}).length+Object.keys(m.a||{}).length;
  const vis=f.mv||f.drag?nm:Math.min(nm,Math.floor(t*1.6*(nm+1)));
  let uu=u!=null?u:(f.mv?ez(sg(t,.35,.95)):0);
  let ps={x:lerp(PR0.x,PL.x,uu),y:lerp(PR0.y,PL.y,uu),r:lerp(PR0.r,0,uu),sx:lerp(PR0.sx,1,uu)};
  if(Math.abs(ps.sx)<.04)ps.sx=.04*(ps.sx<0?-1:1);
  const pR=place(lc,ps);
  const ov=uu>.9;const L1=drawTri(pL,{m,vis,fill:'#ffe8cc',stroke:K.or,hl:f.hl,corr:f.corr,names:ov?{A:'A(D)',B:'B(E)',C:'C(F)'}:null});
  const L2=drawTri(pR,{m,vis,fill:'#e5dbff',stroke:K.pur,fo:uu>.02?.55:1,hl:f.hl2||f.hl,corr:f.corr,names:ov?false:DEF,da:uu>.02?'6 4':''});
  let s=L1.svg+L2.svg;
  if(uu>.97)s+=T(170,236,'ぴったり重なった！',K.pink,17);
  return s}
function bigBase(f){return SH[f.sh||'g']}
/* 3辺 → 形が1つに決まる */
function build3(f,t){const S=SH.g,A=S.A,B=S.B,C=S.C;let s='';const u1=sg(t,0,.15),u2=sg(t,.18,.45),u3=sg(t,.48,.75),u4=sg(t,.78,.95);
  s+=L(B,along(B,C,u1),K.red,3);if(u1>=1)s+=tick(B,C,1,K.red);
  const rB=len(sub(A,B)),rC=len(sub(A,C)),aB=ang(B,A),aC=ang(C,A);
  if(u2>0){s+=arcS(B,rB,aB-30,aB-30+60*u2,K.blue,2.2,'5 4');if(u2<1)s+=L(B,polar(B,rB,aB-30+60*u2),K.blue,1.2,'3 3');}
  if(u3>0){s+=arcS(C,rC,aC+30,aC+30-60*u3,K.grn,2.2,'5 4');if(u3<1)s+=L(C,polar(C,rC,aC+30-60*u3),K.grn,1.2,'3 3');}
  if(u4>0){s+=L(B,along(B,A,u4),K.blue,3)+L(C,along(C,A,u4),K.grn,3);}
  if(u4>=1){s+=tick(B,A,2,K.blue)+tick(C,A,3,K.grn)+Dot(A,K.pink,6)+T(A[0],A[1]-18,'A',K.pink,17);}
  s+=Dot(B)+Dot(C)+T(B[0]-14,B[1]+4,'B')+T(C[0]+14,C[1]+4,'C');
  return {svg:s,html:t<.98?'':'交わる点 <b>A</b> は 1つだけ → 形が1つに決まる'}}
/* 2辺とその間の角 */
function buildSAS(f,t){const S=SH.g,A=S.A,B=S.B,C=S.C;let s='';const u1=sg(t,0,.15),u2=sg(t,.18,.4),u3=sg(t,.43,.68),u4=sg(t,.72,.95);
  s+=L(B,along(B,C,u1),K.red,3);if(u1>=1)s+=tick(B,C,1,K.red);
  const aB=ang(B,A);
  if(u2>0){s+=L(B,polar(B,235*u2,aB),K.gray,1.6,'5 4');s+=angM(B,C,polar(B,50,aB),1,K.grn,22);}
  if(u3>0)s+=L(B,along(B,A,u3),K.blue,3);
  if(u3>=1)s+=tick(B,A,2,K.blue)+Dot(A,K.pink,6)+T(A[0]-6,A[1]-18,'A',K.pink,17);
  if(u4>0)s+=L(A,along(A,C,u4),K.ink,2.6,u4<1?'6 4':'');
  s+=Dot(B)+Dot(C)+T(B[0]-14,B[1]+4,'B')+T(C[0]+14,C[1]+4,'C');
  return {svg:s,html:t<.98?'':'A と C を結ぶ線は 1本だけ → 形が1つに決まる'}}
/* 1辺とその両端の角 */
function buildASA(f,t){const S=SH.g,A=S.A,B=S.B,C=S.C;let s='';const u1=sg(t,0,.15),u2=sg(t,.18,.4),u3=sg(t,.45,.95);
  s+=L(B,along(B,C,u1),K.red,3);if(u1>=1)s+=tick(B,C,1,K.red);
  if(u2>0){s+=angM(B,C,polar(B,50,ang(B,A)),1,K.blue,22)+angM(C,B,polar(C,50,ang(C,A)),2,K.grn,22);
    s+=L(B,polar(B,60*u2,ang(B,A)),K.gray,1.6,'5 4')+L(C,polar(C,60*u2,ang(C,A)),K.gray,1.6,'5 4');}
  if(u3>0){s+=L(B,along(B,A,ez(u3)),K.ink,2.6)+L(C,along(C,A,ez(u3)),K.ink,2.6);}
  if(u3>=1)s+=Dot(A,K.pink,6)+T(A[0],A[1]-18,'A',K.pink,17);
  s+=Dot(B)+Dot(C)+T(B[0]-14,B[1]+4,'B')+T(C[0]+14,C[1]+4,'C');
  return {svg:s,html:t<.98?'':'2本の線が交わる点 <b>A</b> は 1つだけ → 形が1つに決まる'}}
/* 間の角でないとき（2辺と、間でない角）→ 2通りできる */
function ssa(f,t){const B=[45,195],A=polar(B,150,-35),rr=100,dy=B[1]-A[1],dx=Math.sqrt(rr*rr-dy*dy);const C1=[A[0]-dx,195],C2=[A[0]+dx,195];
  let s='';const u1=sg(t,0,.18),u2=sg(t,.2,.38),u3=sg(t,.42,.72),u4=sg(t,.76,.95);
  s+=L(B,[lerp(B[0],330,u1),195],K.gray,2);
  if(u1>=1)s+=angM(B,[330,195],A,1,K.grn,22);
  if(u2>0)s+=L(B,along(B,A,u2),K.blue,3);
  if(u2>=1)s+=tick(B,A,2,K.blue)+Dot(A)+T(A[0],A[1]-16,'A');
  if(u3>0){const a0=ang(A,C2)-10,a1=ang(A,C1)+10;s+=arcS(A,rr,a0,lerp(a0,a1,u3),K.red,2.2,'5 4');}
  if(u4>0){s+=`<polygon points="${[A,B,C1].map(P=>f1(P[0])+','+f1(P[1])).join(' ')}" fill="#ffe8cc" fill-opacity="${.8*u4}" stroke="${K.or}" stroke-width="2.4"/>`;
    s+=`<polygon points="${[A,B,C2].map(P=>f1(P[0])+','+f1(P[1])).join(' ')}" fill="#e5dbff" fill-opacity="${.5*u4}" stroke="${K.pur}" stroke-width="2.4" stroke-dasharray="6 4"/>`;
    s+=L(A,C1,K.red,3)+L(A,C2,K.red,3)+tick(A,C1,1,K.red)+tick(A,C2,1,K.red)+L(B,along(B,A,1),K.blue,3)+tick(B,A,2,K.blue)+angM(B,[330,195],A,1,K.grn,22);
    s+=Dot(C1,K.or,5)+Dot(C2,K.pur,5)+T(C1[0],C1[1]+16,'C',K.or)+T(C2[0],C2[1]+16,'C′',K.pur)+Dot(A)+T(A[0],A[1]-16,'A');}
  s+=Dot(B)+T(B[0]-12,B[1]+4,'B');
  return {svg:s,html:t<.98?'':'△ABC と △ABC′：同じ材料なのに <b>2通り</b> できてしまう'}}
/* 直角三角形：直角＋他の一辺＋斜辺 → 1つに決まる */
function buildRHS(f,t){const S=SH.r,A=S.A,B=S.B,C=S.C;let s='';const u1=sg(t,0,.15),u2=sg(t,.18,.36),u3=sg(t,.4,.72),u4=sg(t,.76,.95);
  s+=L(C,along(C,A,u1),K.blue,3);if(u1>=1)s+=tick(C,A,2,K.blue)+Dot(A)+T(A[0]-14,A[1],'A');
  if(u2>0){s+=L(C,[lerp(C[0],325,u2),195],K.gray,1.6,'5 4');s+=rightM(C,A,[330,195]);}
  const rA=len(sub(B,A)),aA=ang(A,B);
  if(u3>0){s+=arcS(A,rA,aA-22,aA-22+44*u3,K.red,2.2,'5 4');if(u3<1)s+=L(A,polar(A,rA,aA-22+44*u3),K.red,1.3,'3 3');}
  if(u4>0)s+=L(A,along(A,B,u4),K.red,3)+L(C,along(C,B,u4),K.ink,2.6);
  if(u4>=1)s+=tick(A,B,1,K.red)+Dot(B,K.pink,6)+T(B[0],B[1]+18,'B',K.pink,17)+T(along(A,B,.5)[0]+18,along(A,B,.5)[1]-12,'斜辺',K.red,14);
  s+=Dot(C)+T(C[0]-14,C[1]+6,'C');
  return {svg:s,html:t<.98?'':'交わる点 <b>B</b> は 1つだけ → 形が1つに決まる'}}
/* 直角三角形：斜辺と1つの鋭角 → 残りの角も決まる */
function rha(f,t){const S=SH.r,A=S.A,B=S.B,C=S.C;let s='';const u1=sg(t,0,.2),u2=sg(t,.25,.45),u3=sg(t,.5,.75),u4=sg(t,.8,.95);
  s+=`<polygon points="${[A,B,C].map(P=>f1(P[0])+','+f1(P[1])).join(' ')}" fill="#ffe8cc" stroke="${K.or}" stroke-width="2.4"/>`+rightM(C,A,B);
  s+=T(C[0]+34,C[1]-16,'90°',K.ink,14);
  if(u1>0)s+=L(A,B,K.red,7,'',`opacity="${.45*u1}"`);
  if(u1>=1)s+=tick(A,B,1,K.red)+T(along(A,B,.5)[0]+20,along(A,B,.5)[1]-14,'斜辺',K.red,14);
  if(u2>0)s+=angM(B,A,C,1,K.blue,24)+T(B[0]-52,B[1]-11,'○°',K.blue,15);
  if(u3>0)s+=`<g opacity="${u3}">`+angM(A,B,C,2,K.grn,24)+T(A[0]+18,A[1]+46,'90°−○°',K.grn,14,'start')+'</g>';
  if(u4>0)s+=`<g opacity="${u4}">`+L(A,B,K.pink,4)+'</g>';
  s+=T(A[0]-14,A[1],'A')+T(B[0]+12,B[1]+6,'B')+T(C[0]-14,C[1]+6,'C');
  return {svg:s,html:t<.5?'三角形の角の和は 180°':t<.98?'∠A ＝ 180° − 90° − ○° ＝ 90° − ○°':'斜辺と<b>その両端の角</b>がそろう'}}
const FG={
 pair:{draw:(f,t)=>pairSvg(f,t)},
 drag:{ctl:[{k:'u',lab:'重ねる',min:0,max:100,step:1,u:'%'}],draw:(f,t,v)=>pairSvg(Object.assign({},f,{drag:1}),1,ez((v.u||0)/100))},
 build3:{draw:build3},buildSAS:{draw:buildSAS},buildASA:{draw:buildASA},ssa:{draw:ssa},buildRHS:{draw:buildRHS},rha:{draw:rha},
};
function mkFig(box){let cur=null,raf=0,t0=0,vals={};
 box.innerHTML=`<svg viewBox="0 0 340 250" xmlns="http://www.w3.org/2000/svg" font-family="BIZ UDPGothic,sans-serif"></svg><div class="fi"></div><div class="fc"></div>`;
 const sv=box.querySelector('svg'),fi=box.querySelector('.fi'),fc=box.querySelector('.fc');
 function paint(t){const r=FG[cur.k].draw(cur,t,vals);if(typeof r==='string'){sv.innerHTML=r;fi.innerHTML=cur.cap||''}else{sv.innerHTML=r.svg;fi.innerHTML=r.html||cur.cap||''}}
 function play(){cancelAnimationFrame(raf);const dur=cur.dur||3600;t0=performance.now();const tick=n=>{const t=Math.min(1,(n-t0)/dur);paint(t);if(t<1)raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}
 function set(f){if(!f)return;const sc=FG[f.k];if(!sc){console.warn('vx fig?',f.k);return}cur=f;
  cancelAnimationFrame(raf);fc.innerHTML='';vals={};
  if(sc.ctl){sc.ctl.forEach(c=>{const v=f[c.k]!=null?f[c.k]:c.min;vals[c.k]=v;const lb=document.createElement('label');lb.innerHTML=`${c.lab} <input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${v}"><span>${v}${c.u||''}</span>`;
    const inp=lb.querySelector('input'),sp=lb.querySelector('span');inp.oninput=()=>{vals[c.k]=+inp.value;sp.textContent=inp.value+(c.u||'');paint(1)};fc.appendChild(lb)});
   fc.insertAdjacentHTML('afterbegin','<span style="color:#e64980;font-weight:700;font-size:.9em">👆 つまみを右へ動かしてみよう</span>');paint(1);return}
  const rb=document.createElement('button');rb.textContent='🔁 もう一度うごかす';rb.onclick=play;fc.appendChild(rb);play()}
 return{set,stop:()=>cancelAnimationFrame(raf)}}
/* ===== ポップ ===== */
function open(ex,k0){
  const ov=document.createElement('div');ov.className='vxo';const S=ex.steps;
  ov.innerHTML=`<div class="vxp" role="dialog"><div class="hd"><div class="ava">めたん</div><div class="tt">🔊 ${ex.title}</div><button class="x" data-x>✕ とじる</button></div>
  <div class="qq">${ex.q}</div><div class="stg"><div class="fg"></div><div class="bd"></div></div><div class="bub">▶ を押すと、めたんが一つずつ説明します。</div>
  <div class="qz"></div><div class="bar"><b></b></div>
  <div class="ctl"><button data-p>▶ 解説スタート</button><button class="g" data-b>◀ 前</button><button class="g" data-n>次 ▶</button>
  <span class="dots">${S.map((_,i)=>`<i data-i="${i}"></i>`).join('')}</span></div>
  <div class="ft"><button class="try" data-t>✏️ 練習問題へ</button><span class="cr">VOICEVOX:四国めたん</span></div></div>`;
  document.body.appendChild(ov);document.body.style.overflow='hidden';
  const P=ov.querySelector('.vxp'),bd=P.querySelector('.bd'),bub=P.querySelector('.bub'),qz=P.querySelector('.qz'),bar=P.querySelector('.bar b'),pb=P.querySelector('[data-p]');
  const fig=mkFig(P.querySelector('.fg'));
  const dots=[...P.querySelectorAll('.dots i')];
  const au=new Audio(),fx=new Audio();au.preload='none';
  let cur=-1,playing=false,waitQ=false,lastF=null,tmr=0;
  function board(k){const Lr=[];for(let i=0;i<=k;i++){const s=S[i];if(s.clr)Lr.length=0;if(s.b!=null){if(s.r&&Lr.length)Lr[Lr.length-1]=[s.b,i];else Lr.push([s.b,i]);}}
    bd.innerHTML=Lr.map(([h,i])=>`<div class="ln${i===k?' now pop':''}">${h}</div>`).join('');const n=bd.querySelector('.now');if(n)n.scrollIntoView({block:'nearest'});}
  function figAt(k){let f=null;for(let i=k;i>=0;i--)if(S[i].f){f=S[i].f;break}if(f&&(f!==lastF||S[k].f)){lastF=f;fig.set(f)}}
  function show(k,p){const t=S[k].say,n=Math.round(t.length*p);bub.innerHTML=esc(t.slice(0,n))+'<span class="rest">'+esc(t.slice(n))+'</span>';}
  function setPlay(on){playing=on;P.classList.toggle('play',on);pb.textContent=on?'⏸ 一時停止':(cur>=S.length-1&&au.ended?'↻ もう一度':'▶ つづき');}
  function quiz(k){const q=S[k].quiz;waitQ=true;
    qz.innerHTML=`<div class="k">🤔 ${q.ask||'どれでしょう？'}</div>`+q.opts.map((o,i)=>`<button data-o="${i}">${o}</button>`).join('')+'<div class="hint"></div>';
    qz.classList.add('on');
    qz.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{
      if(!waitQ)return;const i=+b.dataset.o;
      if(i===q.ok){b.classList.add('ok');waitQ=false;fx.src=LIB+'voice/ok.mp3';fx.play().catch(()=>{});
        qz.querySelector('.hint').innerHTML='<span style="color:#2b8a3e">⭕ 正解です！</span>';
        clearTimeout(tmr);tmr=setTimeout(()=>{if(cur===k){qz.classList.remove('on');go(k+1,true);}},1500);}
      else{b.classList.remove('ng');void b.offsetWidth;b.classList.add('ng');fx.src=LIB+'voice/ng.mp3';fx.play().catch(()=>{});
        qz.querySelector('.hint').textContent='💡 '+(q.hint||'もう一度考えてみましょう。');}
    });}
  function go(k,auto){
    if(k<0||k>=S.length)return;clearTimeout(tmr);cur=k;waitQ=false;qz.classList.remove('on');
    dots.forEach((d,i)=>d.classList.toggle('on',i===k));board(k);figAt(k);show(k,0);bar.style.width='0';
    P.querySelector('.try').classList.toggle('on',k===S.length-1);
    au.src=LIB+S[k].a;if(S[k+1]){const n=new Audio();n.preload='auto';n.src=LIB+S[k+1].a;}
    const nq=()=>{if(S[k].quiz)quiz(k);};
    if(auto)au.play().then(()=>setPlay(true)).catch(()=>{show(k,1);setPlay(false);nq();});else{au.pause();show(k,1);setPlay(false);nq();}
  }
  au.addEventListener('timeupdate',()=>{if(!au.duration)return;const r=au.currentTime/au.duration;bar.style.width=(r*100)+'%';show(cur,Math.min(1,r*1.08));});
  au.addEventListener('ended',()=>{show(cur,1);bar.style.width='100%';
    if(S[cur].quiz){setPlay(false);pb.textContent='▶ つづき';quiz(cur);return;}
    if(cur<S.length-1){const c=cur;tmr=setTimeout(()=>{if(playing&&cur===c)go(c+1,true);},S[cur].wait||900);}else setPlay(false);});
  pb.onclick=()=>{if(playing){au.pause();setPlay(false);return;}
    if(cur<0||(cur===S.length-1&&au.ended)){go(0,true);return;}
    if(waitQ)return;if(au.ended){go(cur+1,true);return;}
    au.play().then(()=>setPlay(true)).catch(()=>{});};
  P.querySelector('[data-b]').onclick=()=>go(Math.max(0,cur-1),playing);
  P.querySelector('[data-n]').onclick=()=>go(Math.min(S.length-1,cur+1),playing);
  dots.forEach(d=>d.onclick=()=>go(+d.dataset.i,playing));
  function onKey(e){if(e.key==='Escape')close();}
  const close=()=>{au.pause();fx.pause();fig.stop();clearTimeout(tmr);ov.remove();document.body.style.overflow='';document.removeEventListener('keydown',onKey);};
  document.addEventListener('keydown',onKey);
  P.querySelector('[data-x]').onclick=close;ov.addEventListener('click',e=>{if(e.target===ov)close();});
  P.querySelector('[data-t]').onclick=()=>{close();const q=document.querySelector('#main .card.quiz');if(q)q.scrollIntoView({behavior:'smooth',block:'start'});};
  go(k0||0,true);
}
/* 説明カードにボタンをつける */
function attach(){const m=document.getElementById('main');if(!m)return;
  m.querySelectorAll('.card.lead').forEach(card=>{if(card.querySelector('.vxb'))return;const h=card.querySelector('h2.ch');if(!h)return;
    const ex=Object.values(D).find(x=>x.head===h.textContent.trim());if(!ex)return;
    const b=document.createElement('div');b.className='vxb';
    b.innerHTML=`<div class="ava">めたん</div><span class="t">音声と動く図で解説</span><button>▶ ポップ解説をひらく</button><span class="cr">VOICEVOX:四国めたん</span>`;
    b.querySelector('button').onclick=()=>open(ex,0);h.after(b);
    if(ex.rows){const tr=[...card.querySelectorAll('table.cond tr')].filter(r=>r.querySelector('td'));
      tr.forEach((r,i)=>{if(ex.rows[i]==null)return;const td=r.querySelector('td');const x=document.createElement('button');x.className='vxr';x.textContent='🔊 この条件を解説';x.onclick=()=>open(ex,ex.rows[i]);td.appendChild(document.createElement('br'));td.appendChild(x);});}
  });}
function boot(){const m=document.getElementById('main');if(!m)return;attach();new MutationObserver(attach).observe(m,{childList:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(boot,0));else boot();
window.VXC_open=(k,s)=>D[k]&&open(D[k],s||0);
})();
