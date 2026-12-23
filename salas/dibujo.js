// Dibuja una planta a partir de PLANOS. Todas las medidas de trazo van en metros (m()) para que los dos edificios se vean igual.
const COL={red:['#E2231A','#fff'],teal:['#00857F','#fff'],blue:['#2E6DB4','#fff'],orange:['#F39200','#151515'],purple:['#8B2D5F','#fff']};
const POR=Object.fromEntries(SALAS.map(s=>[s.id,s]));
const EJES={cp:{x:[43,501,880],y:[53,270,702,1135,1555,1780]},rv:{x:[50,226,595,960,1328,1504],y:[55,357,748,1112,1477,1866,2230]}};
// sitio del rótulo cuando el plano se ve tumbado
const TUMBADO={donbosco:[1152,577],savio:[1152,943],buzzetti:[1152,1310],rinaldi:[1152,1689],garelli:[350,936],besucco:[400,1360],cafasso:[400,1741],rua:[330,2055],barolo:[500,668],sales:[410,690],auxiliadora:[410,1570],comollo:[1160,1673],bordone:[705,903],'Despacho 1':[285,378],'Despacho 2':[285,633],'Recepción':[95,1960]};
const dentro=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c;}return c;};
const poli=p=>'M'+p.map(q=>q.join(' ')).join('L')+'Z';
const caja=p=>{const x=p.map(q=>q[0]),y=p.map(q=>q[1]);return[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)];};
const es=n=>n.toFixed(2).replace('.',',');

function mueble(f,m){const[t,x,y,w,h,r]=f,R=(a,b,c,d,q=.05)=>`<rect x="${a}" y="${b}" width="${c}" height="${d}" rx="${m(q)}"/>`,O=(a,b,c)=>`<circle cx="${a}" cy="${b}" r="${c}"/>`,s=m(.42);
 const g=(c,rot=r||0)=>`<g transform="translate(${x} ${y})${rot?` rotate(${rot})`:''}">${c}</g>`,silla=(a,b)=>R(a-s/2,b-s/2,s,s,.1)+`<path d="M${a-s/2} ${b+s*.32}h${s}"/>`;
 switch(t){
 case'mesa':return g(R(-w/2,-h/2,w,h)+(w>m(.95)?silla(-w/4,h/2+s*.62)+silla(w/4,h/2+s*.62):silla(0,h/2+s*.62)));
 case'pc':return g(R(-w/2,-h/2,w,h)+R(-w*.36,-h*.3,w*.26,h*.22,.01)+R(w*.1,-h*.3,w*.26,h*.22,.01)+silla(-w/4,h/2+s*.62)+silla(w/4,h/2+s*.62));
 case'reunion':return g(R(-w/2,-h/2,w,h,.12)+[-.33,0,.33].map(k=>silla(k*w,h/2+s*.62)+`<g transform="rotate(180)">${silla(k*w,h/2+s*.62)}</g>`).join(''));
 case'redonda':return g(O(0,0,w*.62)+[0,90,180,270].map(a=>`<g transform="rotate(${a+45})">${silla(0,w*.62+s*.62)}</g>`).join(''),0);
 case'sofa':return g(R(-w/2,-h/2,w,h,.12)+R(-w/2+h*.25,-h*.2,w-h*.5,h*.7,.06));
 case'pizarra':return `<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" class="ll"/>`;
 case'pingpong':return g(R(-w/2,-h/2,w,h,.01)+`<path d="M0 ${-h/2-m(.12)}V${h/2+m(.12)}M${-w/2} 0H${w/2}"/>`,0);
 case'futbolin':return g(R(-w/2,-h/2,w,h,.04)+[-.3,-.1,.1,.3].map(k=>`<path d="M${k*w} ${-h*.75}V${h*.75}"/>`).join(''),0);
 case'camilla':return g(R(-w/2,-h/2,w,h,.1)+R(-w*.32,-h*.42,w*.64,h*.18,.06)+O(w*.95,-h*.2,s*.42),0);
 case'tocador':return g(R(-w/2,-h/2,w,h,.02)+[-.375,-.125,.125,.375].map(k=>R(k*w-m(.25),-h*.1,m(.5),h*.3,.02)).join(''),0);
 case'silla':return g(O(0,0,s*.62)+R(-s*.4,-s*.4,s*.8,s*.8,.12),0);
 case'lavacabezas':return g(R(-s*1.5,-s*.55,s*1.7,s*1.1,.12)+O(s*.8,0,s*.5),0);
 case'estante':return g(R(-w/2,-h/2,w,h,.01)+Array.from({length:7},(_,i)=>`<path d="M${-w/2+w*(i+1)/8} ${-h/2}v${h}"/>`).join('')+`<path d="M${-w/2} ${-h/2}L${w/2} ${h/2}" opacity=".5"/>`,0);
 case'barra':return `<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}"/>`;
 case'pila':return g(R(-s*.55,-s*.55,s*1.1,s*1.1,.08)+O(0,0,s*.16),0);
 case'banco':return g(R(-w/2,-h/2,w,h,.04)+`<path d="M${-w/2} 0H${w/2}"/>`,0);
 case'macetero':return g(O(0,0,w*.9)+[0,60,120].map(a=>`<path transform="rotate(${a})" d="M${-w*.6} 0H${w*.6}"/>`).join(''),0);
 case'pavimento':{let d='';for(let a=x+m(1);a<w;a+=m(1))d+=`M${a} ${y}V${h}`;for(let a=y+m(1);a<h;a+=m(1))d+=`M${x} ${a}H${w}`;return `<path d="${d}" opacity=".45"/>`;}
 case'ascensor':return g(R(-w/2,-h/2,w,h,.02)+`<path d="M${-w/2} ${-h/2}L${w/2} ${h/2}M${w/2} ${-h/2}L${-w/2} ${h/2}"/>`,0);
 case'wc':return g(R(-m(.19),m(.08),m(.38),m(.17),.03)+`<ellipse cx="0" cy="${-m(.12)}" rx="${m(.17)}" ry="${m(.23)}"/>`);
 case'lav':return g(`<ellipse cx="0" cy="0" rx="${m(.27)}" ry="${m(.2)}"/>`+O(0,-m(.06),m(.03)));
 case'uri':return g(`<path d="M${-m(.17)} ${m(.15)}H${m(.17)}V0a${m(.17)} ${m(.17)} 0 0 0 ${-m(.34)} 0Z"/>`);
 }return'';}

// tamaño del rótulo según la sala
function rotulo(r,m,g){const S=POR[r.id],b=caja(r.p),A=b[2]-b[0],B=b[3]-b[1],w=g?B:A,h=g?A:B,lin=[];S.n.split(' ').forEach(t=>{const u=lin[lin.length-1];if(u&&(u.length<4||t.length<4)&&(u+' '+t).length<11)lin[lin.length-1]=u+' '+t;else lin.push(t);});
 const mx=Math.max(...lin.map(t=>t.length)),fs=Math.min(w*.84/(mx*.72),h*.8/(lin.length+1.2),m(.95),w*.92/(S.s.length*.27));return{lin,fs,w:Math.max(mx*.72*fs,S.s.length*.24*fs)+m(.1),h:(lin.length+.7)*fs};}

function planta(e,i,{capas=1,cotas=true,gira=false}={}){
 const B=PLANOS[e],f0=B.fl[i],pon=r=>gira&&r.l&&TUMBADO[r.id||r.n]?{...r,l:TUMBADO[r.id||r.n]}:r,f=gira?{...f0,R:f0.R.map(pon),O:f0.O.map(pon)}:f0,[X0,Y0,X1,Y1]=f.box,m=v=>v/B.k,M=m(1.9),vb=[X0-M,Y0-M,X1-X0+2*M,Y1-Y0+2*M],st=(w,x='')=>`fill="none" stroke="#151515" stroke-width="${m(w)}" ${x}`;
 const muros=[...f.W.map(([a,b,c,d])=>`M${a} ${b}H${c}V${d}H${a}Z`),...f.Q.map(q=>{let s=0;q.forEach((p,j)=>{const n=q[(j+1)%q.length];s+=p[0]*n[1]-n[0]*p[1];});return poli(s<0?[...q].reverse():q);})].join('');
 const pil=f.C.map(([x,y,r])=>{const t=m(r?.24:.2);return r?`M${+x-t} ${y}a${t} ${t} 0 1 1 ${2*t} 0a${t} ${t} 0 1 1 ${-2*t} 0Z`:`M${+x-t} ${+y-t}h${2*t}v${2*t}h${-2*t}Z`;}).join('');
 // suelos
 let s=`<rect class="so" x="${X0}" y="${Y0}" width="${X1-X0}" height="${Y1-Y0}" fill="#ECEEF2"/>`;
 f.O.forEach(o=>{s+=`<path d="${poli(o.p)}" fill="#ECEEF2"/>`;});
 f.R.forEach(r=>{s+=`<path class="sala" data-id="${r.id}" d="${poli(r.p)}" fill="${COL[POR[r.id].col][0]}"/>`;});
 // escaleras, rampas y líneas finas
 let d='';f.S.forEach(([a,b,c,h,n,dir])=>{const q=(c-a)/n;d+=`<rect x="${a}" y="${b}" width="${c-a}" height="${h-b}" fill="#fff"/>`;let z='';for(let j=0;j<=n;j++)z+=`M${a+q*j} ${b}V${h}`;const y=(b+h)/2,x1=dir==='r'?a+q*.5:c-q*.5,x2=dir==='r'?c-q*.6:a+q*.6,g=dir==='r'?-1:1;d+=`<path d="${z}" ${st(.018)}/><path d="M${x1} ${y}H${x2}m${g*m(.2)} ${-m(.13)}L${x2} ${y}l${g*m(.2)} ${m(.13)}" ${st(.03)}/>`;});
 f.T.forEach(t=>{const[k,a,b,c,h]=t;if(k==='ramp'){const v=a===c,z=m(.16);d+=`<path d="M${a} ${b}L${c} ${h}${v?`m${-z} ${h<b?z:-z}L${c} ${h}l${z} ${h<b?z:-z}`:`m${-z} ${-z}L${c} ${h}l${-z} ${z}`}" ${st(.03)}/><circle cx="${a}" cy="${b}" r="${m(.06)}" fill="#151515"/>`;}});
 if(f.L.length)d+=`<path d="${f.L.map(([a,b,c,h])=>`M${a} ${b}L${c} ${h}`).join('')}" ${st(.018)}/>`;
 // mobiliario: claro sobre las salas de color
 const cajas=f.R.map(r=>{const t=rotulo(r,m,gira),w=gira?t.h:t.w,h=gira?t.w:t.h;return[r.l[0]-w/2,r.l[1]-h/2,r.l[0]+w/2,r.l[1]+h/2];}),pisa=x=>!['pizarra','pavimento'].includes(x[0])&&cajas.some(b=>{const w=(x[5]%180?x[4]:x[3])||m(.8),h=(x[5]%180?x[3]:x[4])||m(.8),g=x[0]==='redonda'?w*1.3:0;return x[1]+w/2+g>b[0]&&x[1]-w/2-g<b[2]&&x[2]+h/2+m(.5)+g>b[1]&&x[2]-h/2-g<b[3];});
 const mu={};f.F.forEach(x=>{if(pisa(x))return;const cx=x[0]==='pavimento'?(x[1]+x[3])/2:x[1],cy=x[0]==='pavimento'?(x[2]+x[4])/2:x[2],r=f.R.find(r=>dentro(r.p,cx,cy)),c=r?COL[POR[r.id].col][1]:'#7B818C';(mu[(r?r.id:'')+'|'+c]??=[]).push(mueble(x,m));});
 const mob=`<g class="mob">${Object.entries(mu).map(([k,v])=>{const[id,c]=k.split('|');return`<g data-m="${id}" fill="${c}" fill-opacity="${id?.13:.05}" stroke="${c}" stroke-opacity="${id?.62:.9}" stroke-width="${m(.024)}" stroke-linejoin="round">${v.join('')}</g>`;}).join('')}</g>`;
 // ventanas
 const vid=f.G.map(([a,b,c,h])=>{const ho=c-a>h-b,y=(b+h)/2,x=(a+c)/2;return`<rect x="${a}" y="${b}" width="${c-a}" height="${h-b}" fill="#fff" stroke="#151515" stroke-width="${m(.022)}"/><path d="${ho?`M${a} ${y}H${c}`:`M${x} ${b}V${h}`}" ${st(.022)}/>`;}).join('');
 // puertas: hoja y giro
 const pu=f.D.map(([hx,hy,cx,cy,ox,oy])=>{const r=Math.hypot(ox-hx,oy-hy),z=(cx-hx)*(oy-hy)-(cy-hy)*(ox-hx);return`<path d="M${hx} ${hy}L${cx} ${cy}A${r} ${r} 0 0 ${z>0?1:0} ${ox} ${oy}Z" fill="#fff" fill-opacity=".9"/><path d="M${cx} ${cy}A${r} ${r} 0 0 ${z>0?1:0} ${ox} ${oy}" ${st(.02)}/><path d="M${hx} ${hy}L${ox} ${oy}" ${st(.055)}/>`;}).join('');
 // ejes y cotas
 let ej='';const E=EJES[e],xa=Y0-m(1.35),ya=X0-m(1.35),R=m(.34),tx=(x,y,t,k=.34,rot=0)=>`<text x="${x}" y="${y}" font-size="${m(k)}" text-anchor="middle" dominant-baseline="central" ${rot?`transform="rotate(${rot} ${x} ${y})"`:''}>${t}</text>`;
 const dd=`stroke-dasharray="${m(.5)} ${m(.12)} ${m(.08)} ${m(.12)}"`;
 E.x.forEach((x,j)=>{ej+=`<path d="M${x} ${xa+R}V${Y1+m(.95)}" ${st(.014,dd+' opacity=".5"')}/><circle cx="${x}" cy="${xa}" r="${R}" ${st(.03)}/>`+tx(x,xa,'ABCDEF'[j]);if(j){const p=E.x[j-1],y=Y1+m(.8);ej+=`<path d="M${p} ${y}H${x}" ${st(.02)}/>`+tx((x+p)/2,y+m(gira?.52:.27),es((x-p)*B.k),.3);}ej+=`<path d="M${x-m(.12)} ${Y1+m(.92)}l${m(.24)} ${-m(.24)}" ${st(.045)}/>`;});
 E.y.forEach((y,j)=>{ej+=`<path d="M${ya+R} ${y}H${X1+m(.95)}" ${st(.014,dd+' opacity=".5"')}/><circle cx="${ya}" cy="${y}" r="${R}" ${st(.03)}/>`+tx(ya,y,j+1);if(j){const p=E.y[j-1],x=X1+m(.8);ej+=`<path d="M${x} ${p}V${y}" ${st(.02)}/>`+tx(x+m(.27),(y+p)/2,es((y-p)*B.k),.3,-90);}ej+=`<path d="M${X1+m(.68)} ${y+m(.12)}l${m(.24)} ${-m(.24)}" ${st(.045)}/>`;});
 const svg=(c,x='')=>`<svg viewBox="${vb.join(' ')}" aria-hidden="true" ${x}>${c}</svg>`;
 const lab=f.R.map(r=>{const S=POR[r.id],{lin,fs}=rotulo(r,m,gira);
  return`<button type="button" class="et" data-id="${r.id}" style="left:${((r.l[0]-vb[0])/vb[2]*100).toFixed(2)}%;top:${((r.l[1]-vb[1])/vb[3]*100).toFixed(2)}%;--f:${fs.toFixed(1)};--c:${COL[S.col][0]};--on:${COL[S.col][1]}"><b>${lin.join('<br>')}</b><small>${S.s}</small></button>`;}).join('');
 const lo=f.O.filter(o=>o.l&&o.n).map(o=>`<span class="es" style="left:${((o.l[0]-vb[0])/vb[2]*100).toFixed(2)}%;top:${((o.l[1]-vb[1])/vb[3]*100).toFixed(2)}%;--f:${m(.27).toFixed(1)}">${o.n}</span>`).join('');
 return{vb,f,html:`<div class="planta" data-i="${i}" style="aspect-ratio:${vb[2]}/${vb[3]}">
  ${svg(`${cotas?`<g class="cotas" fill="#151515" font-family="DM Sans" font-weight="600">${ej}</g>`:''}${s}${d}${mob}<path class="marca" fill="none" stroke="#151515" stroke-width="${m(.14)}" stroke-linejoin="round"/>${vid}${pu}`,'class="base"')}
  ${Array.from({length:capas},(_,j)=>svg(`<path d="${muros}${pil}" fill="${j===capas-1?'#151515':j<2?'#3A3D45':'#575C67'}"/>`,`class="capa" style="--z:${(j+1)/capas}"`)).join('')}
  ${svg(`<path class="ruta" fill="none" stroke="#FFD23F" stroke-width="${m(.2)}" stroke-linecap="round" stroke-linejoin="round"/><circle class="ini" r="${m(.24)}" fill="#151515" stroke="#FFD23F" stroke-width="${m(.1)}"/><circle class="pto" r="${m(.27)}" fill="#FFD23F" stroke="#151515" stroke-width="${m(.08)}"/>`,'class="sobre"')}
  ${lo}${lab}</div>`};}
