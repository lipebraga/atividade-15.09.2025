const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

// rota POST /soma
app.post("/soma", (req, res) => {
  try {
    const { numeros } = req.body;

    // validação simples
    if (!numeros) {
      return res.status(400).json({ erro: "Informe o campo 'numeros'." });
    }

    if (!Array.isArray(numeros)) {
      return res.status(400).json({ erro: "'numeros' deve ser uma lista de números." });
    }

    if (numeros.length === 0) {
      return res.status(400).json({ erro: "A lista de números não pode estar vazia." });
    }

    // verificar se todos os valores são numéricos usando isNaN
    for (let i = 0; i < numeros.length; i++) {
      if (isNaN(numeros[i])) {
        return res.status(400).json({ erro: "Todos os valores devem ser numéricos." });
      }
    }

    // calcular a soma usando reduce
    const resultado = numeros.reduce((acumulador, valorAtual) => acumulador + Number(valorAtual), 0);

    return res.status(200).json({
      numeros: [2,4,6,10],
      soma: resultado
    });

  } catch (error) {
    return res.status(500).json({ erro: "Ocorreu um erro no servidor." });
  }
});

app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});
