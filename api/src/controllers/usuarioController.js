const fs = require('fs');
const { salvarUsuarios, buscarUsuarioPorId } = require('../services/usuarioService');

async function importarUsuarios(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({
                mensagem: 'Nenhum arquivo enviado'
            });
        }

        const total = await salvarUsuarios(req.file.path);

        fs.unlink(req.file.path, () => {});

        return res.status(201).json({
            mensagem: 'Importado com sucesso',
            total
        });
    } catch (erro) {
        if (req.file && req.file.path) {
            fs.unlink(req.file.path, () => {});
        }

        return res.status(500).json({
            mensagem: erro.message || erro
        });
    }
}

async function buscar(req, res) {
    try {
        const id = req.params.id;
        const usuario = await buscarUsuarioPorId(id);

        if (!usuario) {
            return res.status(404).json({
                mensagem: 'Usuario não encontrado'
            });
        }

        return res.json({
            user: usuario
        });
    } catch (erro) {
        return res.status(500).json({
            mensagem: erro.message || erro
        });
    }
}

module.exports = { importarUsuarios, buscar };
