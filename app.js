const express = require('express');// setando as coisas que iremos usar
const app = express();
const PORT = 8081;
const fs = require('fs');

app.use(express.json());

app.post('/usuarios/novos', (req, res) => {
    try {
        const { login } = req.body;
        if (!login) {//Validação de dados fornecidos
            return res.status(400).send("Formato inválido. Envie { login: { 'nome' : '', 'email' : '', 'senha' : '' } }");
        }//nome
        if (login.nome.length < 3) {
            return res.status(400).send("Nome inválido, pelo menos 3 caracteres");
        }//email
        if (!login.email.includes("@")) {
            return res.status(400).send("Email Inválido");
        }//senha
        if (login.senha.length < 4) {
            return res.status(400).send("Senha inválida, mínimo 4 caracteres");
        }
        // Carregar usuários existentes
        let usuarios = [];
        if (fs.existsSync('usuarios.json')) {
            const data = fs.readFileSync('usuarios.json', 'utf-8');
            try {
                usuarios = JSON.parse(data);// transforma o objeto
            } catch {
                usuarios = [];
            }
        }
        // Verificar email duplicado
        if (usuarios.some(u => u.email === login.email)) {
            return res.status(400).send("Email já cadastrado");
        }
        // Adicionar novo usuário
        const novoUsuario = {
            nome: login.nome,
            email: login.email,
            senha: login.senha
        };// Isso aqui já ta sendo POO, bem interessante :)

        usuarios.push(novoUsuario);// envia os dados para o objeto

        // Salva o objeto criado novoUsuario no arquivo JSON.
        fs.writeFileSync('usuarios.json', JSON.stringify(usuarios, null, 2));

        return res.status(201).json({// Mensagem de sucesso e que deu tudo certo
            mensagem: "Usuário cadastrado com sucesso",
            usuario: novoUsuario
        });
    } catch (error) {// tratamento de erros do lado do servidor
        console.error(error);
        res.status(500).send("Erro ao enviar o método");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
