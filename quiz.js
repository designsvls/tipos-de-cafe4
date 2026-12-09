const RESULTADOS = {
  espresso: {
    nome: 'Espresso',
    texto: 'Você gosta de sabor forte e de ir direto ao ponto. O espresso é intenso, rápido e tem creme por cima.'
  },
  cappuccino: {
    nome: 'Cappuccino',
    texto: 'Você prefere algo cremoso e sem pressa. O cappuccino une espresso, leite vaporizado e espuma.'
  },
  coado: {
    nome: 'Café coado',
    texto: 'Você quer uma bebida leve para o dia todo. O café coado é o clássico das casas mineiras.'
  },
  coldbrew: {
    nome: 'Café frio (cold brew)',
    texto: 'Você gosta de algo suave e refrescante. O cold brew é feito com água fria por cerca de 12 horas.'
  }
};

function iniciarQuiz() {
  const secao = document.querySelector('#quiz');
  const form = document.querySelector('#form-quiz');
  const saida = document.querySelector('#quiz-resultado');
  if (!secao || !form || !saida) return;
  secao.hidden = false;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dados = new FormData(form);
    const respostas = ['p1', 'p2', 'p3'].map((p) => dados.get(p));
    saida.replaceChildren();
    saida.hidden = false;

    if (respostas.includes(null)) {
      const aviso = document.createElement('p');
      aviso.className = 'erro-campo';
      aviso.textContent = 'Responda as três perguntas para ver o resultado.';
      saida.append(aviso);
      return;
    }

    const pontos = respostas.reduce((total, r) => {
      total[r] = (total[r] || 0) + 1;
      return total;
    }, {});
    const vencedor = Object.keys(RESULTADOS).reduce((melhor, chave) =>
      (pontos[chave] || 0) > (pontos[melhor] || 0) ? chave : melhor
    );
    const r = RESULTADOS[vencedor];

    const titulo = document.createElement('h3');
    titulo.textContent = 'Seu café é: ' + r.nome;
    const texto = document.createElement('p');
    texto.textContent = r.texto;
    const link = document.createElement('a');
    link.href = 'catalogo.html';
    link.textContent = 'Ver os cafés no catálogo';
    const paragrafo = document.createElement('p');
    paragrafo.append(link);
    saida.append(titulo, texto, paragrafo);
    saida.focus();
  });

  form.addEventListener('reset', () => {
    saida.hidden = true;
    saida.replaceChildren();
  });
}

iniciarQuiz();
