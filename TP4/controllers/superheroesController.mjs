import { obtenerSuperheroePorId, buscarSuperheroesPorAtributo, obtenerSuperheroesMayoresDe30 } from '../service/superheroesService.mjs';
import { renderizarSuperheroe, renderizarListaSuperheroes } from '../view/responseView.mjs';

export function obtenerSuperheroePorIdController(req, res) {
  const { id } = req.params;
  const superheroe = obtenerSuperheroePorId(parseInt(id, 10));

  if (superheroe) {
    res.type('application/json').send(renderizarSuperheroe(superheroe));
  } else {
    res.status(404).send({ mensaje: "Superhéroe no encontrado" });
  }
}

export function buscarSuperheroesPorAtributoControllers(req, res) {
  const { atributo, valor } = req.params;
  const superheroes = buscarSuperheroesPorAtributo(atributo, valor);

  if (superheroes.length > 0) {
    res.type('application/json').send(renderizarListaSuperheroes(superheroes));
  } else {
    res.status(404).send({ mensaje: "No se encontraron superhéroes con ese atributo" });
  }
}

export function obtenerSuperheroesMayoresDe30Controllers(req, res) {
  const superheroes = obtenerSuperheroesMayoresDe30();
  res.type('application/json').send(renderizarListaSuperheroes(superheroes));
}
