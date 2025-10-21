import { showToast } from './utils.js';
import { bindCadastroForm } from './validation.js';

function homeView(){
  return {
    html: `
    <section class="hero">
      <div>
        <h1>Transformando realidades com tecnologia e solidariedade</h1>
        <p>Conheça nossa missão, visão e valores. Acompanhe iniciativas que impactam comunidades e saiba como participar como doador(a) ou voluntário(a).</p>
        <div class="mt-2">
          <button class="btn" id="btnDoar">Saiba como doar</button>
          <button class="btn outline" id="btnToast">Mostrar Toast</button>
        </div>
        <div class="alert info mt-2" role="status">
          <strong>Transparência:</strong>&nbsp;Acompanhe relatórios de impacto trimestrais.
        </div>
      </div>
      <picture>
        <source srcset="assets/img/hero.webp" type="image/webp">
        <img src="assets/img/hero.png" alt="Pessoas voluntárias em ação comunitária" width="560" height="360" loading="eager">
      </picture>
    </section>

    <section aria-labelledby="sec-destaques">
      <h2 id="sec-destaques">Destaques</h2>
      <div class="card-grid">
        <article class="card">
          <img src="assets/img/projeto1.webp" alt="Projeto de reforço escolar" loading="lazy">
          <div class="pad">
            <span class="tag">Educação</span>
            <h3>Reforço Escolar</h3>
            <p>Atendimento a 120 crianças com acompanhamento pedagógico e cultura maker.</p>
          </div>
        </article>
        <article class="card">
          <img src="assets/img/projeto2.webp" alt="Ação de saúde comunitária" loading="lazy">
          <div class="pad">
            <span class="tag">Saúde</span>
            <h3>Saúde na Comunidade</h3>
            <p>Mutirões de prevenção com foco em saúde da mulher e vacinação.</p>
          </div>
        </article>
        <article class="card">
          <img src="assets/img/projeto3.webp" alt="Oficina de tecnologia para jovens" loading="lazy">
          <div class="pad">
            <span class="tag">Tecnologia</span>
            <h3>Tech para o Bem</h3>
            <p>Capacitação em habilidades digitais e desenvolvimento web para jovens.</p>
          </div>
        </article>
      </div>
    </section>
    `,
    afterRender(){
      document.getElementById('btnToast')?.addEventListener('click', ()=> showToast('Obrigado por visitar nossa plataforma!'));
      document.getElementById('btnDoar')?.addEventListener('click', ()=> location.hash = '/projetos');
    }
  }
}

function projetosView(){
  return {
    html: `
    <section aria-labelledby="sec-projetos">
      <h1 id="sec-projetos">Projetos sociais e voluntariado</h1>
      <p>Explore nossos projetos, inscreva-se para atuar como voluntário(a) e saiba como doar com segurança.</p>

      <h2>Projetos em andamento</h2>
      <div class="card-grid mt-2">
        <article class="card">
          <img src="assets/img/projeto1.webp" alt="Projeto 1" loading="lazy">
          <div class="pad">
            <h3>Reforço Escolar <span class="badge info">Educação</span></h3>
            <p>Foco em alfabetização, matemática e pensamento computacional.</p>
            <button class="btn mt-1" id="insc1">Quero ser voluntário(a)</button>
          </div>
        </article>
        <article class="card">
          <img src="assets/img/projeto2.webp" alt="Projeto 2" loading="lazy">
          <div class="pad">
            <h3>Saúde na Comunidade <span class="badge success">Saúde</span></h3>
            <p>Prevenção e atendimento básico com profissionais voluntários.</p>
            <button class="btn outline mt-1" id="doar2">Doar agora</button>
          </div>
        </article>
      </div>
    </section>
    `,
    afterRender(){
      document.getElementById('insc1')?.addEventListener('click', ()=> showToast('Inscrição enviada para Reforço Escolar'));
      document.getElementById('doar2')?.addEventListener('click', ()=> showToast('Obrigado por apoiar Saúde na Comunidade'));
    }
  }
}

function cadastroView(){
  return {
    html: `
    <section aria-labelledby="sec-cadastro">
      <h1 id="sec-cadastro">Cadastro de voluntariado/doação</h1>
      <p>Preencha seus dados. Campos marcados com * são obrigatórios.</p>

      <form id="cadForm" novalidate>
        <fieldset>
          <legend>Dados pessoais</legend>
          <div class="form-row cols-2">
            <div>
              <label for="nome">Nome completo *</label>
              <input id="nome" name="nome" type="text" required minlength="3" maxlength="120" placeholder="Seu nome completo">
            </div>
            <div>
              <label for="email">E-mail *</label>
              <input id="email" name="email" type="email" required placeholder="voce@exemplo.com">
            </div>
          </div>

          <div class="form-row cols-2">
            <div>
              <label for="email2">Confirmar e-mail *</label>
              <input id="email2" name="email2" type="email" required placeholder="repita seu e-mail">
            </div>
            <div>
              <label for="telefone">Telefone *</label>
              <input id="telefone" name="telefone" inputmode="tel" placeholder="(41) 99999-0000" required>
            </div>
          </div>

          <div class="form-row cols-2">
            <div>
              <label for="cpf">CPF *</label>
              <input id="cpf" name="cpf" inputmode="numeric" placeholder="000.000.000-00" required>
            </div>
            <div>
              <label for="nascimento">Data de nascimento *</label>
              <input id="nascimento" name="nascimento" type="date" required>
            </div>
          </div>

          <div class="form-row cols-2">
            <div>
              <label for="tipo">Quero me cadastrar como *</label>
              <select id="tipo" name="tipo" required>
                <option value="">Selecione</option>
                <option value="voluntario">Voluntário(a)</option>
                <option value="doador">Doador(a)</option>
                <option value="ambos">Ambos</option>
              </select>
            </div>
            <div>
              <label for="cep">CEP *</label>
              <input id="cep" name="cep" inputmode="numeric" placeholder="80000-000" required>
            </div>
          </div>

          <div class="form-row cols-2">
            <div>
              <label for="endereco">Endereço *</label>
              <input id="endereco" name="endereco" type="text" required placeholder="Rua, número, complemento">
            </div>
            <div>
              <label for="cidade">Cidade *</label>
              <input id="cidade" name="cidade" type="text" required>
            </div>
          </div>
          <div class="form-row cols-2">
            <div>
              <label for="estado">Estado *</label>
              <select id="estado" name="estado" required>
                <option value="">Selecione</option>
                <option>AC</option><option>AL</option><option>AP</option><option>AM</option><option>BA</option>
                <option>CE</option><option>DF</option><option>ES</option><option>GO</option><option>MA</option>
                <option>MT</option><option>MS</option><option>MG</option><option>PA</option><option>PB</option>
                <option>PR</option><option>PE</option><option>PI</option><option>RJ</option><option>RN</option>
                <option>RS</option><option>RO</option><option>RR</option><option>SC</option><option>SP</option>
                <option>SE</option><option>TO</option>
              </select>
            </div>
          </div>
        </fieldset>

        <div>
          <button class="btn" type="submit">Enviar cadastro</button>
          <button class="btn outline" type="reset">Limpar</button>
          <p class="small mt-1">Ao enviar, você concorda com nossa política de privacidade.</p>
        </div>
        <div id="errorList" class="alert error mt-2 hidden" role="alert"></div>
        <div id="successMsg" class="alert success mt-2 hidden" role="status"></div>
      </form>
    </section>
    `,
    afterRender(){
      bindCadastroForm();
    }
  }
}

export const routes = { '/': homeView(), '/projetos': projetosView(), '/cadastro': cadastroView() };