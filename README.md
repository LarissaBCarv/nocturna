# Collors Brasil — landing page (demonstração)

Página do estúdio: artistas da casa, orçamento que monta a mensagem do
WhatsApp, galeria de trabalhos, endereço e horários.

HTML, CSS e JavaScript puro. Sem build, sem framework, sem npm.

## Estrutura

```
collors/
├── index.html          estrutura da página
├── css/estilo.css      identidade visual (preto e dourado)
├── js/site.js          monta as seções e o orçamento
├── dados/conteudo.js   ← ÚNICO arquivo que o cliente edita
├── img/logo.png        logotipo
└── img/                fotos dos artistas e do portfólio
```

## O que o estúdio edita

Tudo em `dados/conteudo.js`:

- **artistas** — nome, estilos, foto e Instagram de cada tatuador. A lista
  alimenta tanto os cards quanto o seletor do formulário de orçamento.
- **galeria** — nomes dos arquivos de imagem da pasta `img/`. Lista vazia
  mostra espaços neutros.
- **horarios** — dias e horários, com destaque automático no dia de hoje.
- **estudio** — endereço, mapa, WhatsApp que recebe os orçamentos e Instagram.

Para incluir uma foto: coloque o arquivo em `img/` e escreva o nome no
campo correspondente, por exemplo `foto: "sasha.jpg"`.

## Rodando no VS Code

1. Abra a pasta no VS Code.
2. Instale a extensão **Live Server**.
3. Botão direito no `index.html` → **Open with Live Server**.

## Pendências desta demonstração

- Fotos dos artistas e do portfólio
- Estilos de cada tatuador
- Confirmar qual WhatsApp recebe os orçamentos
- Logotipo em alta resolução ou em vetor (o atual veio de um print)
- Definir se a parte de graffiti entra como seção própria

---
Desenvolvido por Larissa Borges — larissa-borges.vercel.app
