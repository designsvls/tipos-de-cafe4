const lista = document.querySelector('#lista')
const contador = document.querySelector('#contador')
const vazio = document.querySelector('#vazio')
const erro = document.querySelector('#erro')
const filtros = document.querySelector('#filtros')
const modelo = document.querySelector('#tpl-cafe')
const campoCategoria = document.querySelector('#categoria')

const campos = {
  media: document.querySelector('#r-media'),
  maisCaro: document.querySelector('#r-mais-caro'),
  maisBarato: document.querySelector('#r-mais-barato'),
  intensidade: document.querySelector('#r-intensidade'),
  favoritos: document.querySelector('#r-favoritos'),
}

const CHAVE_FAVORITOS = 'cafes-favoritos'
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const decimal = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 })

const comparadores = {
  nome: (a, b) => a.nome.localeCompare(b.nome, 'pt-BR'),
  'preco-menor': (a, b) => a.preco - b.preco || a.nome.localeCompare(b.nome, 'pt-BR'),
  'preco-maior': (a, b) => b.preco - a.preco || a.nome.localeCompare(b.nome, 'pt-BR'),
  intensidade: (a, b) => b.intensidade - a.intensidade || a.nome.localeCompare(b.nome, 'pt-BR'),
}

let cafes = []
const favoritos = new Set(lerFavoritos())

function lerFavoritos() {
  try {
    const salvos = JSON.parse(localStorage.getItem(CHAVE_FAVORITOS) ?? '[]')
    return Array.isArray(salvos) ? salvos.filter(Number.isInteger) : []
  } catch {
    return []
  }
}

function salvarFavoritos() {
  try {
    localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify([...favoritos]))
  } catch {
    erro.textContent = 'Não foi possível salvar os favoritos neste navegador.'
    erro.hidden = false
  }
}

function normalizar(texto) {
  return String(texto ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
}

function formatarTempo(minutos) {
  if (minutos < 1) return `${Math.round(minutos * 60)} segundos`
  if (minutos < 60) return `${minutos} min`
  return `${minutos / 60} horas`
}

function atualizarBotao(botao, ativo) {
  botao.setAttribute('aria-pressed', String(ativo))
  botao.textContent = ativo ? '★ Favorito' : '☆ Favorito'
}

function criarCartao(cafe) {
  const cartao = modelo.content.firstElementChild.cloneNode(true)
  cartao.dataset.id = cafe.id
  cartao.dataset.leite = cafe.leite
  cartao.querySelector('.titulo').textContent = cafe.nome
  cartao.querySelector('.categoria').textContent = cafe.categoria
  cartao.querySelector('.porcao').textContent = `${cafe.porcao_ml} ml · intensidade ${cafe.intensidade} de 5`
  cartao.querySelector('.preco').textContent = moeda.format(cafe.preco)
  cartao.querySelector('.preparo').textContent = `${cafe.preparo.metodo} (${formatarTempo(cafe.preparo.tempo_min)})`
  cartao.querySelector('.tags').textContent = cafe.tags.join(', ')
  const botao = cartao.querySelector('.fav')
  botao.setAttribute('aria-label', `Favorito: ${cafe.nome}`)
  atualizarBotao(botao, favoritos.has(cafe.id))
  return cartao
}

function montarCategorias() {
  const categorias = [...new Set(cafes.map((cafe) => cafe.categoria))].toSorted((a, b) =>
    a.localeCompare(b, 'pt-BR'),
  )
  const opcoes = categorias.map((nome) => {
    const opcao = document.createElement('option')
    opcao.value = nome
    opcao.textContent = nome
    return opcao
  })
  campoCategoria.append(...opcoes)
}

function resumir(visiveis) {
  if (visiveis.length === 0) {
    for (const campo of Object.values(campos)) campo.textContent = '-'
    return
  }
  const somaPrecos = visiveis.reduce((total, cafe) => total + cafe.preco, 0)
  const maisCaro = visiveis.reduce((atual, cafe) => (cafe.preco > atual.preco ? cafe : atual))
  const maisBarato = visiveis.reduce((atual, cafe) => (cafe.preco < atual.preco ? cafe : atual))
  const somaIntensidade = visiveis.reduce((total, cafe) => total + cafe.intensidade, 0)
  const qtdFavoritos = visiveis.reduce((total, cafe) => total + (favoritos.has(cafe.id) ? 1 : 0), 0)
  campos.media.textContent = moeda.format(somaPrecos / visiveis.length)
  campos.maisCaro.textContent = `${maisCaro.nome} (${moeda.format(maisCaro.preco)})`
  campos.maisBarato.textContent = `${maisBarato.nome} (${moeda.format(maisBarato.preco)})`
  campos.intensidade.textContent = `${decimal.format(somaIntensidade / visiveis.length)} de 5`
  campos.favoritos.textContent = String(qtdFavoritos)
}

function descrever(quantidade, total) {
  if (quantidade === 0) return 'Nenhum café encontrado.'
  const palavra = quantidade === 1 ? 'café encontrado' : 'cafés encontrados'
  return `${quantidade} ${palavra} (de ${total} no catálogo)`
}

function mostrar() {
  const dados = new FormData(filtros)
  const busca = normalizar(dados.get('busca')).trim()
  const categoria = dados.get('categoria')
  const soFavoritos = dados.has('soFavoritos')
  const comparador = comparadores[dados.get('ordem')] ?? comparadores.nome

  const visiveis = cafes
    .filter((cafe) => normalizar(`${cafe.nome} ${cafe.categoria} ${cafe.tags.join(' ')}`).includes(busca))
    .filter((cafe) => !categoria || cafe.categoria === categoria)
    .filter((cafe) => !soFavoritos || favoritos.has(cafe.id))
    .toSorted(comparador)

  lista.replaceChildren(...visiveis.map(criarCartao))
  vazio.hidden = visiveis.length > 0
  contador.textContent = descrever(visiveis.length, cafes.length)
  resumir(visiveis)
}

async function carregar() {
  try {
    const resposta = await fetch('dados.json')
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`)
    const dados = await resposta.json()
    if (!Array.isArray(dados)) throw new Error('formato inesperado')
    cafes = dados
    montarCategorias()
    mostrar()
  } catch (falha) {
    contador.textContent = ''
    erro.textContent = `Não foi possível carregar o catálogo de cafés (${falha.message}). Tente recarregar a página mais tarde.`
    erro.hidden = false
  }
}

lista.addEventListener('click', (evento) => {
  const botao = evento.target.closest('.fav')
  if (!botao) return
  const id = Number(botao.closest('.cartao').dataset.id)
  if (favoritos.has(id)) {
    favoritos.delete(id)
  } else {
    favoritos.add(id)
  }
  salvarFavoritos()
  mostrar()
  lista.querySelector(`[data-id="${id}"] .fav`)?.focus()
})

filtros.addEventListener('input', mostrar)
filtros.addEventListener('submit', (evento) => evento.preventDefault())

carregar()
