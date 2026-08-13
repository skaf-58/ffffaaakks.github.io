# Nifrep Notícias — protótipo do site

Site institucional construído a partir do wireframe `Wireframe Perfin.pdf`,
com a marca renomeada de **Perfin** para **Nifrep**. HTML + CSS + JavaScript
puros, sem build step e sem dependências externas.

## Páginas

| Arquivo | Tela do wireframe |
| --- | --- |
| `index.html` | Home combinada — manchete, últimas notícias, resumo do dia, trend topics e mais lidas |
| `busca.html` | Resultados de busca — filtros de fonte, período e tema |
| `tema.html?tema=<slug>` | Página de editoria — destaque, subtemas e resumo da semana |
| `mais-lidas.html` | Ranking por período, com filtro de fonte e tema |

Temas disponíveis: `macro`, `mercados`, `empresas`, `energia-infra`,
`internacional` (ver `js/data.js`).

## Dados

Todo o conteúdo é mock local em `js/data.js` — não há backend. As páginas leem
desse mesmo arquivo, então os números batem entre home, busca, tema e ranking.

## Interações implementadas

- Busca no cabeçalho redireciona para `busca.html?q=...` em qualquer página.
- Home: marcar notícias no feed e gerar o "Resumo do dia" a partir da seleção.
- Busca: filtros de fonte (checkbox), período e tema (multi-seleção), termo
  destacado nos resultados, paginação.
- Tema: pílulas de subtema (ex.: Elétrico/Saneamento/Transporte em Energia &
  Infra) filtram a lista "No tema" e o destaque.
- Mais lidas: abas 24h/7 dias/30 dias trocam o ranking; filtros de fonte e
  tema por `<select>`.
- Ações sem tela própria no protótipo (Alertas, Salvos, abrir notícia
  completa, salvar alerta de busca, seguir tema) mostram um toast avisando
  que o recurso não foi incluído, em vez de link quebrado.

## Rodar localmente

Não precisa de servidor — basta abrir `index.html` no navegador. Para testar
com um servidor local (recomendado, evita restrições de `file://` em alguns
navegadores):

```bash
python -m http.server 8000
```

e acessar `http://localhost:8000`.

## Identidade visual

Azul-marinho + branco quente, verde só como destaque (`css/style.css`,
variáveis no `:root`), fonte Avenir com fallback Helvetica — conforme
anotação do wireframe original.

## Fora do escopo (por enquanto)

- Página de leitura completa da notícia (o próprio wireframe lista isso como
  ideia de próximo passo, não como tela do escopo atual).
- Publicação/deploy do site.
