const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

const projetos = [
    {
        id: 1,
        titulo: 'Sistema de Controle de Estoque',
        descricao: 'Aplicação desenvolvida para gerenciar o estoque de uma pequena loja local.',
        tecnologia: 'Node.js'
    },
    {
        id: 2,
        titulo: 'Algoritmo de Ordenação Visual',
        descricao: 'Trabalho da disciplina de Estrutura de Dados que demonstra algoritmos de ordenação.',
        tecnologia: 'Python'
    },
    {
        id: 3,
        titulo: 'Calculadora de Notas',
        descricao: 'Ferramenta simples para ajudar estudantes a calcularem a média semestral.',
        tecnologia: 'HTML/CSS/JS'
    }
];

app.get('/api/projetos', (req, res) => {
    res.json(projetos);
});

app.post('/contato', (req, res) => {
    const { nome, email, mensagem } = req.body;
    
    res.send(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <title>Contato Enviado</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body style="display: flex; justify-content: center; align-items: center; text-align: center;">
            <div class="container" style="background: white; padding: 40px; border-radius: 8px; border: 1px solid #e0e0e0;">
                <h1 style="color: #333; margin-bottom: 20px;">Mensagem Recebida!</h1>
                <p style="color: #555; margin-bottom: 30px;">Obrigado por entrar em contato, <strong>${nome}</strong>. Responderei em breve no e-mail: ${email}.</p>
                <a href="/" class="btn" style="text-decoration: none;">Voltar para o Portfólio</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
