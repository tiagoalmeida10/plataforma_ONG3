export function $(sel, el=document){ return el.querySelector(sel); }
export function createToast(){
  let cont = $('.toast-container');
  if(!cont){ cont = document.createElement('div'); cont.className='toast-container'; document.body.appendChild(cont); }
  return (msg, timeout=3000)=>{
    const t = document.createElement('div'); t.className='toast'; t.textContent = msg;
    cont.appendChild(t);
    setTimeout(()=>{ t.style.opacity='0'; setTimeout(()=>t.remove(), 400); }, timeout);
  };
}
export const showToast = createToast();
export function setAriaInvalid(input, invalid){
  input.setAttribute('aria-invalid', invalid ? 'true' : 'false');
}
