const db = require("../config/database");

exports.findByUsername = async (username) => {
  const connection = await db.getConnection();
  const [rows] = await connection.execute(
    "SELECT * FROM users WHERE username = ?",
    [username],
  );
  return rows[0] || null;
};

exports.create = async (username, passwordHash) => {
  const connection = await db.getConnection();
  const [result] = await connection.execute(
    "INSERT INTO users (username, password_hash) VALUES (?, ?)",
    [username, passwordHash],
  );

  return { id: result.insertId, username };
};
