const { getPool } = require('../conexion');

const create = async ({ user, title, content }) => {
  const pool = getPool();
  const [result] = await pool.query(
    'INSERT INTO page_data (user_id, title, content) VALUES (?, ?, ?)',
    [user, title, JSON.stringify(content)]
  );

  return {
    id: result.insertId,
    user_id: user,
    title,
    content,
    createdAt: new Date(),
  };
};

module.exports = { create };
