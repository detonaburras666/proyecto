const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'capdb',
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

let pool;

const connect = async () => {
  try {
    pool = mysql.createPool(dbConfig);
    await pool.query('SELECT 1');
    console.log('MySQL conectado');
  } catch (err) {
    console.error('Error conectando a MySQL', err);
    process.exit(1);
  }
};

const getPool = () => {
  if (!pool) throw new Error('Pool de MySQL no inicializado');
  return pool;
};

module.exports = { connect, getPool };
