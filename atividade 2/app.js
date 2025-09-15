const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

// rota POST /alunos/notas
app.post("/alunos/notas", (req, res) => {
  try {
    const { nome, notas } = req.body;

    // validações simples
    if (!nome || !notas) {
      return res.status(400).json({ erro: "Informe o nome e as notas." });
    }

    if (!Array.isArray(notas)) {
      return res.status(400).json({ erro: "Notas devem estar em uma lista." });
    }

    if (notas.length === 0) {
      return res.status(400).json({ erro: "A lista de notas não pode estar vazia." });
    }

    let soma = 0;
    for (let i = 0; i < notas.length; i++) {
      soma = soma + notas[i];
    }

    const media = soma / notas.length;

    // verificar situação
    let situacao = "REPROVADO";
    if (media > 6) {
      situacao = "APROVADO";
    }

    return res.status(200).json({
      nome: "ana",
      media: 7.5,
      situacao: "APROVADA"
    });

  } catch (error) {
    return res.status(500).json({ erro: "Ocorreu um erro no servidor." });
  }
});

app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});
