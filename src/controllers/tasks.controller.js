import * as Task from "../models/task.model.js";

export const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.getAllForUser(req.user.id);
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};

export const getTaskById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const task = await Task.getByIdForUser(req.user.id, id);

    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || typeof title !== "string") {
      return res.status(400).json({ error: "title is required (string)" });
    }

    const newTask = await Task.createForUser(req.user.id, title.trim());
    res.status(201).json(newTask);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};

export const updateTask = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { title, done } = req.body;

    if (title !== undefined && typeof title !== "string") {
      return res.status(400).json({ error: "title must be a string" });
    }
    if (done !== undefined && typeof done !== "boolean") {
      return res.status(400).json({ error: "done must be a boolean" });
    }

    const updated = await Task.updateForUser(req.user.id, id, {
      title: title?.trim(),
      done,
    });

    if (!updated) return res.status(404).json({ error: "Task not found" });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const affected = await Task.removeForUser(req.user.id, id);

    if (affected === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
};
