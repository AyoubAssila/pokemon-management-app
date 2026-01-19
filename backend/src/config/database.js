const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    let uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/pokemonDB';
    
    console.log('🔗 Tentative de connexion MongoDB...');
    
    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000
    });
    
    console.log(`✅ MongoDB connecté: ${conn.connection.host}`);
    console.log(`📁 Base de données: ${conn.connection.name}`);
    
    // Vérifier si on a des données
    const Pokemon = require('../models/Pokemon');
    const count = await Pokemon.countDocuments();
    
    if (count === 0) {
      console.log('📝 Base vide - Ajout de Pokémon de démo...');
      await addDemoPokemons();
    } else {
      console.log(`📊 ${count} Pokémon(s) dans la base`);
    }
    
    return conn;
  } catch (error) {
    console.error('❌ Erreur MongoDB:', error.message);
    console.log('⚠️  Mode développement: données en mémoire');
    
    // On continue sans erreur pour le développement
    return null;
  }
};

// Fonction pour ajouter des Pokémon de démo
const addDemoPokemons = async () => {
  const demoPokemons = [
    {
      name: 'Pikachu',
      type: ['Electric'],
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
      abilities: ['Static', 'Lightning Rod'],
      stats: { hp: 35, attack: 55, defense: 40, speed: 90 },
      description: 'Quand il est en colère, il libère instantanément l\'énergie stockée dans ses joues.'
    },
    {
      name: 'Charizard',
      type: ['Fire', 'Flying'],
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png',
      abilities: ['Blaze', 'Solar Power'],
      stats: { hp: 78, attack: 84, defense: 78, speed: 100 },
      description: 'Il crache des flammes si chaudes qu\'elles peuvent faire fondre la roche.'
    },
    {
      name: 'Bulbasaur',
      type: ['Grass', 'Poison'],
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
      abilities: ['Overgrow', 'Chlorophyll'],
      stats: { hp: 45, attack: 49, defense: 49, speed: 45 },
      description: 'Il porte une graine sur son dos depuis la naissance.'
    },
    {
      name: 'Squirtle',
      type: ['Water'],
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png',
      abilities: ['Torrent', 'Rain Dish'],
      stats: { hp: 44, attack: 48, defense: 65, speed: 43 },
      description: 'Quand il rentre son long cou dans sa carapace, il éjecte de l\'eau à haute pression.'
    }
  ];
  
  try {
    const Pokemon = require('../models/Pokemon');
    await Pokemon.insertMany(demoPokemons);
    console.log(`✅ ${demoPokemons.length} Pokémon(s) de démo ajoutés`);
  } catch (err) {
    console.log('⚠️  Impossible d\'ajouter les démos:', err.message);
  }
};

module.exports = connectDB;