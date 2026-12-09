# SEO.md — Atividade 2: Meu Site Encontrável

**Aluno:** Gabriel Veloso Santos Silva · **Tema:** 26 · Tipos de café
**Disciplina:** Linguagem de Script para Web · IFTM Campus Uberaba Parque Tecnológico
**Site publicado:** https://gabrielveloso-sys.github.io/tipos-de-cafe/

## 1. Palavras-chave planejadas

| # | Palavra-chave | Onde aparece |
|---|---------------|--------------|
| 1 | **tipos de café** | title, description, `h1` e texto da página inicial; links internos |
| 2 | **café espresso** | título "Espresso", texto do artigo, FAQ da página 2 |
| 3 | **café coado** | title, título "Café coado", texto do artigo, FAQ da página 2 |

A página 2 (`sobre.html`) trabalha a intenção de busca "como escolher um café" e as dúvidas comuns (espresso x café coado, cappuccino x café com leite).

## 2. O que mudou em relação à Atividade 1

Na Atividade 1 o `head` tinha só `charset`, `viewport`, `title` e o CSS. Faltavam:

- `meta description`, `canonical`, Open Graph e favicon
- dados estruturados (JSON-LD)
- `robots.txt` e `sitemap.xml`
- imagens leves (cada foto JPG tinha cerca de 650 KB) e com carregamento preguiçoso
- uma segunda página e links internos descritivos

## 3. O que são as tags `<meta>`

A tag `<meta>` fica dentro do `<head>` e dá informações **sobre** a página para quem a lê por trás da tela: buscadores, navegadores e redes sociais. O visitante não vê essas informações na página.

| Tag | Quem usa | Para que serve |
|-----|----------|----------------|
| `meta name="description"` | Google e outros buscadores | Texto que aparece abaixo do título nos resultados de busca |
| `meta name="author"` | Buscadores e navegadores | Informa quem fez a página |
| `meta name="theme-color"` | Navegador no celular | Cor da barra do navegador, aqui o marrom do site |
| `meta name="viewport"` | Navegador no celular | Faz a página caber na tela do celular |
| `link rel="canonical"` | Buscadores | Informa qual é o endereço oficial da página |
| `meta property="og:..."` (Open Graph) | WhatsApp, Telegram, Facebook, LinkedIn, Discord, Slack e outros | Título, texto e imagem da prévia quando o link é compartilhado |
| `meta name="twitter:card"` | X (Twitter) | Tipo de cartão da prévia, aqui com imagem grande |

Ou seja, as tags servem a vários públicos: o Google (description e canonical), os navegadores (viewport e theme-color) e qualquer lugar onde o link seja compartilhado (Open Graph).

## 4. Decisões tomadas

### title, description e canonical (únicos por página)

| Página | title | description |
|--------|-------|-------------|
| `index.html` | Tipos de café: espresso, cappuccino e café coado (48 caracteres) | Conheça os tipos de café: veja como são feitos o espresso, o cappuccino e o café coado, compare intensidade e leite e aprenda dicas de preparo. (143 caracteres) |
| `sobre.html` | Como escolher seu café e perguntas frequentes (45 caracteres) | Saiba como escolher entre espresso, cappuccino e café coado, tire dúvidas comuns sobre café e conheça o projeto Tipos de Café, feito no IFTM. (141 caracteres) |

Cada página tem o seu próprio `<link rel="canonical">`, com URL absoluta igual à do `sitemap.xml`.

### Open Graph e favicon

- `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:locale` e `og:image` com largura, altura e texto alternativo
- Imagem de capa `imagens/capa.jpg` com **1200×630 px** (URL absoluta), feita a partir da foto do cappuccino. Usei JPG porque alguns aplicativos de mensagem não mostram WebP na prévia
- `twitter:card = summary_large_image`
- Favicon em SVG (`favicon.svg`)

### Dados estruturados (JSON-LD)

Pela tabela da aula, um tema informativo pede **Article + FAQPage**:

- `index.html`: **Article** (`headline`, `description`, `image`, `author`, `datePublished`, `dateModified`)
- `sobre.html`: **FAQPage** com 4 perguntas, que são exatamente as que aparecem na página dentro de `<details>`

Validação em validator.schema.org: print em `prints/schema-validator.png`.

### Imagens

- As 3 fotos foram redimensionadas e convertidas de JPG (1312×816, cerca de 650 KB cada) para **WebP** (640×398, cerca de 22 KB cada)
- Todas com `alt` descritivo, `width="320"` e `height="199"` (evita o layout "pular" ao carregar)
- A foto da primeira tela (espresso) **não** usa `loading="lazy"` e recebe `fetchpriority="high"`; as outras duas usam `loading="lazy"`

### URLs e links internos

- URLs curtas, em minúsculas e sem parâmetros: `/` e `/sobre.html`
- Nomes de imagem com hífen (`cafe-espresso.webp`, `cafe-coado.webp`)
- Links descritivos entre as duas páginas, sem "clique aqui". Exemplos: "como escolher o seu café", "comparativo entre os tipos de café", "perguntas frequentes sobre café", "página inicial com os tipos de café"

### robots.txt e sitemap.xml

- `robots.txt` na raiz do repositório: libera todos os robôs e informa o endereço do sitemap
- `sitemap.xml` com as 2 páginas, URLs absolutas iguais ao canonical e `lastmod` em AAAA-MM-DD
- Como o site fica em `usuario.github.io/repositorio/`, os buscadores só leem o `robots.txt` da raiz do domínio. O arquivo fica no projeto para cumprir o requisito, e o sitemap pode ser enviado pelo Google Search Console

## 5. Lighthouse (celular): antes e depois

Como medir: Chrome em aba anônima, F12, Lighthouse, dispositivo **Celular**, todas as categorias, **Analyze page load**.

- **Antes:** site da Atividade 1, medido antes de enviar os arquivos da Atividade 2
- **Depois:** site publicado com a Atividade 2

| Categoria | Antes (Atividade 1) | Depois (Atividade 2) | Meta |
|-----------|---------------------|----------------------|------|
| Desempenho | __ | __ | - |
| Acessibilidade | __ | __ | ≥ 90 |
| Boas práticas | __ | __ | - |
| SEO | __ | __ | ≥ 95 |

Prints: `prints/lighthouse-antes.png` e `prints/lighthouse-depois.png`.

### O que o Lighthouse apontou e como foi corrigido

| Item reprovado no "antes" | Correção |
|---------------------------|----------|
| Documento sem meta description | `meta name="description"` em cada página |
| Favicon com erro 404 no console | `favicon.svg` |
| Imagens grandes demais | Fotos convertidas para WebP (de cerca de 650 KB para cerca de 22 KB) |
| (preencher o que mais apareceu no relatório) | __ |

## 6. Checklist final

- [x] title e description únicos em cada página
- [x] canonical, Open Graph (imagem 1200×630) e favicon
- [x] JSON-LD (Article e FAQPage)
- [x] robots.txt e sitemap.xml na raiz
- [x] URLs amigáveis e links internos descritivos
- [x] Imagens WebP com alt, width/height e `loading="lazy"` fora da primeira tela
- [ ] Notas do Lighthouse preenchidas e prints enviados
- [ ] Print do validator.schema.org enviado
