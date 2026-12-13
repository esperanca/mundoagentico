# Mundo Agêntico

Dicas e tutoriais sobre agentes de IA: como eles funcionam, como construir um e como colocá-lo para trabalhar no dia a dia.

## Para quem é

Para quem quer sair da conversa com o chatbot e montar fluxos em que a IA executa tarefas, usa ferramentas e toma pequenas decisões. Não é preciso saber programar para acompanhar a maior parte do conteúdo.

## Como o repositório está organizado

O site usa [Eleventy](https://www.11ty.dev/) e fica todo dentro de `src/`:

```
src/dicas/        textos curtos, uma ideia por arquivo
src/tutoriais/    passo a passo completos, do zero ao resultado
src/_includes/    layouts das páginas
src/css/          estilo do site
```

Para publicar uma dica ou um tutorial, crie um arquivo `.md` na pasta certa com `title`, `description`, `tempo` e `order` no cabeçalho.

## Como rodar

```bash
npm install
npm start
```

O site abre em `http://localhost:8080`. Para gerar a versão final em `_site/`, use `npm run build`.

## Publicação

A cada push na `main`, um GitHub Action gera o site e grava o resultado na branch `deploy`. A Hostinger puxa essa branch e publica em [mundoagentico.com.br](https://mundoagentico.com.br). Não edite a `deploy` à mão: ela é refeita a cada build.

## Como contribuir

Abra uma issue com a sua sugestão ou envie um pull request. Cada dica ou tutorial deve caber em um único arquivo Markdown, com título claro e exemplos reais.
