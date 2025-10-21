import { $, showToast, setAriaInvalid } from './utils.js';
import { saveCadastro } from './storage.js';

function maskCPF(v){ return v.replace(/\D/g,'').slice(0,11).replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2'); }
function maskCEP(v){ return v.replace(/\D/g,'').slice(0,8).replace(/(\d{5})(\d{1,3})/,'$1-$2'); }
function maskPhone(v){ const d=v.replace(/\D/g,'').slice(0,11); const dd=d.slice(0,2), r=d.slice(2); if(!dd) return ''; if(r.length>5) return `(${dd}) ${r.slice(0,5)}-${r.slice(5,9)}`; if(r.length>0) return `(${dd}) ${r}`; return `(${dd}`; }
function attachMask(input, fn){ if(!input) return; input.addEventListener('input', ()=>{ const p=input.selectionStart; const before=input.value; input.value=fn(input.value); const diff=input.value.length-before.length; input.setSelectionRange(Math.max(0,p+diff), Math.max(0,p+diff)); }); }

function validarCPF(cpf){ cpf=cpf.replace(/\D/g,''); if(cpf.length!==11) return false; if(/^([0-9])\1{10}$/.test(cpf)) return false; let soma=0, resto; for(let i=1;i<=9;i++) soma+=parseInt(cpf.substring(i-1,i))*(11-i); resto=(soma*10)%11; if(resto===10||resto===11) resto=0; if(resto!==parseInt(cpf.substring(9,10))) return false; soma=0; for(let i=1;i<=10;i++) soma+=parseInt(cpf.substring(i-1,i))*(12-i); resto=(soma*10)%11; if(resto===10||resto===11) resto=0; if(resto!==parseInt(cpf.substring(10,11))) return false; return true; }
function calcIdade(dateStr){ const d=new Date(dateStr); if(Number.isNaN(d.getTime())) return 0; const diff=Date.now()-d.getTime(); return new Date(diff).getUTCFullYear()-1970; }

export function bindCadastroForm(){
  const form = $('#cadForm'); if(!form) return;
  const nome=$('#nome'), email=$('#email'), email2=$('#email2');
  const telefone=$('#telefone'), cpf=$('#cpf'), nasc=$('#nascimento');
  const tipo=$('#tipo'), cep=$('#cep'), end=$('#endereco'), cidade=$('#cidade'), estado=$('#estado');
  const errorList=$('#errorList'), successMsg=$('#successMsg');

  attachMask(cpf, maskCPF); attachMask(cep, maskCEP); attachMask(telefone, maskPhone);

  form.addEventListener('submit', (ev)=>{
    ev.preventDefault();
    const erros=[];
    [nome,email,email2,telefone,cpf,nasc,tipo,cep,end,cidade,estado].forEach(i=> setAriaInvalid(i,false));

    const req=[nome,email,email2,telefone,cpf,nasc,tipo,cep,end,cidade,estado];
    req.forEach(i=>{ if(!i.value.trim()){ erros.push(`Campo obrigatório: ${i.labels?.[0]?.innerText || i.name}`); setAriaInvalid(i,true);} });

    if(email.value && email2.value && email.value.trim().toLowerCase()!==email2.value.trim().toLowerCase()){
      erros.push('Os e-mails não conferem.'); setAriaInvalid(email,true); setAriaInvalid(email2,true);
    }
    if(cpf.value && !validarCPF(cpf.value)){ erros.push('CPF inválido.'); setAriaInvalid(cpf,true); }
    if(telefone.value && telefone.value.replace(/\D/g,'').length<10){ erros.push('Telefone incompleto.'); setAriaInvalid(telefone,true); }
    if(cep.value && cep.value.replace(/\D/g,'').length!==8){ erros.push('CEP deve ter 8 dígitos.'); setAriaInvalid(cep,true); }
    if(nasc.value){ const idade=calcIdade(nasc.value); if(idade<16){ erros.push('É necessário ter pelo menos 16 anos.'); setAriaInvalid(nasc,true); } }

    if(erros.length){
      errorList.classList.remove('hidden');
      errorList.innerHTML='<strong>Corrija os erros:</strong><ul style="margin:.5rem 0 0 .75rem;">'+erros.map(e=>`<li>${e}</li>`).join('')+'</ul>';
      successMsg.classList.add('hidden');
      return;
    }

    errorList.classList.add('hidden');
    successMsg.classList.remove('hidden');
    successMsg.textContent='Cadastro enviado com sucesso!';
    saveCadastro({nome:nome.value,email:email.value,telefone:telefone.value,cpf:cpf.value,nascimento:nasc.value,tipo:tipo.value,cep:cep.value,endereco:end.value,cidade:cidade.value,estado:estado.value,ts:Date.now()});
    form.reset();
  });
}
