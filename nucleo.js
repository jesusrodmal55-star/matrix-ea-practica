/* Utilidades, estado compartido y cálculos */
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r2=n=>Math.round(+(n*100).toFixed(6))/100,$m=n=>{n=r2(+n||0);return(n<0?'-':'')+'$'+Math.abs(n).toLocaleString('es-MX',{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2})};
const sum=(a,f)=>r2(a.reduce((s,x)=>s+(+f(x)||0),0)),MS='ene feb mar abr may jun jul ago sep oct nov dic'.split(' '),fd=s=>{const[y,m,d]=s.split('-');return +d+' '+MS[m-1]+(y==='2026'?'':' '+y)},P=s=>s.split('-').map(Number);
const dif=(a,b)=>{const p=P(a),q=P(b);return Math.round((Date.UTC(p[0],p[1]-1,p[2])-Date.UTC(q[0],q[1]-1,q[2]))/864e5)},addM=(s,n)=>{const[y,m,d]=P(s),u=new Date(Date.UTC(y,m-1+n+1,0)).getUTCDate();return new Date(Date.UTC(y,m-1+n,Math.min(d,u))).toISOString().slice(0,10)};
const plano=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ICO={cli:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 5a3.5 3.5 0 010 6.5M18 14.5c2 .8 3 2.7 3 5.5"/>',bus:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',ing:'<path d="M12 19V5M6 11l6-6 6 6"/>',egr:'<path d="M12 5v14M6 13l6 6 6-6"/>',com:'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 15.5l7-7M9 9h.01M15 15h.01"/>',cxc:'<path d="M4 6h16v12H4zM4 10h16M8 15h3"/>',cxp:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',inv:'<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>',pos:'<path d="M5 7h14l-1 13H6zM9 7a3 3 0 016 0"/>',crm:'<path d="M4 5h4v14H4zM10 5h4v9h-4zM16 5h4v6h-4z"/>',kpi:'<circle cx="9" cy="14" r="5.5"/><circle cx="17" cy="7" r="3.5"/><circle cx="18.5" cy="17.5" r="2"/>',gen:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/>',usr:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',sal:'<path d="M14 4H5v16h9M10 12h11M17 8l4 4-4 4"/>',cas:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',mas:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',cor:'<path d="M12 20S4 15 4 9a4 4 0 018-1 4 4 0 018 1c0 6-8 11-8 11z"/>',
medal:'<circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/>',heart:'<path d="M12 20S4 15 4 9a4 4 0 018-1 4 4 0 018 1c0 6-8 11-8 11zM6 12h3l2-3 2 5 1-2h4"/>',whistle:'<circle cx="9" cy="14" r="5.5"/><path d="M9 8.5h12v4h-7M9 4v2"/>',coin:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M15 9c-2-2-6-1-6 1s6 2 6 4-4 3-6 1"/>',drop:'<path d="M12 3s7 7 7 12a7 7 0 01-14 0c0-5 7-12 7-12z"/>',basket:'<path d="M3 10h18l-2 10H5zM8 10l3-6M16 10l-3-6"/>',bag:'<path d="M5 8h14l1 13H4zM8 8a4 4 0 018 0"/>',crane:'<path d="M7 21V4l13 3H4M7 4L4 7M17 7v5M15 12h4v4h-4zM4 21h7"/>',car:'<path d="M3 16v-4l3-6h12l3 6v4zM3 12h18"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>'};
const ic=(k,c='ic')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"${c==='ic'?'':' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'}>${ICO[k]}</svg>`;
const logo=(e,t)=>`<span class="logo" style="${t?'--t:'+t+'px;':''}background:${e.logo?'#fff':e.a};color:${e.ai}">${e.logo?`<img src="logos/${e.logo}.jpg" alt="" draggable="false">`:ic(e.ic,'x')}</span>`;
/* la burbuja: el personaje de la casa */
const cara=(k,c='currentColor')=>{const o={bien:'<circle cx="22" cy="18" r="3.5" fill="C"/><circle cx="42" cy="18" r="3.5" fill="C"/><path d="M21 28q11 11 22 0" X/>',quieta:'<circle cx="22" cy="18" r="3.5" fill="C"/><circle cx="42" cy="18" r="3.5" fill="C"/><path d="M24 31h16" X/>',mal:'<path d="M17 19q5 4 10 0M37 19q5 4 10 0" X/><ellipse cx="32" cy="32" rx="4" ry="5" fill="C"/>',fiesta:'<path d="M17 19q5-6 10 0M37 19q5-6 10 0" X/><path d="M20 26h24q-2 13-12 13T20 26z" fill="C"/>'}[k];return `<svg viewBox="0 0 64 46" aria-hidden="true">${o.replaceAll('C"',c+'"').replaceAll('X/>',`fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`)}</svg>`};
const bola=(k,t,bg,c)=>`<span style="width:${t}px;height:${t}px;border-radius:50%;background:${bg};display:grid;place-items:center;flex:none">${cara(k,c).replace('<svg ',`<svg style="width:${t*.66}px" `)}</span>`;
const marca=`<span class="marca"><svg viewBox="0 0 46 46" aria-hidden="true">${[0,1,2,3,4,5,6,7,8].map(i=>`<circle cx="${8+i%3*15}" cy="${8+(i/3|0)*15}" r="6" fill="${i===4?'#FFC83D':[0,2,6,8].includes(i)?'#fff':'#7F8BE8'}"/>`).join('')}</svg>Matrix EA</span>`;
/* ---- eventos: lo que se captura en la demo ---- */
let EV=[],W,db=null;const pend=new Map(),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const ROL={admin:'Administración general',gerente:'Gerente',ventas:'Ventas',personal:'Personal'};
const SECS={cli:'Clientes',ing:'Ingresos',egr:'Egresos',com:'Comisiones',cxc:'Cuentas por cobrar',cxp:'Cuentas por pagar',inv:'Inventario',pos:'Punto de venta',crm:'CRM',kpi:'KPIs'};
const PERM={admin:Object.keys(SECS),gerente:['cli','ing','com','cxc','inv','pos','crm','kpi'],ventas:['cli','com','cxc','inv','pos','crm','kpi'],personal:['kpi']};
let S={v:'portada',u:'',emp:'',sec:'',tab:'adm',r:1,d1:MES+'-01',d2:HOY,med:'',q:'',sub:'',car:[],mp:'Efectivo',mes:MES,per:'',cta:'',qp:'',cat:'',tc:'',ref:'',pm:'',cu:'',pg:[],mo:'Ajuste de mensualidad',pa:'in',au:'',qv:''};
let V={p:'swipe',i:0,si:[],n:'',tel:'',c4:'',pref:'Transferencia',t:'hoy',vio:[]};
try{const x=JSON.parse(localStorage.getItem('comal333r'));if(x)V={...V,...x}}catch(_){}
const guardaV=()=>{try{localStorage.setItem('comal333r',JSON.stringify(V))}catch(_){}};
const dl=t=>{const d=new Date(t),s=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');return s>HOY?HOY:s<'2026-12-26'?'2026-12-26':s};
function build(){const B=structuredClone({...BASE,mov:[]});B.mov=[...BASE.mov];let nc=0;W={...B,pgc:[],cat:Object.fromEntries(EMP.map(e=>[e.id,e.cat.map(c=>({...c}))])),usr:USR.map(u=>({...u,e:[...u.e]})),fac:[],ven:[]};
 const it=(e,k)=>W.cat[e]?.find(c=>c.k===k),mov=o=>W.mov.push({des:'',cta:'',fp:'',fol:'',...o}),por=(l,id)=>W[l].find(x=>x.id===id);
 for(const e of[...EV].sort((a,b)=>a.ts<b.ts?-1:1))try{const D=dl(e.ts);switch(e.t){
  case'venta':if(EM[e.emp]&&it(e.emp,e.k))W.sol.push({id:e.id,emp:e.emp,k:e.k,ven:e.ven,cli:e.cli,tel:e.tel,m:+e.m||it(e.emp,e.k).ini,ref:e.ref||'',cta:e.cta||'',pr:e.pr,f:e.f||D,est:'pend',fa:'',pag:0});break;
  case'si':{const s=por('sol',e.sid);if(!s||s.est!=='pend')break;s.est='si';s.fa=D;s.fol=e.fol||'';const c=it(s.emp,s.k);if(!c.r?.ret&&!e.fol)mov({id:'m'+e.id,emp:s.emp,f:D,t:'in',con:c.n,des:s.cli+' · Proyecto 333',m:s.m,med:e.med,cta:e.cta,fp:e.fp,fol:e.ref});nuevoCli(s,c);break}
  case'no':{const s=por('sol',e.sid);if(s&&s.est==='pend'){s.est='no';s.mot=e.mot}break}
  case'cobro':{const fol='C-'+String(++nc).padStart(4,'0'),tt=sum(e.l,l=>l.p*l.q)||1;e.l.forEach((l,i)=>{const c=it(e.emp,l.k),im=r2(l.p*l.q);if(c?.st!=null)c.st-=l.q;let q=im;e.pg.forEach((g,j)=>{const m=j===e.pg.length-1?r2(q):r2(im*g.m/tt);q=r2(q-m);if(m>0)mov({id:e.id+i+'-'+j,emp:e.emp,f:D,t:g.med==='Sin cobro'?'sc':'in',con:l.n||c?.n||'Venta',des:[l.q>1?l.q+' piezas':'',e.cli,g.med==='Sin cobro'?'autorizó '+g.au:''].filter(Boolean).join(' · '),m,med:g.med,cta:g.med==='Sin cobro'?g.mo:g.cta,fp:g.fp||'',fol,ref:g.ref||''})});if(l.x){const x=por('cxc',l.x);if(x){x.ab=r2(Math.min(x.tot,x.ab+im));if(x.nt){x.np=Math.min(x.nt,x.np+l.q);x.v=addD(x.v,15*l.q)}}}if(l.so){const s=por('cli',l.so);if(s){s.ok=true;s.u=D}}if(c&&e.ven)W.ven.push({emp:e.emp,k:l.k,q:l.q,m:l.p,p:e.ven,f:D,cli:e.cli})});break}
  case'cnt':{const c=it(e.emp,e.k);if(c){c.st=Math.max(0,+e.n);c.min=c.min??Math.max(3,Math.ceil((c.v||4)/4))}break}
  case'egr':mov({id:e.id,emp:e.emp,f:e.f,t:'eg',con:e.con,des:e.des,m:+e.m,med:e.med,cta:e.cta||e.med});break;
  case'con':W.cat[e.emp].push({k:e.id,n:e.n,p:+e.p,ini:+e.p,t:e.tt,des:e.des,r:null,...(e.tt==='Producto'?{st:+e.st||0,min:3}:{}),...(e.rec?{rec:1}:{})});break;
  case'reg':{const c=it(e.emp,e.k);if(c)c.r=e.r;break}
  case'st':{const c=it(e.emp,e.k);if(c)c.st=Math.max(0,c.st+e.n);break}
  case'ab':{const x=por(e.l==='cxp'?'cxp':'cxc',e.xid);if(!x)break;const m=Math.min(+e.m,x.tot-x.ab);x.ab=r2(x.ab+m);mov({id:'m'+e.id,emp:x.emp,f:D,t:e.l==='cxp'?'eg':'in',con:e.l==='cxp'?'Pago a proveedor':'Abono de crédito',des:x.n,m,med:e.med,cta:e.med==='Efectivo'?ctaDe(x.emp,'Efectivo'):e.med==='Bancos'?ctaDe(x.emp,'Transferencia'):'Goola'});break}
  case'cli':W.cli.push({id:e.id,n:e.n,tel:e.tel,us:[{emp:e.emp,k:e.k,d:D}],ok:true});break;
  case'crm':W.crm.push({id:e.id,emp:e.emp,n:e.n,q:e.q,et:0,nota:e.nota});break;
  case'crmv':{const x=por('crm',e.xid);if(x)x.et=Math.max(0,Math.min(3,x.et+e.n));break}
  case'bur':W.burb.push({id:e.id,emp:e.emp,p:e.p,pu:e.pu,t:e.tx,est:'activa',f0:D,f1:''});break;
  case'burv':{const x=por('burb',e.xid);if(x&&x.est!=='explotada'){x.est=e.est;if(e.est==='explotada')x.f1=D}break}
  case'bono':W.bono[e.emp+'|'+e.p]=+e.m;break;
  case'acc':{const u=por('usr',e.uid);if(u)u.e=e.si?[...new Set([...u.e,e.emp])]:u.e.filter(x=>x!==e.emp);break}
  case'usr':if(!por('usr',e.uid))W.usr.push({id:e.uid,n:e.n,rol:e.rol,e:e.e});break;
  case'cdat':{const c=por('cli',e.cid);if(c){c.tel=e.tel;c.mail=e.mail;c.nota=e.nota}break}
  case'deu':W[e.l].push({id:e.id,emp:e.emp,n:e.n,con:e.con,tot:+e.m,ab:0,v:e.v});break;
  case'pgc':W.pgc.push({mes:e.mes,p:e.p,emp:e.emp,int:!!e.int,m:e.m,f:D});if(e.eg)[[e.med,e.int?e.m:e.m*.75,e.med==='Efectivo'?ctaDe(e.emp,'Efectivo'):ctaDe(e.emp,'Transferencia')],...(e.int?[]:[['Goola',e.m*.25,'Goola']])].forEach(([k,m,c],i)=>mov({id:'p'+e.id+i,emp:e.emp,f:D,t:'eg',con:'Comisiones',des:e.p,m:r2(m),med:k,cta:c}));break;
  case'fac':W.fac.push({mes:e.mes,p:e.p,emp:e.emp});break;
 }}catch(_){}
 concilia();
 /* comisiones */
 W.l=[];const pone=(emp,p,rol,val,forma,base,f,ret,cli,con)=>{const m=r2(forma==='%'?val*base/100:val);if(p&&m)W.l.push({emp,p,rol,m,f,ret,cli,con,tx:forma==='%'?val+'% de '+$m(base):'Monto fijo'})};
 for(const s of W.sol){if(s.est!=='si')continue;const c=it(s.emp,s.k),r=c?.r;if(!r)continue;pone(s.emp,s.ven,'vendedor',r.v1,r.f1,c.r.ret?c.ini:s.m,s.fa,r.ret,s.cli,c.n);pone(s.emp,LIDER,'líder',r.l1,r.f1,c.r.ret?c.ini:s.m,s.fa,r.ret,s.cli,c.n);if(r.f2)for(let i=1;i<=s.pag;i++){const f=addM(s.f,i);if(f>HOY)break;pone(s.emp,s.ven,'vendedor',r.v2,r.f2,c.p,f,0,s.cli,c.n);pone(s.emp,LIDER,'líder',r.l2,r.f2,c.p,f,0,s.cli,c.n)}}
 /* vendedores internos: la inscripción de Golden paga lo que ya dice su hoja (1,000 da 200; 100 a 500 da 100) */
 for(const v of W.ven)if(v.emp==='golden'&&['ins','rea'].includes(v.k))for(let i=0;i<v.q;i++)pone(v.emp,v.p,'interno',v.m>=1000?200:v.m>=100?100:0,'$',v.m,v.f,0,v.cli,'Inscripción')}
/* ---- conciliación: compara lo que mandó el vendedor con lo que hay en caja ---- */
const fich=s=>plano(s).split(/[^a-z]+/).filter(x=>x.length>2),solo=s=>String(s||'').replace(/\D/g,'');
const addD=(s,n)=>{const[y,m,d]=P(s);return new Date(Date.UTC(y,m-1,d+n)).toISOString().slice(0,10)};
function boletos(emp,de){const g=new Map(),pd=new Map();for(const m of W.mov){if(m.emp!==emp||m.t!=='in'||m.f<de||!m.fol)continue;const k=m.fol+m.f,x=g.get(k)||{fol:m.fol,f:m.f,m:0,nom:m.des,cta:m.cta,fp:m.fp,refs:[],con:new Set()};x.m=r2(x.m+m.m);x.refs.push(solo(m.ref));x.con.add(m.con);if(m.des.length>x.nom.length)x.nom=m.des;g.set(k,x)}
 for(const x of g.values()){if(fich(x.nom).length<2||/academia|art[ií]culo/i.test(x.nom))continue;const k=plano(x.nom)+x.f;(pd.get(k)||pd.set(k,[]).get(k)).push(x)}
 const r=[...g.values()];for(const l of pd.values())if(l.length>1)r.push({fol:l.map(x=>x.fol).join(' + '),f:l[0].f,m:sum(l,x=>x.m),nom:l[0].nom,cta:l[0].cta,fp:l[0].fp,refs:l.flatMap(x=>x.refs),con:new Set(l.flatMap(x=>[...x.con])),j:l.map(x=>x.fol)});return r}
const nuevoCli=(s,c)=>{const y=W.cli.find(k=>plano(k.n)===plano(s.cli)&&k.us.some(u=>u.emp===s.emp));if(y){y.ok=true;return}W.cli.push({id:'c'+s.id,n:s.cli,tel:s.tel,us:[{emp:s.emp,k:s.k,d:s.f}],ok:true,u:s.f,m:s.emp==='golden'?c.p:0})};
function concilia(){const us=new Set(W.sol.map(s=>s.fol).filter(Boolean)),bo={};for(const s of W.sol){if(s.est!=='pend')continue;const c=W.cat[s.emp].find(c=>c.k===s.k);if(c.r?.ret){s.cx={e:'wa'};continue}
 const de=addD(s.f,-15),l=(bo[s.emp]??=boletos(s.emp,addD(HOY,-40))).filter(b=>b.f>=de&&![...(b.j||[]),b.fol].some(f=>us.has(f)));const cn=fich(s.cli),rf=solo(s.ref);let mj=null;
 for(const b of l){const bn=new Set(fich(b.nom)),com=cn.filter(x=>bn.has(x)).length,fo=rf.length>3&&([...(b.j||[]),b.fol].some(f=>solo(f)===rf)||b.refs.includes(rf)),dm=Math.abs(b.m-s.m)<1,nom=com>=2&&com===cn.length,nx=com>=Math.min(2,cn.length);const p=(dm?4:0)+(fo?5:0)+(nom?4:nx?2:0);if(p<5&&!(dm&&s.cta&&s.cta===b.cta&&bn.size===0&&fo))continue;if(!mj||p>mj.p)mj={p,b,dm,fo,nom,nx}}
 if(!mj){s.cx={e:'no'};continue}
 const ant=W.cli.find(k=>k.us.some(u=>u.emp===s.emp&&u.d<addD(s.f,-10))&&cn.length>1&&cn.every(x=>fich(k.n).includes(x))),q=[];if(!mj.dm)q.push(`Dijo ${$m(s.m)} y en caja hay ${$m(mj.b.m)}`);if(!mj.nx)q.push('Ese folio está a nombre de otra persona');else if(!mj.nom)q.push('El nombre no coincide completo');if(ant)q.push('Ya era cliente desde el '+fd(ant.us.find(u=>u.emp===s.emp).d));
 const cm=c.r?(c.r.f1==='%'?(c.r.v1+c.r.l1)*s.m/100:c.r.v1+c.r.l1):0;if(cm>s.m*.6)q.push(`La comisión (${$m(cm)}) se lleva ${Math.round(cm/s.m*100)}% del pago`);
 if(!q.length&&mj.dm&&(mj.fo||mj.nom)){s.est='si';s.auto=1;s.fol=mj.b.fol;s.fa=HOY;s.cx={e:'ok',b:mj.b};(mj.b.j||[mj.b.fol]).forEach(f=>us.add(f));nuevoCli(s,c)}else s.cx={e:'duda',b:mj.b,q}}}
const item=(e,k)=>W.cat[e].find(c=>c.k===k)||{n:'Concepto',p:0},yo=()=>W.usr.find(u=>u.id===S.u);
async function emit(e){e={id:'e'+uid(),ts:new Date().toISOString(),...e};EV.push(e);pend.set(e.id,e);build();guardaE();if(db)try{await db.doc('reales/'+e.id).set(e)}catch(_){toast('Se guardó solo en esta pantalla.')}if(typeof avance==='function')avance();return e}
/* la práctica vive en cada teléfono */
const guardaE=()=>{if(RE?.prac)try{localStorage.setItem('mx-prac',JSON.stringify(EV))}catch(_){}};
let tt;const toast=t=>{$('toast').textContent=t;$('toast').className='on';clearTimeout(tt);tt=setTimeout(()=>$('toast').className='',3400)};
function salpica(x,y,cs,n=18){if(quieto)return;for(let i=0;i<n;i++){const g=document.createElement('i');g.className='gota';const t=8+Math.random()*22,a=Math.random()*6.283,d=70+Math.random()*170;g.style.cssText=`left:${x-t/2}px;top:${y-t/2}px;width:${t}px;height:${t}px;background:${cs[i%cs.length]}`;document.body.append(g);g.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+60}px) scale(.2)`,opacity:0}],{duration:600+Math.random()*450,easing:'cubic-bezier(.1,.7,.4,1)'}).onfinish=()=>g.remove()}}
function cuenta(raiz){raiz.querySelectorAll('[data-n]').forEach(e=>{const n=+e.dataset.n;if(quieto||!n){e.textContent=$m(n);return}const t0=performance.now(),d=650;e.textContent=$m(n);const f=t=>{const p=Math.min(1,(t-t0)/d),q=1-(1-p)**3;e.textContent=$m(p<1?Math.round(n*q):n);if(p<1&&e.isConnected)requestAnimationFrame(f)};requestAnimationFrame(f)})}
const tema=e=>`--c:${e.c};--ci:${e.ci};--a:${e.a};--ai:${e.ai};--s:light-dark(${e.s},${e.a})`;
const opt=(a,s)=>a.map(x=>{const[v,t]=Array.isArray(x)?x:[x,x];return `<option value="${esc(v)}"${v===s?' selected':''}>${esc(t)}</option>`}).join('');
const ini=n=>esc(n.split(' ').slice(0,2).map(x=>x[0]).join(''));
/* hoja: formularios y detalles */
function hoja(h,env){let d=$('hoja');if(d)d.remove();d=document.createElement('div');d.id='hoja';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.innerHTML=`<div>${env?`<form id="fh" class="stack">${h}</form>`:h}</div>`;d.style.cssText=$('app').hidden&&S.emp?tema(EM[S.emp]):'';document.body.append(d);d.onclick=e=>{if(e.target===d||e.target.closest('[data-cierra]'))d.remove()};if(env)$('fh').onsubmit=e=>{e.preventDefault();const o=Object.fromEntries(new FormData(e.target));const er=env(o,e);if(typeof er==='string'){let p=$('fer');if(!p){p=document.createElement('p');p.id='fer';p.setAttribute('role','alert');p.style.cssText='color:var(--no);font-weight:700';e.target.lastElementChild.before(p)}p.textContent=er}};d.querySelector('input,select,button')?.focus({preventScroll:true})}
const cierra=()=>$('hoja')?.remove();addEventListener('keydown',e=>{if(e.key==='Escape')cierra()});

/* comisiones por persona y mes, con lo que ya se pagó */
const debeC=(mes,emp,p,int,m)=>r2(Math.max(0,m-sum(W.pgc.filter(x=>x.mes===mes&&x.emp===emp&&x.p===p&&x.int===!!int),x=>x.m)));
