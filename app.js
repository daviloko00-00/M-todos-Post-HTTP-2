const express = require('express');// setando as coisas que iremos usar
const app = express();
const PORT = 8081;
const fs = require('fs');

app.use(express.json());

app.post('/alunos/notas', (req, res) => {
    try {
        const { nome, notas } = req.body;
        let soma = 0;

        if (!nome || !notas) {//Validação de dados fornecidos
            return res.status(400).send("Formato inválido. Envie { aluno: { 'nome' : '', 'notas' : [n1, n2, n3 ... nx] } }");
        }//nome

        // VOCE TINHA COLOCADO SITUACAO.NOME
        if (nome.length < 3) {
            return res.status(400).send("Nome inválido, pelo menos 3 caracteres");
        }//notas

        // VOCE TINHA COLOCADO SITUACAO.NOTAS
        if (!isNaN(notas)) {
            return res.status(400).send("Notas Inválidas, por favor utiliza apenas números");
        }

        //tratamento para média e soma das notas
        notas.forEach(nota => {
            soma += nota;
        });

        // FALTOU CRIAR MEDIA
        let media = soma / notas.length;// lógica que ajuda a ter a resposta sobre a situação do aluno e suas notas
        let situacao = media
        if (situacao >= 6) {
            situacao = "aprovado"
        }else {
            situacao = "reprovado"
        }
        return res.status(200).json(`A média do(a) aluno(a) ${nome} com as notas ${notas} é ${media}, sua situação é ${situacao}! `)

        // SE QUISER PODE CRIAR A VARIAVEL SITUAÇÃO, E AI FAZER APENAS UMA RESPOSTA
        // let situacao = "";
        // if (media >= 6) {
        //     situacao = "aprovado";

        // } else {
        //     situacao = "reprovado";

        // }


    } catch (error) {// tratamento de erros do lado do servidor
        console.error(error);
        res.status(500).send("Erro ao enviar o método");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
// Muito obrigado ao estranho aleatório que me ajudou.