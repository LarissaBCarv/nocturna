# NOCTURNA Tattoo Studio — página de demonstração

Landing page fictícia de um estúdio de tatuagem: artistas da casa, portfólio,
formulário de orçamento que abre o WhatsApp com a mensagem pronta, endereço e
horários. Serve de modelo para adaptar a estúdios reais.

HTML, CSS e JavaScript puro. Sem build, sem framework, sem npm.

## Estrutura

```
├── index.html          estrutura da página
├── css/estilo.css      identidade visual (preto e dourado)
├── js/site.js          monta as seções e o orçamento
├── dados/conteudo.js   ← ÚNICO arquivo que o estúdio edita
└── img/                logo, imagem de prévia (og.jpg) e fotos
```

## O que o estúdio edita (dados/conteudo.js)

- **estudio** — nome, cidade, UF, endereço, link do mapa, WhatsApp que recebe
  os orçamentos, Instagram e logo. Campos vazios escondem o botão
  correspondente.
- **artistas** — nome, estilos, foto e Instagram de cada tatuador. A lista
  alimenta os cards e o seletor do formulário.
- **galeria** — nomes dos arquivos da pasta `img/`. Lista vazia mostra
  espaços neutros.
- **horarios** — dias e horários, com destaque automático no dia de hoje.

Para incluir uma foto: coloque o arquivo em `img/` e escreva o nome no campo,
por exemplo `foto: "sasha.jpg"`.

## Adaptar para um novo estúdio (checklist)

1. `dados/conteudo.js`: nome, cidade, UF, WhatsApp, artistas e horários.
2. `index.html` (no `<head>`): `<title>`, `description` e `og:title` com o nome
   do estúdio. Esses textos precisam estar no HTML porque o WhatsApp e o
   Instagram não executam JavaScript ao montar a prévia do link.
3. `index.html`: troque `SEU-ENDERECO.vercel.app` no `og:image` pelo endereço
   publicado e substitua `img/og.jpg` (1200x630) pela imagem do estúdio.
4. `logo`: troque o arquivo em `img/` ou deixe `logo: ""` para mostrar só o
   nome em texto.
5. Teste o formulário no celular: ele deve abrir o WhatsApp com a mensagem.

## Rodando no VS Code

1. Abra a pasta no VS Code.
2. Instale a extensão **Live Server**.
3. Botão direito no `index.html` → **Open with Live Server**.

## Aviso

Estúdio, artistas e textos são fictícios. Os arquivos `img/logo.png`
(alta resolução) e `img/logo-web.png` (usada no site) são o logotipo da
demonstração.

---
Desenvolvido por Larissa Borges — larissa-borges.vercel.app
