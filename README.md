
# Plataforma ONG – Entrega III (SPA + Interatividade)

**Implementado**
- SPA (hash routing) — `assets/js/router.js` + `assets/js/templates.js` + `index.html` com links `#/`, `#/projetos`, `#/cadastro`
- Templates JS — cada view retorna `{ html, afterRender }`
- Validação/Consistência — `assets/js/validation.js`
  - Máscaras: CPF, CEP, telefone
  - CPF **válido** (dígitos verificadores), e-mails iguais, idade mínima 16, CEP 8 dígitos, telefone 10/11 dígitos
  - Lista de erros acessível + `aria-invalid`
  - Sucesso → salva em **localStorage** via `assets/js/storage.js`
- Toasts em `utils.js`
- Estrutura modular por funcionalidade: `utils.js`, `router.js`, `templates.js`, `validation.js`, `storage.js`, `app.js`
- CSS modular (`tokens/base/layout/components/utilities`)

