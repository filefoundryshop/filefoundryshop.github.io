document.addEventListener('click',e=>{const m=e.target.closest('.menu'),f=e.target.closest('[data-f]'),l=e.target.closest('header nav a');
if(m)m.setAttribute('aria-expanded',m.nextElementSibling.classList.toggle('open'));
if(l){l.parentNode.classList.remove('open');l.parentNode.previousElementSibling.setAttribute('aria-expanded','false')}
if(f){f.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===f));f.closest('section').querySelectorAll('.card').forEach(c=>c.hidden=!!f.dataset.f&&c.dataset.g!==f.dataset.f)}});
if(!(navigator.languages||[navigator.language]).some(l=>/^de/i.test(l)))document.querySelectorAll('.hinweis').forEach(h=>h.hidden=false);
// Aktueller Dollarkurs aus der eigenen Datei kurs.json; fehlt sie, bleiben die eingebauten Preise stehen
if(document.querySelector('[data-eur]'))fetch('../kurs.json').then(r=>r.ok?r.json():0).then(k=>{if(!k||!(k.usd>.8&&k.usd<1.6))return;
document.querySelectorAll('[data-eur]').forEach(e=>{const d=Math.round(e.dataset.eur*k.usd*1.014*2)/2;e.textContent='About $'+(d%1?d.toFixed(2):d)});
document.querySelectorAll('[data-kurs]').forEach(e=>e.textContent=new Date(k.datum+'T12:00').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}))}).catch(()=>{});
