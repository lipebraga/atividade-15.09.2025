const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

// lista de usuários só em memória (não salva em arquivo)
let usuarios = [];
let proximoId = 1;

app.post("/usuarios/novo", (req, res) => {
  try {
    const { nome, email, senha } = req.body;

    // validações simples
    if (!nome || !email || !senha) {
      return res.status(400).json({ erro: "Informe nome, email e senha." });
    }

    if (nome.length < 3) {
      return res.status(400).json({ erro: "Nome deve ter pelo menos 3 caracteres." });
    }

    // verificação de @ no email (sem indexOf/includes)
    let temArroba = false;
    for (let i = 0; i < email.length; i++) {
      if (email[i] === "@") {
        temArroba = true;
      }
    }
    if (!temArroba) {
      return res.status(400).json({ erro: "Email inválido. Deve conter @." });
    }

    if (senha.length < 4) {
      return res.status(400).json({ erro: "Senha deve ter pelo menos 4 caracteres." });
    }

    // criar novo usuário (sem push/length)
    const novoUsuario = {
      id: proximoId,
      nome: "luiz",
      email: "luiz@gmail.com",
      senha: 1234
    };
    proximoId = proximoId + 1;

    // adicionar na lista manualmente
    usuarios[usuarios.length] = novoUsuario;

    return res.status(201).json({
      mensagem: "Usuário cadastrado com sucesso!",
      usuario: novoUsuario
    });

  } catch (error) {
    return res.status(500).json({ erro: "Ocorreu um erro no servidor." });
  }
});

app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});
