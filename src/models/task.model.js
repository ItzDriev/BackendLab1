const db = require("../config/database");

exports.getAllForUser = async (userId) => {
  const con = await db.getConnection();
  const [rows] = await con.execute(
    "SELECT id, title, done FROM tasks WHERE user_id = ? ORDER BY id DESC",
    [userId],
  );
  return rows;
};

exports.getByIdForUser = async (userId, id) => {
  const con = await db.getConnection();
  const [rows] = await con.execute(
    "SELECT id, title, done FROM tasks WHERE id = ? AND user_id = ?",
    [id, userId],
  );
  return rows[0] || null;
};

exports.createForUser = async (userId, title) => {
  const con = await db.getConnection();
  const [result] = await con.execute(
    "INSERT INTO tasks (user_id, title, done) VALUES (?, ?, ?)",
    [userId, title, false],
  );
  return { id: result.insertId, title, done: false };
};

exports.updateForUser = async (userId, id, { title, done }) => {
  const con = await db.getConnection();

  // get current task (for partial update)
  const [existing] = await con.execute(
    "SELECT id, title, done FROM tasks WHERE id = ? AND user_id = ?",
    [id, userId],
  );
  const current = existing[0];
  if (!current) return null;

  const newTitle = title !== undefined ? title : current.title;
  const newDone = done !== undefined ? done : current.done;

  await con.execute(
    "UPDATE tasks SET title = ?, done = ? WHERE id = ? AND user_id = ?",
    [newTitle, newDone, id, userId],
  );

  return { id, title: newTitle, done: newDone };
};

exports.removeForUser = async (userId, id) => {
  const con = await db.getConnection();
  const [result] = await con.execute(
    "DELETE FROM tasks WHERE id = ? AND user_id = ?",
    [id, userId],
  );
  return result.affectedRows;
};
