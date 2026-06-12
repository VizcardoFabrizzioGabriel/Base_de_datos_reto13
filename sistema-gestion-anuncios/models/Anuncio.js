const db = require('../config/database');

class Anuncio {
  static async crear(datos) {
    const { id_cliente, contenido, fecha_publicacion, costo } = datos;
    try {
      await db.call('sp_crear_anuncio_f', [
        parseInt(id_cliente),
        contenido,
        fecha_publicacion,
        parseFloat(costo)
      ]);
      return { exito: true };
    } catch (error) {
      throw error;
    }
  }

  static async actualizar(id, datos) {
    const { contenido, fecha_publicacion, costo } = datos;
    try {
      await db.call('sp_actualizar_anuncio_f', [
        parseInt(id),
        contenido,
        fecha_publicacion,
        parseFloat(costo)
      ]);
      return { exito: true };
    } catch (error) {
      throw error;
    }
  }

  static async eliminar(id) {
    try {
      await db.call('sp_eliminar_anuncio_f', [parseInt(id)]);
      return { exito: true };
    } catch (error) {
      throw error;
    }
  }

  static async listar() {
    try {
      const result = await db.select('sp_listar_anuncios_f');
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async buscar(termino) {
    try {
      const result = await db.select('sp_buscar_anuncio_f', [termino]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async buscarPorId(id) {
    try {
      const result = await db.select('sp_buscar_anuncio_por_id_f', [parseInt(id)]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async listarPendientesRevision() {
    try {
      const result = await db.select('sp_listar_pendientes_revision_f');
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async listarRevisados() {
    try {
      const result = await db.select('sp_listar_revisados_f');
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async listarAprobadosSinProgramar() {
    try {
      const result = await db.select('sp_listar_aprobados_sin_programar_f');
      return result.rows;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Anuncio;