// Conexión a PostgreSQL. La cadena de conexión se lee de la variable de entorno DATABASE_URL
// (tercer factor de The Twelve-Factor App): nunca se escribe en el código.
const { Pool } = require('pg');

const pool = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL })
  : null;

// Sin este manejador, un corte de la base de datos termina el proceso de Node.js.
// Con él, la API sigue activa y /salud responde 503 hasta que la conexión se recupera.
if (pool) {
  pool.on('error', (error) => console.error('Conexión con la base de datos perdida:', error.message));
}

module.exports = pool;
