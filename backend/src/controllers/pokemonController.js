const Pokemon = require('../models/Pokemon');

// @desc    Récupérer tous les Pokémon
// @route   GET /api/pokemons
// @access  Public
const getAllPokemons = async (req, res) => {
  try {
    const { type, search, sort } = req.query;
    
    // Construction de la requête
    let query = {};
    
    // Filtre par type
    if (type) {
      query.type = type;
    }
    
    // Recherche par nom
    if (search) {
      query.$text = { $search: search };
    }
    
    // Options de tri
    let sortOptions = {};
    if (sort === 'newest') {
      sortOptions.createdAt = -1;
    } else if (sort === 'oldest') {
      sortOptions.createdAt = 1;
    } else {
      sortOptions.name = 1; // Tri alphabétique par défaut
    }
    
    const pokemons = await Pokemon.find(query).sort(sortOptions);
    
    res.json({
      success: true,
      count: pokemons.length,
      data: pokemons
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
};

// @desc    Récupérer un Pokémon par ID
// @route   GET /api/pokemons/:id
// @access  Public
const getPokemonById = async (req, res) => {
  try {
    const pokemon = await Pokemon.findById(req.params.id);
    
    if (!pokemon) {
      return res.status(404).json({
        success: false,
        message: 'Pokémon non trouvé'
      });
    }
    
    res.json({
      success: true,
      data: pokemon
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
};

// @desc    Ajouter un nouveau Pokémon
// @route   POST /api/pokemons
// @access  Public
const createPokemon = async (req, res) => {
  try {
    // Vérifier si le Pokémon existe déjà
    const existingPokemon = await Pokemon.findOne({ name: req.body.name });
    if (existingPokemon) {
      return res.status(400).json({
        success: false,
        message: 'Un Pokémon avec ce nom existe déjà'
      });
    }
    
    const pokemon = await Pokemon.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Pokémon créé avec succès',
      data: pokemon
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: 'Erreur de validation',
        errors: messages
      });
    }
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
};

// @desc    Mettre à jour un Pokémon
// @route   PUT /api/pokemons/:id
// @access  Public
const updatePokemon = async (req, res) => {
  try {
    // Vérifier si le nouveau nom existe déjà (sauf pour le Pokémon actuel)
    if (req.body.name) {
      const existingPokemon = await Pokemon.findOne({
        name: req.body.name,
        _id: { $ne: req.params.id }
      });
      
      if (existingPokemon) {
        return res.status(400).json({
          success: false,
          message: 'Un Pokémon avec ce nom existe déjà'
        });
      }
    }
    
    const pokemon = await Pokemon.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );
    
    if (!pokemon) {
      return res.status(404).json({
        success: false,
        message: 'Pokémon non trouvé'
      });
    }
    
    res.json({
      success: true,
      message: 'Pokémon mis à jour avec succès',
      data: pokemon
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: 'Erreur de validation',
        errors: messages
      });
    }
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
};

// @desc    Supprimer un Pokémon
// @route   DELETE /api/pokemons/:id
// @access  Public
const deletePokemon = async (req, res) => {
  try {
    const pokemon = await Pokemon.findByIdAndDelete(req.params.id);
    
    if (!pokemon) {
      return res.status(404).json({
        success: false,
        message: 'Pokémon non trouvé'
      });
    }
    
    res.json({
      success: true,
      message: 'Pokémon supprimé avec succès',
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
};

// @desc    Récupérer tous les types disponibles
// @route   GET /api/pokemons/types/all
// @access  Public
const getAllTypes = async (req, res) => {
  try {
    const types = await Pokemon.distinct('type');
    
    res.json({
      success: true,
      count: types.length,
      data: types.sort()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
};

module.exports = {
  getAllPokemons,
  getPokemonById,
  createPokemon,
  updatePokemon,
  deletePokemon,
  getAllTypes
};