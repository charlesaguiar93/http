import express from 'express';

const app = express();

app.listen(3000, () => {
  console.log('Tudo certo, servidor iniciado na Porta  3000');
});

app.get('/sobre', (req, res) => {
  res.send('<h1 style="color:blue">PÁGINA SOBRE</h1>');
}); 
