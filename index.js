import express from 'express';

const app = express();

// 1. Rota Inicial
app.get('/', (req, res) => {
    res.send('<h1 style="color:blue">CRIANDO UM SERVIDOR COM EXPRESS.JS</h1>');
});

// 2. Nova Rota: Sobre
app.get('/sobre', (req, res) => {
    res.send('<h1 style="color:green">Página Sobre.</h1>');
});

// 3. Nova Rota: Contato
app.get('/contato', (req, res) => {
    res.send('<h1 style="color:orange">Página Contato.</h1>');
});

app.get('/empresa', (req, res) => {
    res.send('<h1 style="color:purple">Página Empresa.</h1>');
});
// O LISTEN DEVE FICAR SEMPRE NA ÚLTIMA LINHA DO ARQUIVO!
app.listen(3001, () => {
    console.log('Tudo certo, servidor iniciado na Porta 3001');
});
