import './utils.js';
import { initRouter } from './router.js';

function setupShell(){
  const btn=document.querySelector('.hamburger'); const nav=document.querySelector('.nav');
  if(btn&&nav){
    const toggle=()=>{ nav.classList.toggle('open'); btn.setAttribute('aria-expanded', String(nav.classList.contains('open'))); };
    btn.addEventListener('click', toggle);
    nav.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=>{ nav.classList.remove('open'); btn.setAttribute('aria-expanded','false'); }));
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  setupShell();
  initRouter();
  document.querySelectorAll('.js-year').forEach(el=> el.textContent=(new Date()).getFullYear());
});
