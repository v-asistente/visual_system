'use strict';
// El catálogo es estático y no depende de servicios externos.
const byId = id => document.getElementById(id);
const categoryById = id => CATEGORIAS.find(c => c.id === id);
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function normalize(value) {
  return String(value ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
}
function photo(product, category, detail = false) {
  const box = element('div',detail ? 'detail-photo' : 'product-image');
  if (product.imagen) {
    const img = element('img'); img.src = product.imagen; img.alt = product.nombre;
    if (!detail) img.loading = 'lazy';
    img.addEventListener('error', () => { img.remove(); box.append(genericPhoto(category)); }, {once:true});
    box.append(img);
  } else { box.append(genericPhoto(category)); }
  return box;
}
function genericPhoto(category) {
  const visual = element('span','generic-photo');
  visual.setAttribute('role','img');
  visual.setAttribute('aria-label',`Imagen genérica: ${category.titulo}`);
  visual.style.backgroundPosition = `${(category.foto % 5)*25}% ${Math.floor(category.foto/5)*100}%`;
  return visual;
}
function createCard(product,cat) {
  const link = element('a','product-card');
  link.href = 'producto.html?id='+encodeURIComponent(product.id);
  link.append(photo(product,cat));
  const info=element('div','product-info');
  info.append(element('h3','product-name',product.nombre),element('p','product-code',product.codigo));
  const cta=element('div','product-cta','Ver ficha técnica');
  const arrow=element('span','', '→');arrow.setAttribute('aria-hidden','true');cta.append(arrow);
  info.append(cta);link.append(info);
  return link;
}
function catalog() {
  const search=byId('search'),sections=byId('sections'),nav=byId('category-nav');
  const toggle=document.querySelector('.mobile-toggle');
  const navLinks=new Map();
  function activate(id) {
    for(const [key,link] of navLinks) {
      link.classList.toggle('current',key===id);
      if (key===id) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');
    }
  }
  function showCategory(id) {
    if(search.value) {search.value=''; render();}
    const section=byId(id);
    if(section){section.scrollIntoView({block:'start'}); history.replaceState(null,'','#'+id);activate(id);}
  }
  CATEGORIAS.forEach(cat=>{
    const link=element('a','category-link');link.href='#'+cat.id;
    const count=PRODUCTOS.filter(p=>p.categoria===cat.id).length;
    link.append(element('span','',cat.titulo),element('span','count',String(count)));
    link.addEventListener('click',e=>{e.preventDefault();showCategory(cat.id);nav.classList.remove('expanded');toggle.setAttribute('aria-expanded','false');});
    nav.append(link);navLinks.set(cat.id,link);
  });
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('expanded');toggle.setAttribute('aria-expanded',String(open));toggle.firstChild.textContent=open?'Ocultar ':'Ver ';});
  let observer;
  function render() {
    const q=normalize(search.value), words=q.split(/\s+/).filter(Boolean);
    let total=0;
    sections.replaceChildren();if(observer)observer.disconnect();
    CATEGORIAS.forEach(cat=>{
      const products=PRODUCTOS.filter(p=>p.categoria===cat.id && words.every(w=>normalize([p.nombre,p.codigo,cat.titulo,p.descripcion,...Object.values(p.especificaciones||{})].join(' ')).includes(w)));
      if(!products.length)return;
      total+=products.length;
      const section=element('section','product-section');section.id=cat.id;section.setAttribute('aria-labelledby',cat.id+'-title');
      const heading=element('div','section-heading'), title=element('h2','',cat.titulo);title.id=cat.id+'-title';
      heading.append(title,element('span','',`${products.length} ${products.length===1?'producto':'productos'}`));
      const grid=element('div','product-grid');products.forEach(p=>grid.append(createCard(p,cat)));
      section.append(heading,grid);sections.append(section);
    });
    byId('results').textContent=`${total} ${total===1?'producto':'productos'}`;
    byId('empty').hidden=total!==0;
    if ('IntersectionObserver' in window) {
      observer=new IntersectionObserver(entries=>{
        const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
        if(visible.length)activate(visible[0].target.id);
      },{rootMargin:'-105px 0px -70% 0px',threshold:0});
      Array.from(sections.children).forEach(s=>observer.observe(s));
    }
  }
  search.addEventListener('input',render);
  byId('clear-search').addEventListener('click',()=>{search.value='';render();search.focus();});render();
  if(location.hash){const id=decodeURIComponent(location.hash.slice(1));requestAnimationFrame(()=>showCategory(id));}
}
function detail() {
  const mount=byId('product-detail'),id=new URLSearchParams(location.search).get('id');
  const product=PRODUCTOS.find(p=>p.id===id);
  if(!product){const box=element('div','empty');box.append(element('h1','','Producto no encontrado'),element('p','','La referencia indicada no está disponible.'));const link=element('a','primary-button','Volver al catálogo');link.href='index.html';box.append(link);mount.append(box);return;}
  const cat=categoryById(product.categoria);document.title=`${product.nombre} | Visual Systems`;
  const crumb=element('nav','breadcrumb');crumb.setAttribute('aria-label','Ruta de navegación');
  const home=element('a','','Catálogo');home.href='index.html';
  const category=element('a','',cat.titulo);category.href='index.html#'+cat.id;
  crumb.append(home,element('span','','/'),category,element('span','','/'),element('span','',product.nombre));
  const card=element('article','detail-card');card.append(photo(product,cat,true));
  const copy=element('div','detail-copy');copy.append(element('p','category-label',cat.titulo),element('h1','',product.nombre),element('p','detail-code','Referencia de catálogo: '+product.codigo));
  if(product.descripcion)copy.append(element('p','description',product.descripcion));
  copy.append(element('h2','','Información técnica'));
  const specs=element('dl','specs');
  function spec(label,value){const row=element('div','spec-row');row.append(element('dt','',label),element('dd',value?'':'pending',value||'Por completar'));specs.append(row);}
  spec('Categoría',cat.titulo);
  for(const [label,value] of Object.entries(product.especificaciones||{}))spec(label,value);
  copy.append(specs);const back=element('a','primary-button','← Volver a la categoría');back.href='index.html#'+cat.id;copy.append(back);
  card.append(copy);mount.append(crumb,card);
}
if(document.body.dataset.page==='catalogo')catalog();else if(document.body.dataset.page==='producto')detail();

let ofertaActual = 0;

function moverOferta(direccion) {

    const ofertas = document.querySelectorAll(".oferta");

    if (!ofertas.length) return;

    ofertas[ofertaActual].hidden = true;

    ofertaActual =
        (ofertaActual + direccion + ofertas.length)
        % ofertas.length;

    ofertas[ofertaActual].hidden = false;
}
