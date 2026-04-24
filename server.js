const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/rx-hcg', (req, res) => {
  const { sexo, estadoHCG } = req.body;

  let resultado;

  if (sexo === 'F' && estadoHCG === 'pendiente') {
    resultado = 'Bloquear RX';
  } else if (sexo === 'F' && estadoHCG === 'positivo') {
    resultado = 'Cancelar RX';
  } else {
    resultado = 'Permitir RX';
  }

  res.json({ "Evaluar RX HCG": resultado });
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log('API corriendo en puerto', PORT);
});