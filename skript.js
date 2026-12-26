document.addEventListener('click',e=>{const m=e.target.closest('.menu'),f=e.target.closest('[data-f]'),l=e.target.closest('header nav a');
if(m)m.setAttribute('aria-expanded',m.nextElementSibling.classList.toggle('open'));
if(l){l.parentNode.classList.remove('open');l.parentNode.previousElementSibling.setAttribute('aria-expanded','false')}
if(f){f.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===f));f.closest('section').querySelectorAll('.card').forEach(c=>c.hidden=!!f.dataset.f&&c.dataset.g!==f.dataset.f)}});
if(!(navigator.languages||[navigator.language]).some(l=>/^de/i.test(l)))document.querySelectorAll('.hinweis').forEach(h=>h.hidden=false);
