const CONFIG = window.CLAIREZWORLD_CONFIG || {};
const products = [
  {name:'The Signature Dress',category:'CORPORATE DRESSES',price:48000,image:'images/dress.png',description:'A confident, versatile silhouette for the days that call for a little extra polish.'},
  {name:'The Executive Jacket ',category:'TAILORED SEPARATES',price:65000,image:'images/blazer.png',description:'A timeless tailoring layer designed to bring structure to your everyday wardrobe.'},
  {name:'The Modern Work Set',category:'TWO-PIECE EDIT',price:72000,image:'images/tp.png',description:'An effortlessly coordinated look for a sharp start and a strong finish.'},
  {name:'The Everyday Shirt',category:'SHIRTS & BLOUSES',price:32000,image:'images/billion.png',description:'A refined essential that pairs beautifully with your favourite tailored pieces.'},
  {name:'The Statement Skirt',category:'OFFICE SKIRTS',price:39000,image:'images/beauty.png',description:'A clean, elegant shape that moves easily from desk hours to after hours.'},
  {name:'The Office Edit',category:'WORKWEAR',price:58000,image:'images/office .png',description:'A polished wardrobe choice for busy days and important moments.'}
];
const money = n => new Intl.NumberFormat(CONFIG.currencyLocale || 'en-NG',{style:'currency',currency:CONFIG.currency || 'NGN',maximumFractionDigits:0}).format(n);
const phone = String(CONFIG.whatsappNumber || '2348067658142').replace(/\D/g,'');
const wa = text => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
const grid = document.getElementById('productGrid');
products.forEach((p,i)=>{const card=document.createElement('article');card.className='product-card';card.innerHTML=`<button class="product-open" aria-label="View ${p.name}"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-number">0${i+1}</span><span class="quick-view">QUICK VIEW ↗</span></div><div class="product-info"><div><p>${p.category}</p><h3>${p.name}</h3></div><strong>${money(p.price)}</strong></div></button>`;card.querySelector('button').addEventListener('click',()=>openProduct(p));grid.appendChild(card);});
function openProduct(p){document.getElementById('modalImage').src=p.image;document.getElementById('modalImage').alt=p.name;document.getElementById('modalName').textContent=p.name;document.getElementById('modalDescription').textContent=p.description;document.getElementById('modalPrice').textContent=money(p.price);document.getElementById('modalWhatsapp').href=wa(`Hello Clairezworld, I would like to enquire about ${p.name} (${money(p.price)}).`);document.getElementById('productModal').classList.add('show');document.getElementById('productModal').setAttribute('aria-hidden','false');}
document.getElementById('contactWhatsapp').href=wa('Hello Clairezworld, I would love to know more about your collection.');
document.getElementById('modalClose').addEventListener('click',closeModal);document.getElementById('productModal').addEventListener('click',e=>{if(e.target.id==='productModal')closeModal();});function closeModal(){document.getElementById('productModal').classList.remove('show');document.getElementById('productModal').setAttribute('aria-hidden','true');}
document.getElementById('themeBtn').addEventListener('click',()=>{document.body.classList.toggle('dark');localStorage.setItem('cw-theme',document.body.classList.contains('dark')?'dark':'light');});if(localStorage.getItem('cw-theme')==='dark')document.body.classList.add('dark');
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
