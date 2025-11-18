// Exemplo de API Node.js usando Express para conectar a um banco de dados
// e servir dados para o site "nyang-dream-shopping"

const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const app = express();

app.use(express.json());
app.use(cors()); // Permite conexões do frontend

// Configuração da conexão com banco de dados MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'seu_usuario',
    password: 'sua_senha',
    database: 'nyang_loja'
});

db.connect((err) => {
    if (err) {
        console.error('Erro ao conectar com o banco de dados:', err);
    } else {
        console.log('Conectado ao banco de dados MySQL.');
    }
});

// Rota para obter a lista de produtos
app.get('/api/produtos', (req, res) => {
    const sql = 'SELECT id, nome, preco, imagem FROM produtos';
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ erro: 'Erro ao buscar produtos.' });
        }
        res.json(results);
    });
});

// Rota para adicionar novo pedido
app.post('/api/pedidos', (req, res) => {
    const { produtos, total, status, data } = req.body;
    const sql = 'INSERT INTO pedidos (produtos, total, status, data) VALUES (?, ?, ?, ?)';
    db.query(
        sql,
        [JSON.stringify(produtos), total, status, data],
        (err, result) => {
            if (err) {
                return res.status(500).json({ erro: 'Erro ao salvar pedido.' });
            }
            res.json({ sucesso: true, pedidoId: result.insertId });
        }
    );
});

// Rota para listar pedidos de um usuário (exemplo usando user_id)
app.get('/api/pedidos/:user_id', (req, res) => {
    const { user_id } = req.params;
    const sql = 'SELECT * FROM pedidos WHERE user_id = ? ORDER BY data DESC';
    db.query(sql, [user_id], (err, results) => {
        if (err) {
            return res.status(500).json({ erro: 'Erro ao buscar pedidos.' });
        }
        res.json(results);
    });
});

// Iniciar o servidor
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
});
