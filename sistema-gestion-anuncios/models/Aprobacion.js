const db = require('../config/database');

class Aprobacion {
  static async aprobar(id_anuncio, observacion) {
    try {
      await db.call('sp_aprobar_anuncio_f', [
        parseInt(id_anuncio),
        observacion || 'Anuncio aprobado para publicacion'
      ]);
      return { exito: true };
    } catch (error) {
      throw error;
    }
  }

  static async rechazar(id_anuncio, observacion) {
    try {
      await db.call('sp_rechazar_anuncio_f', [
        parseInt(id_anuncio),
        observacion
      ]);
      return { exito: true };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Aprobacion;