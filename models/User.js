const { getPool } = require('../conexion');

const findOne = async (where) => {
  const pool = getPool();
  if (where.email) {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [where.email]);
    return rows[0] || null;
  }

  if (where.id) {
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [where.id]);
    return rows[0] || null;
  }

  return null;
};

const create = async ({ username, email, password }) => {
  const pool = getPool();
  const [result] = await pool.query(
    'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
    [username, email, password]
  );

  return { id: result.insertId, username, email, password };
};

module.exports = { findOne, create };
