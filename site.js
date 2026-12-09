const raiz = document.documentElement;
raiz.classList.add('js');

function iniciarMenu() {
  const botao = document.querySelector('.menu-botao');
  const lista = document.querySelector('#menu-principal');
  if (!botao || !lista) return;
  const estreita = window.matchMedia('(max-width: 760px)');

  function abrir(aberto) {
    botao.setAttribute('aria-expanded', String(aberto));
    lista.hidden = !aberto;
  }

  function ajustar() {
    if (estreita.matches) {
      botao.hidden = false;
      abrir(false);
    } else {
      botao.hidden = true;
      lista.hidden = false;
    }
  }

  botao.addEventListener('click', () => {
    abrir(botao.getAttribute('aria-expanded') !== 'true');
  });

  lista.addEventListener('click', (e) => {
    if (estreita.matches && e.target.closest('a')) abrir(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && estreita.matches && botao.getAttribute('aria-expanded') === 'true') {
      abrir(false);
      botao.focus();
    }
  });

  estreita.addEventListener('change', ajustar);
  ajustar();
}

function iniciarFiltros() {
  const grupo = document.querySelector('.filtros-botoes');
  if (!grupo) return;
  const botoes = [...grupo.querySelectorAll('button[data-filtro]')];
  const cartoes = [...document.querySelectorAll('.cartao-cafe')];
  const status = document.querySelector('#filtro-status');

  function filtrar(filtro) {
    let total = 0;
    cartoes.forEach((c) => {
      const mostrar = filtro === 'todos' || c.dataset.leite === (filtro === 'com-leite' ? 'sim' : 'nao');
      c.hidden = !mostrar;
      if (mostrar) total++;
    });
    if (status) status.textContent = total + (total === 1 ? ' café exibido.' : ' cafés exibidos.');
  }

  grupo.addEventListener('click', (e) => {
    const botao = e.target.closest('button[data-filtro]');
    if (!botao) return;
    botoes.forEach((b) => {
      const ativo = b === botao;
      b.classList.toggle('ativo', ativo);
      b.setAttribute('aria-pressed', String(ativo));
    });
    filtrar(botao.dataset.filtro);
  });

  filtrar('todos');
}

function mensagemDeErro(campo) {
  const v = campo.validity;
  const nome = campo.labels[0].textContent.toLowerCase();
  if (v.valueMissing) return 'Preencha o campo ' + nome + '.';
  if (v.typeMismatch) return 'Digite um e-mail válido, por exemplo nome@dominio.com.';
  if (v.tooShort) return 'O campo ' + nome + ' precisa ter pelo menos ' + campo.minLength + ' caracteres.';
  if (v.patternMismatch) return 'Use apenas letras no campo ' + nome + '.';
  return 'Valor inválido.';
}

function validarCampo(campo) {
  const aviso = document.querySelector('#erro-' + campo.id);
  const valido = campo.checkValidity();
  campo.setAttribute('aria-invalid', String(!valido));
  if (aviso) {
    aviso.hidden = valido;
    aviso.textContent = valido ? '' : mensagemDeErro(campo);
  }
  return valido;
}

function iniciarFormulario() {
  const form = document.querySelector('#form-contato');
  if (!form) return;
  const campos = [...form.querySelectorAll('input[required], textarea[required]')];
  const status = document.querySelector('#form-status');

  campos.forEach((campo) => {
    campo.addEventListener('blur', () => validarCampo(campo));
    campo.addEventListener('input', () => {
      if (campo.getAttribute('aria-invalid') === 'true') validarCampo(campo);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const resultados = campos.map(validarCampo);
    if (resultados.includes(false)) {
      campos[resultados.indexOf(false)].focus();
      status.hidden = true;
      return;
    }
    const nome = form.elements.nome.value.trim();
    status.textContent = 'Obrigado, ' + nome + '! Seus dados estão válidos. Este site é um projeto estático, por isso a mensagem não é enviada a nenhum servidor.';
    status.hidden = false;
    form.reset();
    campos.forEach((c) => c.removeAttribute('aria-invalid'));
  });
}

iniciarMenu();
iniciarFiltros();
iniciarFormulario();
