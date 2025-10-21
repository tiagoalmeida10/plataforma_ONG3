const KEY='ong-cadastros';
export function getCadastros(){ try{ return JSON.parse(localStorage.getItem(KEY)||'[]'); }catch(e){ return []; } }
export function saveCadastro(data){ const arr=getCadastros(); arr.push(data); localStorage.setItem(KEY, JSON.stringify(arr)); }