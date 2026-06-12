require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 4591;

app.listen(PORT, () => {
  console.log('========================================');
  console.log('  SISTEMA DE GESTION DE ANUNCIOS');
  console.log('  El Informador Regional');
  console.log('========================================');
  console.log(`  Servidor ejecutandose en puerto: ${PORT}`);
  console.log(`  URL: http://localhost:${PORT}`);
  console.log('========================================');
});