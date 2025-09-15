const express = require('express'); // setando as coisas que iremos usar
const app = express();
const PORT = 8081;
const fs = require('fs');

app.use(express.json());

app.post('/somatorio', (req, res) => {
    try {
        // Validação de dados fornecidos antes de desestruturar
        if (!req.body.soma) {
            return res.status(400).send(
                "Formato inválido. Envie { soma: {'numeros' : [n1, n2, n3, nx] } }"// instrução de como usar o sistema
            );
        }

        const { numeros } = req.body.soma;

        // Verifica se todos os valores são números
        if (!numeros.every(n => typeof n === 'number')) {

        }

        // Verificação de valores
        const somaNum = numeros.reduce((acumulador, num) => {
            // Verifica se num é um número
            if (typeof num === "number" && !isNaN(num)) {
                return acumulador + num; // só soma se for número
            } else {
                return acumulador; // pula caso não seja número
            }
        }, 0);

        console.log(somaNum);


        return res.status(200).send(`A soma dos números é ${somaNum}`);// resposta para o usuário 

    } catch (error) { // tratamento de erros do lado do servidor
        console.error(error);
        res.status(500).send("Erro ao enviar o método");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
