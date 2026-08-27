// generic reveal
const revealSelectors = '.reveal, .reveal-flip, .reveal-funnel, .reveal-flow, .reveal-net';
const els = document.querySelectorAll(revealSelectors);
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
}, {threshold:.15});
els.forEach(el=>io.observe(el));

// staggered funnel/flow/net groups
function stagger(selector, delayStep){
  document.querySelectorAll(selector).forEach((group)=>{
    const items = group.querySelectorAll('[class*="reveal-"]');
  });
}
['reveal-funnel','reveal-flow','reveal-net'].forEach(cls=>{
  let i=0;
  document.querySelectorAll('.'+cls).forEach(el=>{
    el.style.transitionDelay = (i*0.12)+'s';
    i++;
  });
});

// mouse glow
const glow = document.getElementById('glow');
window.addEventListener('pointermove', (e)=>{
  glow.style.setProperty('--mx', (e.clientX/window.innerWidth*100).toFixed(1)+'%');
  glow.style.setProperty('--my', (e.clientY/window.innerHeight*100).toFixed(1)+'%');
});

// floating whatsapp show after scroll
const waFloat = document.getElementById('waFloat');
window.addEventListener('scroll', ()=>{
  if(window.scrollY > 400) waFloat.classList.add('show');
  else waFloat.classList.remove('show');
});

// chip multi-select
const chips = document.querySelectorAll('.chip');
chips.forEach(chip=>{
  chip.addEventListener('click', ()=> chip.classList.toggle('active'));
});

// form submit -> build whatsapp message
const form = document.getElementById('leadForm');
const toast = document.getElementById('toast');
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('fName').value.trim();
  const brand = document.getElementById('fBrand').value.trim();
  const ig = document.getElementById('fIg').value.trim();
  const phone = document.getElementById('fPhone').value.trim();
  const msg = document.getElementById('fMsg').value.trim();
  const selected = Array.from(document.querySelectorAll('.chip.active')).map(c=>c.dataset.v);

  const errTop = document.getElementById('errTop');
  const errChip = document.getElementById('errChip');
  errTop.textContent=''; errChip.textContent='';
  let valid = true;
  if(!name || !brand){ errTop.textContent = 'Completá tu nombre y el nombre de tu marca.'; valid=false; }
  if(selected.length===0){ errChip.textContent = 'Elegí al menos un servicio.'; valid=false; }
  if(!valid) return;

  let text = `¡Hola Modo Virtual! 👋\n\nLlegué desde la página web y quiero mejorar la presencia digital de mi marca.\n\nMi nombre es: ${name}\nMarca/empresa: ${brand}\nInstagram: ${ig || '-'}\nWhatsApp: ${phone || '-'}\n\nMe interesa:\n${selected.join(', ')}\n\nLo que estoy buscando:\n${msg || '-'}\n\nQuiero que me cuenten cómo podemos trabajar juntos. 🚀`;

  toast.classList.add('show');
  setTimeout(()=>{
    window.open('https://wa.me/5492325564024?text=' + encodeURIComponent(text), '_blank');
    toast.classList.remove('show');
  }, 900);
});