const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const caminhoBanco = path.resolve(__dirname, '../../data.sqlite');

const banco = new sqlite3.Database(caminhoBanco, (erro) => {
    if (erro) {
        console.error('Erro ao conectar no banco:', erro.message);
        return;
    }

    banco.run('PRAGMA journal_mode = MEMORY');
    banco.run('PRAGMA synchronous = NORMAL');
});

module.exports = banco;
