import express from 'express';

const app = express();

app. listen(3000, () => {
  console.log('Tudo certo, servidor iniciado na Porta  3000');
});

app.get('/', (req, res) => {
  res.send('<h1 style="color:blue">CRIANDO UM SERVIDOR COM EXPRESS.JS</h1>');
});