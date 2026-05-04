const app = require('./app');
const criarTabelaUsuarios = require('./banco/criarTabela');

const porta = process.env.PORT || 3000;

async function iniciarServidor() {
    try {
        await criarTabelaUsuarios();

        app.listen(porta, () => {
            console.log(`Servidor rodando na porta ${porta}`);
        });
    } catch (erro) {
        console.error('Erro ao iniciar servidor:', erro.message);
        process.exit(1);
    }
}

iniciarServidor();
