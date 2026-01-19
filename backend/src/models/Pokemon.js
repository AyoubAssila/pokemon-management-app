const mongoose = require('mongoose');

const pokemonSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Le nom est requis'],
    unique: true,
    trim: true,
    minlength: [2, 'Le nom doit avoir au moins 2 caractères'],
    maxlength: [50, 'Le nom ne peut pas dépasser 50 caractères']
  },
  type: {
    type: [String],
    required: [true, 'Le type est requis'],
    enum: [
      'Normal', 'Fire', 'Water', 'Grass', 'Electric', 'Ice', 
      'Fighting', 'Poison', 'Ground', 'Flying', 'Psychic', 
      'Bug', 'Rock', 'Ghost', 'Dark', 'Dragon', 'Steel', 'Fairy'
    ]
  },
  image: {
    type: String,
    required: [true, "L'image est requise"],
    match: [
      /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))$/i,
      'URL image invalide. Formats acceptés: png, jpg, jpeg, gif, webp'
    ]
  },
  abilities: {
    type: [String],
    default: []
  },
  stats: {
    hp: { type: Number, min: 1, max: 255, default: 50 },
    attack: { type: Number, min: 5, max: 190, default: 50 },
    defense: { type: Number, min: 5, max: 250, default: 50 },
    speed: { type: Number, min: 5, max: 200, default: 50 }
  },
  description: {
    type: String,
    maxlength: 500,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index pour la recherche
pokemonSchema.index({ name: 'text', type: 'text' });

const Pokemon = mongoose.model('Pokemon', pokemonSchema);

module.exports = Pokemon;