# Tipos de Café

Projeto da disciplina **Linguagem de Script para Web** (Análise e Desenvolvimento de Sistemas, IFTM Campus Uberaba Parque Tecnológico).

**Aluno:** Gabriel Veloso Santos Silva
**Tema:** 26 · Tipos de café (site final)

## Links

- Site publicado: https://designsvls.github.io/tipos-de-cafe4/
- Repositório: https://github.com/designsvls/tipos-de-cafe4/

## Atividade 4: Site integrado e interativo

As imagens do site foram geradas por mim no ChatGPT, para deixar o site mais bonito.

Site com 3 páginas (`index.html`, `catalogo.html` e `sobre.html`), mesmo cabeçalho, menu e rodapé em todas, tema escuro e layout responsivo.

### Interações com JavaScript

- **Menu responsivo** (`site.js`): em telas estreitas vira um botão "Menu" com `aria-expanded` e `hidden`; fecha com Esc
- **Filtro por botões** (`site.js`, página inicial): Todos, Com leite e Sem leite, usando `data-leite`, `data-filtro` e a classe `ativo`
- **Validação do formulário** (`site.js`): `required`, `minlength`, `pattern` e `type="email"`, com mensagem de erro em cada campo, `aria-invalid` e `aria-describedby`
- **Catálogo em JSON** (`catalogo.js`): carrega `dados.json` com `fetch`, com busca, filtro, ordenação e favoritos salvos no `localStorage`

### Funcionalidade extra

**Quiz "Qual café combina com você?"** (`quiz.js`, página Sobre): três perguntas e o resultado é calculado com `reduce`.

### Lighthouse (celular)

| Página | Desempenho | Acessibilidade | Boas práticas | SEO |
|--------|-----------|----------------|---------------|-----|
| index.html | | | | |
| catalogo.html | | | | |
| sobre.html | | | | |

![Lighthouse](prints/lighthouse-a4.png)

## Estrutura

```
index.html
catalogo.html
sobre.html
estilo.css
site.js
quiz.js
catalogo.js
dados.json
favicon.svg
robots.txt
sitemap.xml
imagens/
prints/
```
