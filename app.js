const express = require('express');
const app = express();
const port = 3000;

const { Usuario } = require('./models'); // Asegúrate de que apunte bien

app.use(express.json()); // Para que entienda JSON

// Ruta POST para crear un usuario
app.post('/usuarios', async (req, res) => {
  try {
    const usuario = await Usuario.create(req.body);
    res.status(201).json(usuario);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: `Error al crear el usuario ${error}` });
  }
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});