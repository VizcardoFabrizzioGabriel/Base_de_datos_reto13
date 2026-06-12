const db = require('../config/database');

class Reporte {
  static async porFecha(fecha) {
    try {
      const result = await db.select('sp_anuncios_por_fecha_f', [fecha]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async diaSiguiente() {
    try {
      const result = await db.select('sp_anuncios_dia_siguiente_f');
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async exportar() {
    try {
      const result = await db.select('sp_exportar_publicacion_f');
      return result.rows;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Reporte;