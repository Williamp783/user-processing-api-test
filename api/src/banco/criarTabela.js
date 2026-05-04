const banco = require('./conexao');

function criarTabelaUsuarios() {
    return new Promise((resolve, reject) => {
        const sql = `
            CREATE TABLE IF NOT EXISTS usuarios (
                id TEXT PRIMARY KEY,
                first_name TEXT NOT NULL,
                last_name TEXT NOT NULL,
                email TEXT NOT NULL
            )
        `;

        banco.run(sql, (erro) => {
            if (erro) {
                return reject(erro);
            }

            resolve();
        });
    });
}

module.exports = criarTabelaUsuarios;
