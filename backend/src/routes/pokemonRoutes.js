const express = require('express');
const router = express.Router();
const {
  getAllPokemons,
  getPokemonById,
  createPokemon,
  updatePokemon,
  deletePokemon,
  getAllTypes
} = require('../controllers/pokemonController');

// Routes principales
router.route('/')
  .get(getAllPokemons)    // GET /api/pokemons
  .post(createPokemon);   // POST /api/pokemons

router.route('/:id')
  .get(getPokemonById)    // GET /api/pokemons/:id
  .put(updatePokemon)     // PUT /api/pokemons/:id
  .delete(deletePokemon); // DELETE /api/pokemons/:id

// Route pour les types
router.get('/types/all', getAllTypes); // GET /api/pokemons/types/all

module.exports = router;