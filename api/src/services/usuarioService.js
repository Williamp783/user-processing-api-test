const fs = require('fs');
const banco = require('../banco/conexao');

function salvarUsuarios(caminhoArquivo) {
    return new Promise((resolve, reject) => {
        fs.readFile(caminhoArquivo, 'utf8', (error, dados) => {
            if (error) {
                return reject(new Error('Erro ao ler arquivo'));
            }

            let usuarios;

            try {
                usuarios = JSON.parse(dados);
            } catch (erroJson) {
                return reject(new Error('Arquivo invalido'));
            }

            if (!Array.isArray(usuarios)) {
                return reject(new Error('Arquivo precisa ser uma lista'));
            }

            banco.serialize(() => {
                banco.run('BEGIN TRANSACTION', (erroTransacao) => {
                    if (erroTransacao) {
                        return reject(new Error('Erro ao iniciar transacao'));
                    }
                });

                const sql = `
                    INSERT OR REPLACE INTO usuarios
                    (id, first_name, last_name, email)
                    VALUES (?, ?, ?, ?)
                `;

                const inserir = banco.prepare(sql);
                let totalSalvo = 0;
                let deuErro = false;

                inserir.on('error', () => {
                    deuErro = true;
                });

                usuarios.forEach((usuario) => {
                    if (deuErro) {
                        return;
                    }

                    const id = usuario.id || usuario._id;

                    if (
                        id &&
                        usuario.first_name &&
                        usuario.last_name &&
                        usuario.email
                    ) {
                        inserir.run([
                            id,
                            usuario.first_name,
                            usuario.last_name,
                            usuario.email
                        ], (erroInsert) => {
                            if (erroInsert) {
                                deuErro = true;
                            }
                        });

                        totalSalvo++;
                    }
                });

                inserir.finalize((erroFinalize) => {
                    if (erroFinalize || deuErro) {
                        banco.run('ROLLBACK', () => {
                            return reject(new Error('Erro ao inserir usuarios'));
                        });
                        return;
                    }

                    banco.run('COMMIT', (erroCommit) => {
                        if (erroCommit) {
                            banco.run('ROLLBACK');
                            return reject(new Error('Erro ao salvar usuarios'));
                        }

                        resolve(totalSalvo);
                    });
                });
            });
        });
    });
}

function buscarUsuarioPorId(id) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT id, first_name, last_name, email
            FROM usuarios
            WHERE id = ?
        `;

        banco.get(sql, [id], (erro, usuario) => {
            if (erro) {
                return reject(new Error('Erro ao buscar usuario'));
            }

            resolve(usuario);
        });
    });
}

module.exports = { salvarUsuarios, buscarUsuarioPorId };
