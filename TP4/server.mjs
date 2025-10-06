import express from 'express';
import { obtenerSuperheroePorIdController, buscarSuperheroesPorAtributoControllers, obtenerSuperheroesMayoresDe30Controllers } from './controllers/superheroesController.mjs';

const app = express();
const PORT = 3005;

// Aqui se indican las Rutas
app.get('/superheroes/id/:id', obtenerSuperheroePorIdController);
app.get('/superheroes/atributo/:atributo/:valor', buscarSuperheroesPorAtributoControllers);
app.get('/superheroes/edad/mayorA30', obtenerSuperheroesMayoresDe30Controllers);

// Aqui se indica Handler para rutas no encontradas
app.use((req, res) => res.status(404).send({ mensaje: 'Ruta no encontrada' }));

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
