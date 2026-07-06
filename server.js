const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware para tratar erros de JSON inválido no corpo da requisição
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        console.error('Erro de JSON inválido detectado:', err.message);
        return res.status(400).json({ error: 'JSON inválido. Certifique-se de que o formato está correto.' });
    }
    next(err);
});

let menu = [];
let favoritos_menu = [];
let acai_personalizado = [];
let favoritos_acai_personalizado = [];

app.post('/menu', (req, res) => {
    const { nome, preco, descricao, favorito } = req.body;
    menu.push({ nome, preco, descricao, favorito });

    if (favorito) {
        favoritos_menu.push({ nome, preco, descricao });
    }

    res.json(menu);
});

app.get('/menu', (req, res) => {
    res.json(menu);
});

app.delete('/menu', (req, res) => {
    const { nome } = req.body;
    menu = menu.filter(item => item.nome !== nome);
    favoritos_menu = favoritos_menu.filter(item => item.nome !== nome);
    res.json(menu);
});

app.put('/menu', (req, res) => {
    const { nome, preco, descricao } = req.body;
    const item = menu.find(item => item.nome === nome);
    if (item) {
        item.preco = preco;
        item.descricao = descricao;
    }
    const favItem = favoritos_menu.find(item => item.nome === nome);
    if (favItem) {
        favItem.preco = preco;
        favItem.descricao = descricao;
    }
    res.json(menu);
});

app.post('/menu/acai_personalizado', (req, res) => {
    const { nome, descricao, favorito } = req.body;
    acai_personalizado.push({ nome, descricao, favorito });

    if (favorito) {
        favoritos_acai_personalizado.push({ nome, descricao });
    }

    res.json(acai_personalizado);
});

app.get('/menu/acai_personalizado', (req, res) => {
    res.json(acai_personalizado);
});

app.delete('/menu/acai_personalizado', (req, res) => {
    const { nome } = req.body;
    acai_personalizado = acai_personalizado.filter(item => item.nome !== nome);
    favoritos_acai_personalizado = favoritos_acai_personalizado.filter(item => item.nome !== nome);
    res.json(acai_personalizado);
});

app.put('/menu/acai_personalizado', (req, res) => {
    const { nome, descricao } = req.body;
    const item = acai_personalizado.find(item => item.nome === nome);
    if (item) {
        item.descricao = descricao;
    }
    const favItem = favoritos_acai_personalizado.find(item => item.nome === nome);
    if (favItem) {
        favItem.descricao = descricao;
    }
    res.json(acai_personalizado);
});

app.get('/favoritos', (req, res) => {
    res.json(favoritos_menu);
});

app.get('/favoritos/acai_personalizado', (req, res) => {
    res.json(favoritos_acai_personalizado);
});

// Gerenciador de erros global para evitar quedas do servidor
app.use((err, req, res, next) => {
    console.error('Erro não tratado:', err);
    res.status(500).json({ error: 'Ocorreu um erro interno no servidor.' });
});

app.listen(3001, () => {
    console.log('Servidor rodando em http://localhost:3001');
});

