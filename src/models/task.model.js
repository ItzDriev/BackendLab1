import * as db from "../config/database.js";

export const getAllForUser = async (userId) => {
  const con = await db.getConnection();
  const [rows] = await con.execute(
    "SELECT id, title, done FROM tasks WHERE user_id = ? ORDER BY id DESC",
    [userId],
  );
  return rows;
};

export const getByIdForUser = async (userId, id) => {
  const con = await db.getConnection();
  const [rows] = await con.execute(
    "SELECT id, title, done FROM tasks WHERE id = ? AND user_id = ?",
    [id, userId],
  );
  return rows[0] || null;
};

export const createForUser = async (userId, title) => {
  const con = await db.getConnection();
  const [result] = await con.execute(
    "INSERT INTO tasks (user_id, title, done) VALUES (?, ?, ?)",
    [userId, title, false],
  );
  return { id: result.insertId, title, done: false };
};

export const updateForUser = async (userId, id, { title, done }) => {
  const con = await db.getConnection();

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

export const removeForUser = async (userId, id) => {
  const con = await db.getConnection();
  const [result] = await con.execute(
    "DELETE FROM tasks WHERE id = ? AND user_id = ?",
    [id, userId],
  );

  return result.affectedRows;
};

export const getAll = async () => {
  const con = await db.getConnection();

  const [rows] = await con.execute(
    "SELECT id, title, done FROM tasks ORDER BY id DESC",
  );

  return rows;
};

export const getById = async (id) => {
  const con = await db.getConnection();
  const [rows] = await con.execute(
    "SELECT id, title, done FROM tasks WHERE id = ?",
    [id],
  );
  return rows[0] || null;
};

export const create = async (title) => {
  const con = await db.getConnection();
  const [result] = await con.execute(
    "INSERT INTO tasks (title, done) VALUES (?, ?)",
    [title, false],
  );
  return { id: result.insertId, title, done: false };
};

export const update = async (id, { title, done }) => {
  const con = await db.getConnection();

  const [existing] = await con.execute(
    "SELECT id, title, done FROM tasks WHERE id = ?",
    [id],
  );
  const current = existing[0];
  if (!current) return null;

  const newTitle = title !== undefined ? title : current.title;
  const newDone = done !== undefined ? done : current.done;

  await con.execute("UPDATE tasks SET title = ?, done = ? WHERE id = ?", [
    newTitle,
    newDone,
    id,
  ]);

  return { id, title: newTitle, done: newDone };
};

export const remove = async (id) => {
  const con = await db.getConnection();
  const [result] = await con.execute("DELETE FROM tasks WHERE id = ?", [id]);
  return result.affectedRows;
};
