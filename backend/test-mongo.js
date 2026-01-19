const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb+srv://assilaayoub16_db_user:t8BzOpUBtC718IhL@pokenom-cluster.mongodb.net/pokemonDB?retryWrites=true&w=majority';

console.log('🔗 Test avec le VRAI nom: pokenom-cluster');
console.log('📝 URI:', MONGODB_URI);

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 10000
})
.then(() => {
  console.log('\n✅ ✅ ✅ SUCCÈS TOTAL !');
  console.log('MongoDB Atlas connecté avec succès !');
  console.log('Cluster: pokenom-cluster');
  console.log('Utilisateur: assilaayoub16_db_user');
  
  // Test supplémentaire
  return mongoose.connection.db.admin().ping();
})
.then(() => {
  console.log('🏓 Ping MongoDB: OK');
  process.exit(0);
})
.catch(err => {
  console.error('\n❌ ERREUR:', err.message);
  console.error('\n💡 Vérifie:');
  console.error('1. Network Access dans Atlas autorise 0.0.0.0/0');
  console.error('2. Le mot de passe est correct');
  console.error('3. L\'utilisateur a les permissions "Read and write"');
  process.exit(1);
});