const db = require('../config/database');

class Revision {
  static async revisar(id_anuncio, observacion) {
    try {
      await db.call('sp_revisar_anuncio_f', [
        parseInt(id_anuncio),
        observacion || 'Revision ortografica completada'
      ]);
      return { exito: true };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Revision;