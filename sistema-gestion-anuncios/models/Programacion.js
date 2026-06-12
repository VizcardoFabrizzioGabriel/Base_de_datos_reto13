const db = require('../config/database');

class Programacion {
  static async programar(id_anuncio, fecha_publicacion) {
    try {
      await db.call('sp_programar_publicacion_f', [
        parseInt(id_anuncio),
        fecha_publicacion
      ]);
      return { exito: true };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Programacion;