const db = require("../config/database");

exports.getAll = async () => {
  const con = await db.getConnection();
  const [rows] = await con.execute("SELECT * FROM tasks ORDER BY id DESC");
  return rows;
};

exports.getById = async (id) => {
  const con = await db.getConnection();
  const [rows] = await con.execute("SELECT * FROM tasks WHERE id = ?", [id]);
  return rows[0] || null;
};

exports.create = async (title) => {
  const con = await db.getConnection();
  const [result] = await con.execute(
    "INSERT INTO tasks (title, done) VALUES (?, ?)",
    [title, false],
  );

  return {
    id: result.insertId,
    title,
    done: false,
  };
};

exports.update = async (id, { title, done }) => {
  // Fetch current row so we can do partial update safely
  const current = await exports.getById(id);
  if (!current) return null;

  const newTitle = title !== undefined ? title : current.title;
  const newDone = done !== undefined ? done : current.done;

  const con = await db.getConnection();
  await con.execute("UPDATE tasks SET title = ?, done = ? WHERE id = ?", [
    newTitle,
    newDone,
    id,
  ]);

  return await exports.getById(id);
};

exports.remove = async (id) => {
  const con = await db.getConnection();
  const [result] = await con.execute("DELETE FROM tasks WHERE id = ?", [id]);
  return result.affectedRows; // 0 = not found, 1 = deleted
};
