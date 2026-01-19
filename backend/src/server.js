const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/database');
const pokemonRoutes = require('./routes/pokemonRoutes');

// Charger les variables d'environnement
dotenv.config();

// Initialiser Express
const app = express();

// Connecter à MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route de test
app.get('/', (req, res) => {
  res.json({ 
    message: 'API Pokémon Management 🚀',
    version: '1.0.0',
    author: 'Assila',
    endpoints: {
      allPokemons: 'GET /api/pokemons',
      pokemonById: 'GET /api/pokemons/:id',
      createPokemon: 'POST /api/pokemons',
      updatePokemon: 'PUT /api/pokemons/:id',
      deletePokemon: 'DELETE /api/pokemons/:id',
      allTypes: 'GET /api/pokemons/types/all'
    }
  });
});

// Routes API
app.use('/api/pokemons', pokemonRoutes);

// Middleware pour les routes non trouvées
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route non trouvée: ${req.method} ${req.url}`
  });
});

// Middleware de gestion des erreurs
app.use((err, req, res, next) => {
  console.error('🔥 Erreur:', err.stack);
  
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Erreur serveur',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Démarrer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
  🚀 Pokémon API Server
  📍 Port: ${PORT}
  🌐 URL: http://localhost:${PORT}
  📊 MongoDB: ${process.env.MONGODB_URI ? 'Connecté' : 'Local/Mémoire'}
  
  📋 Endpoints disponibles:
     http://localhost:${PORT}/api/pokemons
     http://localhost:${PORT}/api/pokemons/types/all
  `);
});