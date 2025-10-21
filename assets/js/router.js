import { $, showToast } from './utils.js';
import { routes } from './templates.js';

function render(path){
  const view = routes[path] || routes['/'];
  const app = $('#app');
  app.innerHTML = view.html;
  if(view.afterRender){ view.afterRender(); }
  window.scrollTo({top:0, behavior:'smooth'});
  document.querySelectorAll('nav a[data-route]').forEach(a=>{
    a.removeAttribute('aria-current');
    if(a.getAttribute('href') === `#${path}`){ a.setAttribute('aria-current', 'page'); }
  });
}

export function initRouter(){
  const navigate = ()=> {
    const hash = location.hash.replace('#','') || '/';
    render(hash);
  };
  window.addEventListener('hashchange', navigate);
  navigate();
}
