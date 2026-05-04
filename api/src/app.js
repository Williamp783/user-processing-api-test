const express = require('express');
const usuarioRouter = require('./routers/usuarioRouter');

const app = express();

app.use(express.json());
app.use(usuarioRouter);

app.use((req, res) => {
    return res.status(404).json({
        mensagem: 'Rota nao encontrada'
    });
});

module.exports = app;
