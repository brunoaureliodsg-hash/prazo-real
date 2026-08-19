# Prazo Real

Aplicação web simples para ajudar designers freelancers a estimar a data de entrega de um projeto.

## Stack

- Node.js + [Express](https://expressjs.com/) (servidor estático)
- HTML, CSS e JavaScript puros no front-end (sem framework, sem build step)

Todo o cálculo de prazo acontece no navegador (`public/app.js`) — não há banco de dados, login ou APIs externas.

## Como rodar localmente

Pré-requisito: [Node.js](https://nodejs.org/) instalado (versão 18 ou superior recomendada).

```bash
# instalar dependências
npm install

# iniciar o servidor
npm start
```

A aplicação estará disponível em [http://localhost:3000](http://localhost:3000).

## Como fazer deploy

Como é uma aplicação Node.js simples servindo arquivos estáticos, ela pode ser publicada em qualquer serviço que rode Node.js (Render, Railway, Fly.io, Heroku, etc.):

1. Envie o projeto para um repositório Git.
2. Configure o serviço de hospedagem para rodar `npm install` e depois `npm start`.
3. Defina a variável de ambiente `PORT` se o serviço exigir uma porta específica (o servidor já lê `process.env.PORT`).

Alternativamente, por ser puramente estática no front-end, a pasta `public/` também pode ser hospedada isoladamente em qualquer serviço de arquivos estáticos (Netlify, Vercel, GitHub Pages), caso o servidor Express não seja necessário.

## Como funciona o cálculo

1. **Dias úteis estimados** = arredondamento para cima de `(horas estimadas × (1 + margem de segurança)) ÷ horas disponíveis por dia`.
2. **Data de entrega recomendada** = data de início + dias úteis estimados, pulando sábados e domingos.
