const JL=["Grundlagen","Studienstufe 1","Studienstufe 2"],LVN=["","unsicher","geht so","sicher"];
let AR={},N=[],M={};
const ANG={A:0,S:2.094,L:4.189},KEY="mathe-abi-hh-v2",KP="mathe-abi-hh-prefs";
function init(d){
 AR=d.bereiche;
 N=d.themen.map(t=>({id:t.id,name:t.name,st:t.stufe,a:t.bereich,dep:t.baut_auf||[],e:!!t.nur_eA,j:t.jahr,m:t.modul||"",mn:t.modulname||"",w:t.wahl||"",c:t.kompetenzen.map(k=>({t:k.text,e:(t.nur_eA||k.eA)?1:0,b:k.beispiel||""}))}));
 M=Object.fromEntries(N.map(n=>[n.id,n]));
 N.forEach(n=>n.dep.forEach(x=>(M[x].fol=M[x].fol||[]).push(n.id)));
 const g={};N.forEach(n=>{const k=n.a+n.st;(g[k]=g[k]||[]).push(n)});
 Object.values(g).forEach(l=>l.forEach((n,i)=>{const t=(i-(l.length-1)/2)*(n.a=="B"?95:88),r=n.a=="B"?0:70+Math.max(0,n.st-3)*18,a=n.a=="B"?0:ANG[n.a];
 n.p=[r*Math.cos(a)-t*Math.sin(a),n.st*52-208,r*Math.sin(a)+t*Math.cos(a)]}))}
const S={yaw:.7,pitch:.3,zoom:1,sel:null,j:null,ga:false,w:"",tab:"d",lv:{},todo:false,nx:new Set,gp:new Set};
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
try{S.lv=JSON.parse(ls.get(KEY)||"null")||(()=>{const o=JSON.parse(ls.get("mathe-abi-hh-v1")||"{}");for(const k in o)o[k]=3;return o})()}catch(e){}
try{const p=JSON.parse(ls.get(KP)||"{}");S.ga=!!p.ga;S.w=p.w||""}catch(e){}
const save=()=>ls.set(KEY,JSON.stringify(S.lv)),savePrefs=()=>ls.set(KP,JSON.stringify({ga:S.ga,w:S.w}));
const $=s=>document.querySelector(s),cv=$("#cv"),ctx=cv.getContext("2d"),css=getComputedStyle(document.documentElement),V=n=>css.getPropertyValue(n).trim();
const hid=n=>(S.ga&&n.e)||(S.w&&n.w&&n.w!=S.w),vis=()=>N.filter(n=>!hid(n));
const cnt=n=>{let t=0,d=0,u=0,g=0;n.c.forEach((c,i)=>{if(S.ga&&c.e)return;t++;const v=S.lv[n.id+"."+i];if(v==3)d++;else if(v==2)g++;else if(v==1)u++});return[d,t,u,g]};
const mast=n=>{const[d,t,u,g]=cnt(n);return t?(d*3+g*2+u)/(3*t):1};
const rel=(id,key,set)=>{(M[id][key]||[]).forEach(x=>{if(!set.has(x)&&!hid(M[x])){set.add(x);rel(x,key,set)}})};
let hits=[],anc=new Set,des=new Set;
const reduce=!!(matchMedia("(prefers-reduced-motion:reduce)").matches);
function draw(){
 const dpr=devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;
 if(cv.width!=w*dpr||cv.height!=h*dpr){cv.width=w*dpr;cv.height=h*dpr}
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
 const cy=Math.cos(S.yaw),sy=Math.sin(S.yaw),cp=Math.cos(S.pitch),sp=Math.sin(S.pitch),sc=Math.min(w,h*1.15)/760*S.zoom,L=vis();
 L.forEach(n=>{const[x,y,z]=n.p,x1=x*cy-z*sy,z1=x*sy+z*cy,y1=y*cp-z1*sp,z2=y*sp+z1*cp,f=1000/(1000+z2);n.sx=w/2+x1*sc*f;n.sy=h/2-y1*sc*f;n.f=f*sc;n.z=z2});
 const zs=L.map(n=>n.z),zmin=Math.min(...zs),zr=(Math.max(...zs)-zmin)||1;L.forEach(n=>n.d=(n.z-zmin)/zr);
 const lit=id=>!S.sel||id==S.sel||anc.has(id)||des.has(id),jo=n=>S.j==null||n.j==S.j,pl=n=>S.nx.has(n.id)||S.gp.has(n.id),fade=n=>{if(!jo(n))return .15;if(S.sel)return lit(n.id)?1-.3*n.d:.15;if(S.todo)return pl(n)?1:.12;const f=.1+.9*Math.pow(1-n.d,1.4);return pl(n)?Math.max(f,.8):f};
 const ink=V("--ink"),bg=V("--tank"),acc=V("--accent");
 const P3=(x,y,z)=>{const x1=x*cy-z*sy,z1=x*sy+z*cy,y1=y*cp-z1*sp,z2=y*sp+z1*cp,f=1000/(1000+z2);return[w/2+x1*sc*f,h/2-y1*sc*f]};
 ctx.strokeStyle=acc;[[250,.45],[160,.28],[70,.2]].forEach(([R,al])=>{ctx.beginPath();for(let k=0;k<=72;k++){const a=k/72*6.2832,p=P3(R*Math.cos(a),-240,R*Math.sin(a));k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])}ctx.globalAlpha=al;ctx.lineWidth=1.2;ctx.stroke()});
 [0,2.094,4.189].forEach(a=>{const p=P3(0,-240,0),q=P3(250*Math.cos(a),-240,250*Math.sin(a));ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.globalAlpha=.25;ctx.stroke()});
 ctx.lineWidth=1;
 L.forEach(n=>n.dep.forEach(d=>{const m=M[d];if(hid(m))return;const on=S.sel&&lit(n.id)&&lit(d)&&(n.id==S.sel||d==S.sel||(anc.has(n.id)||n.id==S.sel)&&(anc.has(d)||d==S.sel)||(des.has(d)||d==S.sel)&&(des.has(n.id)||n.id==S.sel));
  ctx.globalAlpha=(S.j!=null&&!(jo(n)&&jo(m)))?.05:S.sel?(on?.9:.07):S.todo?(pl(n)&&pl(m)?.6:.04):.3*(1-.92*(n.d+m.d)/2);ctx.strokeStyle=on?V("--c"+n.a):ink;ctx.lineWidth=on?2:Math.max(.5,1.2*(1-.6*(n.d+m.d)/2));
  ctx.beginPath();ctx.moveTo(m.sx,m.sy);ctx.lineTo(n.sx,n.sy);ctx.stroke();
  const ang=Math.atan2(n.sy-m.sy,n.sx-m.sx),mx=(m.sx+n.sx)/2,my=(m.sy+n.sy)/2;
  ctx.beginPath();ctx.moveTo(mx+Math.cos(ang)*6,my+Math.sin(ang)*6);ctx.lineTo(mx-Math.cos(ang-.5)*5,my-Math.sin(ang-.5)*5);ctx.lineTo(mx-Math.cos(ang+.5)*5,my-Math.sin(ang+.5)*5);ctx.closePath();ctx.fillStyle=ctx.strokeStyle;ctx.fill()}));
 hits=[];
 [...L].sort((a,b)=>b.z-a.z).forEach(n=>{
  const r=Math.max(4.5,11*n.f*(1-.35*n.d)),col=V("--c"+n.a),[d,t,u,g]=cnt(n),rt=d+u+g,fr=t?rt/t:0,mn=rt?(d*3+g*2+u)/rt:0,fc=V(mn>=2.5?"--lv3":mn>=1.67?"--lv2":"--lv1");
  ctx.globalAlpha=fade(n);ctx.shadowColor=col;ctx.shadowBlur=fade(n)>.6?12:0;
  ctx.beginPath();ctx.arc(n.sx,n.sy,r,0,7);ctx.fillStyle=bg;ctx.fill();
  ctx.lineWidth=2.5;ctx.strokeStyle=col;ctx.setLineDash(n.e?[4,3]:[]);ctx.stroke();ctx.setLineDash([]);
  if(fr>0){ctx.beginPath();ctx.moveTo(n.sx,n.sy);ctx.arc(n.sx,n.sy,r-3.5,-1.5708,-1.5708+6.2832*fr);ctx.closePath();ctx.fillStyle=fc;ctx.fill()}
  if(n.id==S.sel){ctx.beginPath();ctx.arc(n.sx,n.sy,r+5,0,7);ctx.lineWidth=2;ctx.strokeStyle=ink;ctx.stroke()}
  ctx.shadowBlur=0;
  if(S.nx.has(n.id)){const pu=reduce?.5:(Math.sin(performance.now()/450)+1)/2;ctx.beginPath();ctx.arc(n.sx,n.sy,r+6+pu*5,0,7);ctx.lineWidth=2;ctx.strokeStyle=acc;ctx.globalAlpha=.45+.55*pu;ctx.stroke();ctx.globalAlpha=fade(n)}
  if(S.gp.has(n.id)){const bx=n.sx+r*.85,by=n.sy-r*.85,rd=V("--lv1");ctx.beginPath();ctx.arc(n.sx,n.sy,r+5,0,7);ctx.setLineDash([3,3]);ctx.lineWidth=2;ctx.strokeStyle=rd;ctx.stroke();ctx.setLineDash([]);
   ctx.beginPath();ctx.arc(bx,by,7,0,7);ctx.fillStyle=rd;ctx.fill();ctx.fillStyle="#fff";ctx.font="700 10px system-ui,sans-serif";ctx.textAlign="center";ctx.fillText("!",bx,by+3.5)}
  ctx.font="600 "+(14-7.5*n.d+(S.sel&&lit(n.id)?1:0)).toFixed(1)+"px system-ui,sans-serif";ctx.textAlign="center";ctx.lineWidth=3;ctx.strokeStyle=bg;ctx.fillStyle=S.nx.has(n.id)?acc:ink;
  ctx.strokeText(n.name,n.sx,n.sy+r+13);ctx.fillText(n.name,n.sx,n.sy+r+13);
  hits.push({n,r:r+4})});
 ctx.globalAlpha=1}
const chk=n=>n.c.map((c,i)=>{if(S.ga&&c.e)return"";const k=n.id+"."+i,v=S.lv[k]||0;
 return `<div class="c"><span class="ct">${c.t}${c.e?'<b class="ea">eA</b>':""}</span><span class="lv" role="group" aria-label="Selbsteinschätzung">${[1,2,3].map(l=>`<button class="l${l}${v==l?" s":""}" data-k="${k}" data-l="${l}" aria-pressed="${v==l}" aria-label="${LVN[l]}" title="${LVN[l]}"></button>`).join("")}</span>${c.b?`<details class="bsp"><summary>Beispiel</summary><div>${c.b}</div></details>`:""}</div>`}).join("");
const chips=l=>l.filter(i=>!hid(M[i])).map(i=>`<button data-go="${i}">${M[i].name}</button>`).join("")||'<span class="cnt">keine</span>';
function renderDetail(){
 const n=M[S.sel],el=$("#detail");
 if(!n){el.innerHTML='<p class="lab">Klicke im Netz ein Thema an. Dann siehst du, was du vorher können musst (nach unten) und worauf es aufbaut (nach oben).</p>';return}
 el.innerHTML=`<h2 style="color:var(--c${n.a})">${n.name}${n.e?'<b class="ea">nur eA</b>':""}</h2><div class="cnt">${AR[n.a]} · ${JL[n.j]}${n.m?" · Modul "+n.m+(n.mn?" ("+n.mn+")":""):""}${n.w?" · Wahlpflicht":""} · <span data-cnt="${n.id}"></span> sicher</div>
 <div class="lab">Das musst du vorher können</div><div class="chips">${chips(n.dep)}</div>
 <div class="lab">Darauf baut auf</div><div class="chips">${chips(n.fol||[])}</div>
 <div class="lab">Meine Einschätzung</div><div class="lg"><i class="l1"></i>unsicher <i class="l2"></i>geht so <i class="l3"></i>sicher</div>${chk(n)}`}
function renderTree(){
 $("#tree").innerHTML=Object.keys(AR).map(a=>`<details><summary><b style="color:var(--c${a})">${AR[a]}</b><span class="cnt" data-ar="${a}"></span></summary>${vis().filter(n=>n.a==a&&(S.j==null||n.j==S.j)).sort((x,y)=>x.st-y.st).map(n=>`<details><summary data-sel="${n.id}"><span>${n.name}${n.e?'<b class="ea">eA</b>':""}</span><span class="cnt" data-cnt="${n.id}"></span></summary>${chk(n)}</details>`).join("")}</details>`).join("")}
function plan(){
 const L=vis(),m=Object.fromEntries(L.map(n=>[n.id,mast(n)])),rated=n=>{const c=cnt(n);return c[0]+c[2]+c[3]>0},dp=n=>n.dep.filter(i=>m[i]!==undefined);
 if(!L.some(rated))return{m,gap:{},gl:[],none:1,nx:L.filter(n=>n.j===0).sort((a,b)=>a.st-b.st).slice(0,5)};
 const nx=L.filter(n=>m[n.id]<.85&&dp(n).every(i=>m[i]>=.6)).sort((a,b)=>a.st-b.st||m[a.id]-m[b.id]).slice(0,5);
 const gap={};L.filter(rated).forEach(n=>{const s=new Set;rel(n.id,"dep",s);s.forEach(g=>{if(m[g]<.5)(gap[g]=gap[g]||[]).push(n.name)})});
 return{m,gap,none:0,nx,gl:Object.keys(gap).sort((a,b)=>gap[b].length-gap[a].length).slice(0,5)}}
function renderNext(){
 const P=plan(),li=(n,why)=>`<li><button data-go="${n.id}" style="border-color:var(--c${n.a})">${n.name}</button><span class="cnt">${why}</span></li>`;
 let h='<p class="note">Die Empfehlung entsteht aus deiner Selbsteinschätzung. Ein Thema gilt als „bereit“, wenn seine Voraussetzungen zu mindestens 60 % sitzen. Im Netz pulsieren die nächsten Schritte, Lücken sind mit „!“ markiert.</p>';
 if(P.none)h+='<div class="lab">Starte hier</div><ul class="nx">'+P.nx.map(n=>li(n,"Grundlage")).join("")+'</ul><p class="note">Bewerte ein paar Kompetenzen, dann wird die Empfehlung genauer.</p>';
 else{
  h+='<div class="lab">Als Nächstes sinnvoll</div><ul class="nx">'+(P.nx.map(n=>li(n,"Stand "+Math.round(100*P.m[n.id])+" %")).join("")||'<li class="cnt">Gerade nichts offen. Prüfe die Lücken unten.</li>')+'</ul>';
  h+='<div class="lab">Erst festigen</div><ul class="nx">'+(P.gl.map(g=>li(M[g],"fehlt für: "+P.gap[g].slice(0,3).join(", ")+(P.gap[g].length>3?" …":""))).join("")||'<li class="cnt">Keine auffälligen Lücken.</li>')+'</ul>'}
 $("#next").innerHTML=h}
function renderTodo(P){
 const b=(n,c)=>`<button data-go="${n.id}" class="${c}">${n.name}</button>`;
 let h='<div class="lab">Jetzt dran</div><div class="chips">'+(P.nx.slice(0,3).map(n=>b(n,"tn")).join("")||'<span class="cnt">nichts offen</span>')+'</div>';
 if(P.gl.length)h+='<div class="lab">Erst festigen</div><div class="chips">'+P.gl.slice(0,3).map(g=>b(M[g],"tg")).join("")+'</div>';
 $("#todo").innerHTML=h}
function counts(){
 const P=plan();S.nx=new Set(P.nx.map(n=>n.id));S.gp=new Set(P.gl);renderTodo(P);
 document.querySelectorAll("[data-sel]").forEach(e=>e.setAttribute("data-mk",S.nx.has(e.dataset.sel)?"n":S.gp.has(e.dataset.sel)?"g":""));
 document.querySelectorAll("[data-cnt]").forEach(e=>{const[d,t]=cnt(M[e.dataset.cnt]);e.textContent=d+"/"+t});
 let html="",TD=0,TT=0;
 Object.keys(AR).forEach(a=>{let d=0,t=0,u=0,g=0;vis().filter(n=>n.a==a).forEach(n=>{const c=cnt(n);d+=c[0];t+=c[1];u+=c[2];g+=c[3]});TD+=d;TT+=t;
  document.querySelectorAll('[data-ar="'+a+'"]').forEach(e=>e.textContent=d+"/"+t);
  const p=x=>t?100*x/t:0;
  html+=`<div><b style="color:var(--c${a})">${AR[a]}</b><br>${d} sicher · ${g} geht so · ${u} unsicher · ${t} gesamt<div class="track"><i style="width:${p(d)}%;background:var(--lv3)"></i><i style="width:${p(g)}%;background:var(--lv2)"></i><i style="width:${p(u)}%;background:var(--lv1)"></i></div></div>`});
 $("#prog").innerHTML=html;$("#pct").textContent="Sicher: "+(TT?Math.round(100*TD/TT):0)+" %";
 if(S.tab=="n")renderNext()}
function select(id){S.sel=id;anc=new Set;des=new Set;if(id){rel(id,"dep",anc);rel(id,"fol",des)}
 renderDetail();counts();draw()}
function tab(t){S.tab=t;document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("on",b.dataset.t==t));$("#detail").hidden=t!="d";$("#tree").hidden=t!="t";$("#next").hidden=t!="n";if(t=="n")renderNext()}
function all(){if(S.sel&&hid(M[S.sel]))S.sel=null;select(S.sel);renderTree();counts()}
function syncUI(){const g=$("#ga");g.classList.toggle("on",S.ga);g.setAttribute("aria-pressed",S.ga);document.querySelectorAll(".wb").forEach(b=>b.classList.toggle("on",b.dataset.w===S.w))}
function buildPrint(){
 let h=`<h1>Mathe-Abitur Hamburg: Checkliste</h1><p class="pm">${S.ga?"nur gA":"gA und eA"} · ${S.w?"Wahlpflicht Modul "+S.w:"beide Wahlmodule"} · Stand ${new Date().toLocaleDateString("de-DE")} · ■ = meine Einschätzung</p>`;
 Object.keys(AR).forEach(a=>{const L=vis().filter(n=>n.a==a).sort((x,y)=>x.st-y.st||x.j-y.j);if(!L.length)return;
  h+=`<h2>${AR[a]}</h2>`+L.map(n=>`<section><h3>${n.name}${n.e?" (nur eA)":""}<small>${JL[n.j]}${n.m?" · Modul "+n.m:""}</small></h3><table><thead><tr><th>Kompetenz</th><th>unsicher</th><th>geht so</th><th>sicher</th></tr></thead><tbody>${n.c.map((c,i)=>{if(S.ga&&c.e)return"";const v=S.lv[n.id+"."+i]||0;return`<tr><td>${c.t}${c.e?" (eA)":""}</td>${[1,2,3].map(l=>`<td>${v==l?"■":"□"}</td>`).join("")}</tr>`}).join("")}</tbody></table></section>`).join("")});
 $("#print").innerHTML=h}
addEventListener("beforeprint",buildPrint);
document.addEventListener("click",e=>{
 const lb=e.target.closest(".lv button");
 if(lb){const k=lb.dataset.k,l=+lb.dataset.l;if(S.lv[k]==l)delete S.lv[k];else S.lv[k]=l;save();
  document.querySelectorAll('.lv button[data-k="'+k+'"]').forEach(b=>{const on=S.lv[k]==+b.dataset.l;b.classList.toggle("s",on);b.setAttribute("aria-pressed",on)});counts();draw();return}
 const g=e.target.closest("[data-go]");if(g){select(g.dataset.go);tab("d")}
 const s=e.target.closest("[data-sel]");if(s)select(s.dataset.sel);
 const jb=e.target.closest(".jb");if(jb){S.j=jb.dataset.j===""?null:+jb.dataset.j;document.querySelectorAll(".jb").forEach(b=>b.classList.toggle("on",b===jb));renderTree();counts();draw()}
 const wb=e.target.closest(".wb");if(wb){S.w=wb.dataset.w;savePrefs();syncUI();all()}
 const t=e.target.closest(".tab");if(t)tab(t.dataset.t)});
$("#ga").onclick=()=>{S.ga=!S.ga;savePrefs();syncUI();all()};
$("#reset").onclick=()=>{S.yaw=.7;S.pitch=.3;S.zoom=1;draw()};
$("#prn").onclick=()=>print();
$("#todo-btn").onclick=e=>{S.todo=!S.todo;e.currentTarget.classList.toggle("on",S.todo);e.currentTarget.setAttribute("aria-pressed",S.todo);draw()};
let lt=0;(function loop(t){if(t-lt>40){lt=t;if(!reduce&&S.nx.size&&!document.hidden)draw()}requestAnimationFrame(loop)})(0);
const P=new Map;let moved=0,pd=0;
cv.addEventListener("pointerdown",e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);moved=0;if(P.size==2){const[a,b]=[...P.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
cv.addEventListener("pointermove",e=>{if(!P.has(e.pointerId))return;const o=P.get(e.pointerId),dx=e.clientX-o[0],dy=e.clientY-o[1];P.set(e.pointerId,[e.clientX,e.clientY]);
 if(P.size==2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)S.zoom=Math.min(2.6,Math.max(.5,S.zoom*d/pd));pd=d;moved=9}
 else{moved+=Math.abs(dx)+Math.abs(dy);S.yaw+=dx*.008;S.pitch=Math.min(1.3,Math.max(-.3,S.pitch+dy*.006))}draw()});
cv.addEventListener("pointerup",e=>{P.delete(e.pointerId);if(moved<5&&!P.size){const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 const h=hits.filter(h=>Math.hypot(h.n.sx-x,h.n.sy-y)<h.r).sort((a,b)=>a.n.z-b.n.z)[0];select(h?h.n.id:null);if(h)tab("d")}});
cv.addEventListener("pointercancel",e=>P.delete(e.pointerId));
cv.addEventListener("wheel",e=>{e.preventDefault();S.zoom=Math.min(2.6,Math.max(.5,S.zoom*Math.exp(-e.deltaY*.001)));draw()},{passive:false});
new ResizeObserver(draw).observe(cv);matchMedia("(prefers-color-scheme:dark)").addEventListener("change",draw);
fetch("themen.json").then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{init(d);syncUI();all()}).catch(()=>{$("#detail").innerHTML='<p class="lab">Die Datei themen.json konnte nicht geladen werden. Bitte die Seite über einen Webserver öffnen (nicht per Doppelklick) und prüfen, ob die JSON-Datei gültig ist.</p>'});
