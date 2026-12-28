// Visor: plano, 3D, zoom, selección y recorrido
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],IMG=window.IMAGENES||{};
const V=$('#visor'),L=$('#lienzo'),X=$('#esc'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,movil=()=>L.clientWidth<620;
const E={e:'cp',f:0,v:2,sel:null,z:1,px:0,py:0,rx:0,rz:0,rx3:56,rz3:-32,c:!movil(),m:true};
const donde=id=>{for(const e in PLANOS)for(let i=0;i<PLANOS[e].fl.length;i++){const r=PLANOS[e].fl[i].R.find(r=>r.id===id);if(r)return{e,i,r};}};
var pinta=(s)=>`--c:${COL[s.col][0]};--on:${COL[s.col][1]}`;
let P=[],t3=0;
// en pantallas anchas el plano se tumba para que se vea más grande
let anim=false;const base=()=>E.f>=0&&L.clientWidth>L.clientHeight*1.12?-90:0;
function monta(){const B=PLANOS[E.e],q=E.f<0?B.fl.map((_,i)=>i):[E.f],g=!!base();P=q.map(i=>({i,...planta(E.e,i,{gira:g})}));P.g=g;L.classList.toggle('gir',g);X.innerHTML=P.map(p=>p.html+(E.f<0?`<span class="tit">${p.f.n}</span>`:'')).join('')+'<canvas id="m3"></canvas>'+P.map(p=>p.f.R.map(r=>`<button type="button" class="e3" data-id="${r.id}" style="${pinta(POR[r.id])}">${POR[r.id].n}</button>`).join('')).join('');P.forEach(p=>p.b3=bloques(p.f));P.forEach((p,j)=>{p.el=X.querySelectorAll('.planta')[j];p.t=X.querySelectorAll('.tit')[j];});marca();encaja();}
// coloca cada planta para que quepa entera, también inclinada
function encaja(){if(L.clientWidth<60||L.clientHeight<60)return;if(E.v===2&&!anim){E.rz=base();if(P.g!==!!E.rz)return monta();}const W=L.clientWidth,H=L.clientHeight,k=PLANOS[E.e].k,a=E.rz*Math.PI/180,b=E.rx*Math.PI/180,n=P.length,mz=ALTO/k,col=n>1&&movil();
 P.forEach(p=>{const [X0,Y0,X1,Y1]=p.f.box,ex=n>1||E.v===3||!E.c?m1(k,.5):m1(k,1.9);p.w=X1-X0+2*ex;p.h=Y1-Y0+2*ex;});
 const w=Math.max(...P.map(p=>p.w)),h=Math.max(...P.map(p=>p.h)),bw=w*Math.abs(Math.cos(a))+h*Math.abs(Math.sin(a)),bh=(w*Math.abs(Math.sin(a))+h*Math.abs(Math.cos(a)))*Math.cos(b)+mz*Math.sin(b)*1.6;
 const pad=n>1?28:14,pie=n>1?44:movil()&&V.classList.contains('lat')?0:56,s=col?Math.min((W-pad*2)/bw,(H-pad*2-pie*n)/(bh*n)):Math.min((W-pad*2)/(bw*n),(H-pad*2-pie)/bh);
 P.forEach((p,j)=>{const u=(j-(n-1)/2),cx=W/2+(col?0:u*bw*s),cy=(H-pie)/2+(col?-u*(bh*s+pie):0)+mz*Math.sin(b)*s*.45,pw=p.vb[2]*s,ph=p.vb[3]*s,o=p.el.style;
  o.width=pw+'px';o.height=ph+'px';o.setProperty('--s',s);o.setProperty('--h',(E.rx/56*mz*s).toFixed(2)+'px');o.setProperty('--rx',-E.rx+'deg');o.setProperty('--rz',-E.rz+'deg');
  o.transform=`translate(${cx-pw/2}px,${cy-ph/2}px) rotateX(${E.rx}deg) rotateZ(${E.rz}deg)`;
  p.c=[cx,cy,s];
  if(p.t){p.t.style.left=cx+'px';p.t.style.top=Math.min(cy+bh*s/2+4,H-70)+'px';}});
 if(E.rx>.5)muros();$('.regla').style.width=5/k*s*E.z+'px';X.style.transform=`translate(${E.px}px,${E.py}px) scale(${E.z})`;}
const m1=(k,v)=>v/k;
// ---- vista 3D: muros macizos cortados a media altura, dibujados en un lienzo (sin librerías) ----
const ALTO=1.5,ALFE=.8;
function bloques(f){const k=PLANOS[E.e].k,r=([a,b,c,d])=>[[a,b],[c,b],[c,d],[a,d]],o=[];const mete=(p,alto,t)=>{let s=0;p.forEach((q,j)=>{const n=p[(j+1)%p.length];s+=q[0]*n[1]-n[0]*q[1];});o.push({p:s<0?[...p].reverse():p,h:alto/k,t});};
 f.W.forEach(w=>mete(r(w),ALTO));f.Q.forEach(q=>mete(q,ALTO));f.G.forEach(g=>mete(r(g),ALFE,1));f.C.forEach(([x,y,c])=>{const t=(c?.24:.2)/k;mete(c?Array.from({length:14},(_,i)=>[+x+t*Math.cos(i*Math.PI/7),+y+t*Math.sin(i*Math.PI/7)]):[[+x-t,+y-t],[+x+t,+y-t],[+x+t,+y+t],[+x-t,+y+t]],ALTO);});return o;}
function muros(){const cv=$('#m3'),W=L.clientWidth,H=L.clientHeight,q=Math.min(3,(devicePixelRatio||1)*1.6);if(cv.width!==Math.round(W*q)||cv.height!==Math.round(H*q)){cv.width=Math.round(W*q);cv.height=Math.round(H*q);cv.style.width=W+'px';cv.style.height=H+'px';}
 const g=cv.getContext('2d');g.setTransform(q,0,0,q,0,0);g.clearRect(0,0,W,H);const a=E.rz*Math.PI/180,b=E.rx*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),sube=Math.min(1,E.rx/40);
 const tapa=(p,c)=>{g.beginPath();p.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=c;g.lineWidth=.6;g.stroke();};
 const et=[];P.forEach(P1=>{const[cx,cy,s]=P1.c,vb=P1.vb,mx=vb[0]+vb[2]/2,my=vb[1]+vb[3]/2,pr=(x,y,z)=>{const u=(x-mx)*s,v=(y-my)*s;return[cx+u*ca-v*sa,cy+(u*sa+v*ca)*cb-z*s*sube*sb,u*sa+v*ca];};
  const ca1=[],al=[];P1.b3.forEach(o=>{const n=o.p.length;for(let i=0;i<n;i++){const A=o.p[i],B=o.p[(i+1)%n],nx=B[1]-A[1],ny=A[0]-B[0],l=Math.hypot(nx,ny)||1,fy=(nx*sa+ny*ca)/l,fx=(nx*ca-ny*sa)/l;if(fy<=.001)continue;const p=pr(A[0],A[1],0),r=pr(B[0],B[1],0),t=Math.round(o.t?226-20*fx:200-34*fx);ca1.push({d:(p[2]+r[2])/2,p:[p,r,pr(B[0],B[1],o.h),pr(A[0],A[1],o.h)],c:`rgb(${t-6},${t-2},${t+6})`});}
   const top=o.p.map(v=>pr(v[0],v[1],o.h));if(o.t)ca1.push({d:Math.max(...top.map(v=>v[2]))+.01,p:top,c:'#fff',l:1});else al.push(top);});
  ca1.sort((x,y)=>x.d-y.d).forEach(f=>{tapa(f.p,f.c);if(f.l){g.strokeStyle='#151515';g.lineWidth=.9;g.stroke();}});al.forEach(p=>tapa(p,'#151515'));
  P1.f.R.forEach(r=>{const v=pr(r.l[0],r.l[1],0);et.push({n:X.querySelector(`.e3[data-id="${r.id}"]`),x:v[0],y:v[1]});});});
 // etiquetas sin pisarse
 et.forEach(o=>{o.w=o.n.offsetWidth/2+3;o.h=o.n.offsetHeight/2+2;});for(let t=0;t<30;t++){let m=0;for(let i=0;i<et.length;i++)for(let j=i+1;j<et.length;j++){const A=et[i],B=et[j],ox=A.w+B.w-Math.abs(A.x-B.x),oy=A.h+B.h-Math.abs(A.y-B.y);if(ox>0&&oy>0){const d=(A.y<B.y?-1:1)*oy/2;A.y+=d;B.y-=d;m=1;}}if(!m)break;}
 et.forEach(o=>{o.x=Math.max(o.w,Math.min(W-o.w,o.x));o.n.style.transform=`translate(${o.x-o.w+3}px,${o.y-o.h+2}px)`;});}
function mueve(){X.style.transform=`translate(${E.px}px,${E.py}px) scale(${E.z})`;const s=parseFloat(P[0].el.style.getPropertyValue('--s'));$('.regla').style.width=5/PLANOS[E.e].k*s*E.z+'px';}
function zoom(q,x=L.clientWidth/2,y=L.clientHeight/2){const z=Math.max(1,Math.min(6,E.z*q)),r=z/E.z;E.px=x-(x-E.px)*r;E.py=y-(y-E.py)*r;E.z=z;if(z===1)E.px=E.py=0;L.style.touchAction=z>1||E.v===3?'none':'';mueve();}
function gira3(v){E.v=v;L.classList.add('v3');const a=[E.rx,E.rz],b=v===3?[E.rx3,E.rz3]:[0,base()],t0=performance.now(),id=++t3;anim=true;E.z=1;E.px=E.py=0;
 const p=t=>{if(id!==t3)return;const u=quieto?1:Math.min(1,(t-t0)/750),q=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;E.rx=a[0]+(b[0]-a[0])*q;E.rz=a[1]+(b[1]-a[1])*q;encaja();if(u<1)requestAnimationFrame(p);else{anim=false;L.classList.toggle('v3',v===3);encaja();}};requestAnimationFrame(p);botones();}
function marca(){X.classList.toggle('hay3',!!E.sel);X.querySelectorAll('.e3').forEach(n=>n.classList.toggle('on',n.dataset.id===E.sel));P.forEach(p=>{const r=p.f.R.find(r=>r.id===E.sel),el=p.el;el.classList.toggle('hay',!!r);el.querySelectorAll('[data-id],[data-m]').forEach(n=>n.classList.toggle('on',(n.dataset.id||n.dataset.m)===E.sel));
  el.querySelector('.marca').setAttribute('d',r?poli(r.p):'');const ru=el.querySelector('.ruta'),i=el.querySelector('.ini'),t=el.querySelector('.pto');if(p.stop)p.stop();
  ru.setAttribute('d',r?'M'+r.r.map(q=>q.join(' ')).join('L'):'');i.style.display=t.style.display=r?'':'none';if(!r)return;
  i.setAttribute('cx',r.r[0][0]);i.setAttribute('cy',r.r[0][1]);const T=ru.getTotalLength();ru.style.strokeDasharray=T;let vivo=true;p.stop=()=>vivo=false;const t0=performance.now();
  const f=now=>{if(!vivo||!el.isConnected)return;const u=quieto?1:Math.min(1,(now-t0)/1500),q=1-Math.pow(1-u,2),c=ru.getPointAtLength(T*q);ru.style.strokeDashoffset=T*(1-q);t.setAttribute('cx',c.x);t.setAttribute('cy',c.y);if(u<1)requestAnimationFrame(f);};requestAnimationFrame(f);});}
function botones(){const B=PLANOS[E.e];$$('#edi button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.e===E.e));$('#pla').innerHTML=B.fl.map((f,i)=>`<button type="button" data-f="${i}" aria-pressed="${E.f===i}">${f.n.replace('Planta de c','C').replace('Planta baja','Baja').replace(' planta','')}</button>`).join('')+`<button type="button" data-f="-1" aria-pressed="${E.f<0}">Todas</button>`;
 $$('#vis button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===E.v));L.classList.toggle('todas',E.f<0);L.classList.toggle('nc',!E.c);L.classList.toggle('nm',!E.m);$('#bC').setAttribute('aria-pressed',E.c);$('#bM').setAttribute('aria-pressed',E.m);
 $('#leT').textContent=E.f<0?B.n:B.fl[E.f].n;$('#leE').textContent='5 metros';}
function va(o){Object.assign(E,o,{z:1,px:0,py:0});L.style.touchAction='';botones();monta();}
const lleg=(e,i)=>i===0?(e==='cp'?'Desde la entrada de Casa Pinardi.':'Desde la entrada de recepción.'):`Sube por la escalera hasta la ${PLANOS[e].fl[i].n.toLowerCase()}. El recorrido empieza ahí.`;
const historia=(s,sin)=>`${sin?'':'<h3>'+(s.lugar?'Qué es':s.id==='gris'?'La historia de Gris':s.id==='auxiliadora'?'Quién es':'Su historia')+'</h3>'}${s.h.map(p=>`<p>${p}</p>`).join('')}<p class="dato">${s.d}</p>`;
function panel(){const s=POR[E.sel];if(!s){const B=PLANOS[E.e];$('#panel').innerHTML=`<div class="dir"><button type="button" class="dc" aria-label="Cerrar el directorio">×</button><h2>Directorio</h2><input type="search" id="bus" placeholder="Busca un nombre o una sala" aria-label="Busca un nombre o una sala"><div id="lis"></div></div>`;$('#bus').oninput=lista;lista();$('#panel').scrollTop=0;return;}
 const d=donde(s.id);$('#panel').innerHTML=`<div class="ficha" style="${pinta(s)}"><div class="ca"><button type="button" class="dc" aria-label="Cerrar la ficha">×</button><button type="button" id="vol">Ver todas las salas</button><p>${s.s}</p><h2>${s.n}</h2><p>${s.a}. ${s.y}</p></div>${IMG[s.id]?`<img${s.lugar?' class="lu"':''} src="${IMG[s.id]}" alt="${s.n}">`:''}<div class="tx"><h3>Por qué esta sala</h3><p>${s.r}</p>${historia(s)}<div class="lleg">${lleg(d.e,d.i)}</div></div></div>`;$('#panel').scrollTop=0;$('#vol').onclick=()=>{elige(null);lat(V.classList.contains('full'));};}
const llano=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function lista(){const q=llano($('#bus').value.trim());let h='';Object.entries(PLANOS).sort(([a])=>a===E.e?-1:1).forEach(([e,B])=>B.fl.forEach(f=>{const r=f.R.map(r=>POR[r.id]).filter(s=>!q||llano(s.n+' '+s.s+' '+s.a).includes(q));if(r.length)h+=`<h3>${B.n}, ${f.n.toLowerCase()}</h3><ul>${r.map(s=>`<li style="${pinta(s)}"><button type="button" data-ir="${s.id}"><i></i><b>${s.n}</b><span>${s.s}</span></button></li>`).join('')}</ul>`;}));$('#lis').innerHTML=h||'<p>No hay ninguna sala con ese nombre.</p>';}
// ---- pantalla completa ----
let mio=false;
const lat=si=>{V.classList.toggle('sd',!E.sel);if(V.classList.contains('lat')!==!!si){V.classList.toggle('lat',!!si);if(P.length)encaja();}};
function abreFull(dir){if(V.classList.contains('full')){lat(!!E.sel||dir);return;}V.classList.add('full');V.setAttribute('role','dialog');V.setAttribute('aria-modal','true');V.setAttribute('aria-label','Planos de las salas');document.documentElement.style.overflow='hidden';lat(!!E.sel||dir);E.z=1;E.px=E.py=0;encaja();$('#bX').focus({preventScroll:true});try{history.pushState({plano:1},'');mio=true;}catch(e){}}
function cierraFull(){if(!V.classList.contains('full'))return;V.classList.remove('full','lat');['role','aria-modal','aria-label'].forEach(a=>V.removeAttribute(a));document.documentElement.style.overflow='';E.z=1;E.px=E.py=0;encaja();panel();$('#planos').scrollIntoView({behavior:'instant',block:'start'});if(mio){mio=false;try{history.back();}catch(e){}}}
addEventListener('popstate',()=>{if(mio){mio=false;cierraFull();}});
$('#bF').onclick=()=>abreFull();$('#bX').onclick=cierraFull;$('#bD').onclick=()=>{panel();lat(true);const b=$('#bus');if(b&&!movil())b.focus();};
document.addEventListener('click',e=>{if(e.target.closest('[data-full]')){e.preventDefault();abreFull();}else if(e.target.closest('.dc')){elige(null);lat(false);}});
function elige(id,ver){E.sel=id;if(id){const d=donde(id);if(d.e!==E.e||(E.f>=0&&d.i!==E.f)){va({e:d.e,f:d.i});}else marca();}else marca();panel();if(ver)abreFull();else if(V.classList.contains('full'))lat(!!id);}
// eventos
$('#edi').onclick=e=>{const b=e.target.closest('button');if(b){E.sel=null;va({e:b.dataset.e,f:E.f<0?-1:0});panel();}};
$('#pla').onclick=e=>{const b=e.target.closest('button');if(b){const f=+b.dataset.f;if(E.sel&&f>=0&&donde(E.sel).i!==f){E.sel=null;panel();}va({f});}};
$('#vis').onclick=e=>{const b=e.target.closest('button');if(b&&+b.dataset.v!==E.v)gira3(+b.dataset.v);};
$('#bC').onclick=()=>{E.c=!E.c;botones();encaja();};$('#bM').onclick=()=>{E.m=!E.m;botones();};
$('#zM').onclick=()=>zoom(1.5);$('#zm').onclick=()=>zoom(1/1.5);$('#z0').onclick=()=>{E.z=1;E.px=E.py=0;if(E.v===3){E.rx=E.rx3;E.rz=E.rz3;}L.style.touchAction='';encaja();};
const dd=new Map();let mov=0,pin=0;
L.addEventListener('pointerdown',e=>{if(e.target.closest('.ctl,.bd'))return;dd.set(e.pointerId,[e.clientX,e.clientY]);mov=0;pin=0;});
addEventListener('pointermove',e=>{const a=dd.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];mov+=Math.abs(dx)+Math.abs(dy);dd.set(e.pointerId,[e.clientX,e.clientY]);
 if(dd.size===2){const[p,q]=[...dd.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]),b=L.getBoundingClientRect();if(pin)zoom(d/pin,(p[0]+q[0])/2-b.left,(p[1]+q[1])/2-b.top);pin=d;return;}
 if(mov<6)return;L.classList.add('mv');if(E.v===3&&E.z===1){E.rz-=dx*.35;E.rx=Math.max(20,Math.min(72,E.rx-dy*.25));encaja();}else if(E.z>1){E.px+=dx;E.py+=dy;mueve();}});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,e=>{dd.delete(e.pointerId);pin=0;L.classList.remove('mv');}));
L.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();const b=L.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.006),e.clientX-b.left,e.clientY-b.top);},{passive:false});
L.addEventListener('click',e=>{if(e.target.closest('.ctl,.bd'))return;if(mov>6&&e.detail)return;const b=e.target.closest('[data-id]');elige(b?(b.dataset.id===E.sel?null:b.dataset.id):null);});
document.addEventListener('click',e=>{const b=e.target.closest('[data-ir]');if(b)elige(b.dataset.ir,!b.closest('.panel')||(movil()&&!V.classList.contains('full')));});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(E.sel)elige(null);else if(V.classList.contains('lat'))lat(false);else cierraFull();});
new ResizeObserver(()=>P.length&&encaja()).observe(L);
{const d=document.documentElement;try{const t=localStorage.getItem('db-theme');if(t)d.dataset.theme=t;}catch(e){}
$('#thm').onclick=()=>{const o=(d.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))==='dark'?'light':'dark';d.dataset.theme=o;try{localStorage.setItem('db-theme',o)}catch(e){}};}
// fichas
$('#fichas').innerHTML=Object.values(PLANOS).map(B=>B.fl.map(f=>`<h3 class="pl">${B.n}, ${f.n.toLowerCase()}</h3><div class="gr">${f.R.map(r=>{const s=POR[r.id];return`<article class="fi" style="${pinta(s)}">${IMG[s.id]?`<img${s.lugar?' class="lu"':''} src="${IMG[s.id]}" alt="${s.n}" loading="lazy">`:''}<div class="cc"><h4>${s.n}</h4><p>${s.a}. ${s.y}</p><p>${s.s}</p></div><div class="tx"><p>${s.q}</p><details><summary>Leer ${s.lugar?'la historia':'su historia'}</summary>${historia(s,1)}</details><h3>Por qué esta sala</h3><p>${s.r}</p></div><button type="button" data-ir="${s.id}">Ver en el plano</button></article>`;}).join('')}</div>`).join('')).join('');
$('#fu').innerHTML=FUENTES.map(([t,u])=>`<a href="${u}">${t}</a>`).join('; ')+'. Los retratos son ilustraciones hechas con inteligencia artificial, no imágenes históricas.';
if(movil())E.rz3=-16;
botones();monta();panel();
// enlace directo a una sala: salas.html#sala-magone
const porHash=()=>{const m=location.hash.match(/^#sala-(\w+)/);if(m&&POR[m[1]])elige(m[1],true);};addEventListener('hashchange',porHash);porHash();
