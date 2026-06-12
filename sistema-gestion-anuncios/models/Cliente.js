const db = require('../config/database');

class Cliente {
  static async crear(datos) {
    const { nombre_razon_social, documento, telefono, correo, direccion } = datos;
    try {
      await db.call('sp_crear_cliente_f', [
        nombre_razon_social,
        documento,
        telefono,
        correo,
        direccion || null
      ]);
      return { exito: true };
    } catch (error) {
      throw error;
    }
  }

  static async actualizar(id, datos) {
    const { nombre_razon_social, documento, telefono, correo, direccion } = datos;
    try {
      await db.call('sp_actualizar_cliente_f', [
        parseInt(id),
        nombre_razon_social,
        documento,
        telefono,
        correo,
        direccion || null
      ]);
      return { exito: true };
    } catch (error) {
      throw error;
    }
  }

  static async eliminar(id) {
    try {
      await db.call('sp_eliminar_cliente_f', [parseInt(id)]);
      return { exito: true };
    } catch (error) {
      throw error;
    }
  }

  static async listar() {
    try {
      const result = await db.select('sp_listar_clientes_f');
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async buscar(termino) {
    try {
      const result = await db.select('sp_buscar_cliente_f', [termino]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async buscarPorId(id) {
    try {
      const result = await db.select('sp_buscar_cliente_por_id_f', [parseInt(id)]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Cliente;