const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post("/soma", (req, res) => {
  const numeros = req.body.numeros;

  if (!numeros) {
    return res.status(400).json({ erro: "Informe o campo 'numeros'." });
  }

  let soma = 0;

  // percorrer cada valor e somar se for número
  for (let i = 0; i < numeros.length; i++) {
    const valor = Number(numeros[i]);
    if (!isNaN(valor)) {
      soma = soma + valor;
    }
  }

  return res.status(200).json({
    numerosEnviados: numeros,
    soma: soma
  });
});

app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});


