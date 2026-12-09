const FUNC = [
  {id:'vender', n:'Vender', t:'Cobra rápido, en efectivo o tarjeta', d:'Busca o escanea el producto, arma la venta y cobra. El inventario se descuenta solo.', l:['Código de barras con la cámara','Descuentos y ventas al crédito','Ticket por WhatsApp'], pc:'pc-vender', cel:'cel-cobrar'},
  {id:'inventario', n:'Inventario', t:'Tus productos siempre en orden', d:'Existencias, precios y costos en un solo lugar, con alertas cuando algo se está acabando.', l:['Agregar productos escaneando','Fotos y categorías','Precios por tipo de cliente'], pc:'pc-productos', cel:'cel-productos'},
  {id:'finanzas', n:'Caja y costos', t:'Cierra el día sin descuadres', d:'Apertura y corte de caja, gastos y costos para saber cuánto ganas de verdad.', l:['Corte de caja por turno','Gastos y costos fijos','Ganancia real del mes'], pc:'pc-caja', cel:'cel-reportes'},
  {id:'clientes', n:'Clientes', t:'Conoce a quien te compra', d:'Historial de compras, saldos pendientes y recordatorios de cobro.', l:['Cuentas por cobrar','Historial por cliente','Citas y recordatorios'], pc:'pc-inicio', cel:'cel-por_cobrar'},
  {id:'equipo', n:'Equipo', t:'Cada quien ve lo que le toca', d:'Agrega a tus empleados con su propio usuario y define qué pantallas pueden usar.', l:['Roles de dueño, encargado y empleado','Metas de venta','Asistencia'], pc:'pc-costos', cel:'cel-metas'},
  {id:'catalogo', n:'Catálogo', t:'Tu vitrina en línea con carrito', d:'Comparte un enlace con tus productos. Tus clientes arman su pedido y te llega directo a WhatsApp.', l:['Enlace propio para compartir','Carrito con entrega o recoger','Pedido directo a tu WhatsApp'], pc:null, cel:'cel-catalogo'}
];
const IND = {
  tienda:[
    {n:'Retail y tiendas', d:'Ventas rápidas en mostrador, inventario con código de barras y reportes del día.', m:['Vender','Inventario','Códigos de barras','Caja','Catálogo'], img:'cel-vender', tipo:'cel', c:'l-menta'},
    {n:'Ferreterías y distribuidoras', d:'Miles de productos, precios por cliente y ventas al crédito con cobro ordenado.', m:['Precios por cliente','Por cobrar','Compras','Proveedores'], img:'pc-productos', tipo:'pc', c:'l-arena'},
    {n:'Moda y boutiques', d:'Tu catálogo con fotos para compartir y apartados de clientes frecuentes.', m:['Catálogo','Clientes','Apartados','Metas'], img:'cel-catalogo', tipo:'cel', c:'l-cielo'},
    {n:'Farmacias', d:'Control de existencias, costos y cortes de caja por turno.', m:['Inventario','Caja','Costos','Reportes'], img:'pc-caja', tipo:'pc', c:'l-crema'}
  ],
  servicio:[
    {n:'Servicios y citas', d:'Agenda de citas, recordatorios y cobro del servicio en el mismo lugar.', m:['Citas','Clientes','Cobros','Metas'], img:'cel-citas', tipo:'cel', c:'l-menta'},
    {n:'Restaurantes', d:'Cobro ágil, control de insumos y cierre de caja cada noche.', m:['Vender','Caja','Costos','Inventario'], img:'cel-cobrar', tipo:'cel', c:'l-arena'},
    {n:'Panaderías', d:'Producción del día, ventas por mostrador y pedidos por WhatsApp.', m:['Vender','Catálogo','Costos','Reportes'], img:'pc-reportes', tipo:'pc', c:'l-cielo'},
    {n:'Talleres y repuestos', d:'Garantías, repuestos en inventario y saldos pendientes de cada cliente.', m:['Garantías','Inventario','Por cobrar','Clientes'], img:'cel-por_cobrar', tipo:'cel', c:'l-crema'}
  ]
};
const NUM = [
  {n:'Reportes', d:'Ventas y lo más vendido', img:'pc-reportes', tipo:'pc'},
  {n:'Por cobrar', d:'Quién te debe y cuánto', img:'cel-por_cobrar', tipo:'cel'},
  {n:'Metas', d:'Avance de ventas del equipo', img:'cel-metas', tipo:'cel'},
  {n:'Caja', d:'Entradas, salidas y cortes', img:'pc-caja', tipo:'pc'},
  {n:'Costos', d:'Cuánto ganas de verdad', img:'pc-costos', tipo:'pc'}
];
const h = (tag, attrs={}, ...kids) => { const e=document.createElement(tag); for (const [k,v] of Object.entries(attrs)) e.setAttribute(k,v); for (const c of kids) e.append(c); return e; };

// Funciones
const tl = document.querySelector('.pestanas'), pf = document.getElementById('panel-func');
function verFunc(id){
  const f = FUNC.find(x=>x.id===id);
  tl.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected', b.dataset.id===id));
  const foto = h('div',{class:'foto'});
  if (f.pc) foto.append(h('img',{class:'pc',src:`img/web/${f.pc}.webp`,alt:f.t}));
  if (!f.pc) foto.append(h('img',{class:'cel',src:`img/web/${f.cel}.webp`,alt:f.t}));
  pf.replaceChildren(
    h('div',{class:'txt'}, h('h3',{},f.t), h('p',{},f.d), h('ul',{},...f.l.map(x=>h('li',{},x)))),
    foto
  );
}
FUNC.forEach(f=>{ const b=h('button',{role:'tab','data-id':f.id,'aria-controls':'panel-func'},f.n); b.onclick=()=>verFunc(f.id); tl.append(b); });
verFunc('vender');
document.querySelectorAll('[data-ir]').forEach(a=>a.addEventListener('click',()=>verFunc(a.dataset.ir)));

// Industrias
const ac = document.getElementById('acordeon');
function verInd(g){
  document.querySelectorAll('.cambio button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.grupo===g));
  ac.replaceChildren(...IND[g].map(i=>h('article',{class:'tarjeta-ind'},
    h('div',{class:'lienzo '+i.c}, h('img',{class:i.tipo,src:`img/web/${i.img}.webp`,alt:''})),
    h('div',{class:'cuerpo'}, h('h3',{},i.n), h('p',{},i.d),
      h('details',{}, h('summary',{},'Módulos sugeridos'), h('ul',{},...i.m.map(m=>h('li',{},m)))))
  )));
}
document.querySelectorAll('.cambio button').forEach(b=>b.onclick=()=>verInd(b.dataset.grupo));
verInd('tienda');

// Números
const nl = document.querySelector('.num-lista'), nv = document.getElementById('num-vista');
function verNum(i){
  nl.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-selected', j===i));
  const n = NUM[i];
  nv.replaceChildren(h('img',{class:n.tipo,src:`img/web/${n.img}.webp`,alt:n.n}));
}
NUM.forEach((n,i)=>{ const b=h('button',{role:'tab','aria-controls':'num-vista'}, h('b',{},n.n), h('span',{},n.d)); b.onclick=()=>verNum(i); nl.append(b); });
verNum(0);

// ===== Efectos =====
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hdr=document.querySelector('header'), barra=document.querySelector('.progreso');
addEventListener('scroll',()=>{const y=scrollY;hdr.classList.toggle('scrolled',y>10);barra.style.transform=`scaleX(${y/(document.documentElement.scrollHeight-innerHeight)})`},{passive:true});
// Luz y perspectiva en el hero
const hero=document.querySelector('.hero'), lap=document.querySelector('.laptop');
if(!quieto && matchMedia('(pointer:fine)').matches){
  hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    hero.style.setProperty('--mx',x*100+'%');hero.style.setProperty('--my',y*100+'%');
    lap.style.setProperty('--ry',((x-.5)*6)+'deg');lap.style.setProperty('--rx',((.5-y)*4)+'deg');});
  hero.addEventListener('pointerleave',()=>{lap.style.setProperty('--ry','0deg');lap.style.setProperty('--rx','0deg')});
}
// Revelado y conteo
function contar(el){const n=+el.dataset.n,pre=el.dataset.pre||'',suf=el.dataset.suf||'';if(quieto){return}
  const t0=performance.now(),d=1400;(function paso(t){const p=Math.min(1,(t-t0)/d),v=Math.round(n*(1-Math.pow(1-p,3)));el.textContent=pre+v+suf;if(p<1)requestAnimationFrame(paso)})(t0);}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('visto');e.target.querySelectorAll('[data-n]').forEach(contar);io.unobserve(e.target)}),{threshold:.18});
document.querySelectorAll('.rev').forEach(el=>io.observe(el));
// Animar cambios de pestaña
function anima(el){el.classList.remove('cambia');void el.offsetWidth;el.classList.add('cambia')}
const _vf=verFunc; verFunc=id=>{_vf(id);anima(pf)};
const _vi=verInd; verInd=g=>{_vi(g);anima(ac)};
const _vn=verNum; verNum=i=>{_vn(i);anima(nv)};


// CTA fija en celular: aparece al pasar el hero, se oculta al llegar al cierre
(function(){const c=document.querySelector('.cta-fija'),h=document.querySelector('.hero'),f=document.querySelector('.final');let pasoHero=false,enFinal=false;
const up=()=>c.classList.toggle('ver',pasoHero&&!enFinal);
new IntersectionObserver(([e])=>{pasoHero=!e.isIntersecting;up()}).observe(h);
new IntersectionObserver(([e])=>{enFinal=e.isIntersecting;up()}).observe(f);})();
// ===== Intro =====
(function(){
  const it=document.getElementById('intro'), H=document.documentElement;
  if(!H.classList.contains('con-intro')){it.remove();return}
  let hecho=false;
  function cerrar(){ if(hecho) return; hecho=true;
    try{sessionStorage.setItem('intro-vista','1')}catch(e){}
    it.classList.add('sale');
    setTimeout(()=>H.classList.remove('con-intro'),550);
    setTimeout(()=>{it.classList.add('fuera');it.remove()},1400);
  }
  setTimeout(cerrar,3100);
  it.querySelector('.i-saltar').addEventListener('click',cerrar);
  addEventListener('keydown',e=>{if(e.key==='Escape'||e.key===' '||e.key==='Enter')cerrar()},{once:true});
})();
