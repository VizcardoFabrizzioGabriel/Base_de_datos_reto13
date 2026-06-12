const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

pool.on('connect', () => {
  console.log('Conexion establecida con PostgreSQL');
});

pool.on('error', (err) => {
  console.error('Error inesperado en pool de PostgreSQL:', err.message);
  process.exit(-1);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  call: (procedure, params) => {
    const placeholders = params.map((_, i) => `$${i + 1}`).join(', ');
    const query = `CALL ${procedure}(${placeholders})`;
    return pool.query(query, params);
  },
  select: (functionName, params = []) => {
    const placeholders = params.length > 0 
      ? params.map((_, i) => `$${i + 1}`).join(', ') 
      : '';
    const query = params.length > 0 
      ? `SELECT * FROM ${functionName}(${placeholders})` 
      : `SELECT * FROM ${functionName}()`;
    return pool.query(query, params);
  },
  pool: pool
};