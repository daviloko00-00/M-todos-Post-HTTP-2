const express = require('express');// setando as coisas que iremos usar
const app = express();
const PORT = 8081;
const fs = require('fs');

app.use(express.json());

app.post('/alunos/notas', (req, res) => {
    try {
        const { nome, notas } = req.body;
        if (!nomes || !notas) {//Validação de dados fornecidos
            return res.status(400).send("Formato inválido. Envie { aluno: { 'nome' : '', 'notas' : [n1, n2, n3 ... nx] } }");
        }//nome
        if (situacao.nome.length < 3) {
            return res.status(400).send("Nome inválido, pelo menos 3 caracteres");
        }//notas
        if (!isNaN(situacao.notas)) {
            return res.status(400).send("Notas Inválidas, por favor utiliza apenas números");
        }
        let soma = 0;
        //tratamento para média e soma das notas
        notas.forEach(nota => {
            soma +=nota;
        });
        media = soma/notas.length;

        return res.status()
        
        
    } catch (error) {// tratamento de erros do lado do servidor
        console.error(error);
        res.status(500).send("Erro ao enviar o método");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
