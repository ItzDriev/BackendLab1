import express from "express";
import * as Task from "../models/task.model.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const tasks = await Task.getAll();
  res.render("tasks/index", { title: "Tasks", tasks });
});

router.get("/new", (req, res) => {
  res.render("tasks/new", { title: "New Task" });
});

router.post("/", async (req, res) => {
  const { title } = req.body;
  await Task.create(title);
  req.session.flash = { type: "success", message: "Task created!" };
  res.redirect("/tasks");
});

router.get("/:id", async (req, res) => {
  const task = await Task.getById(Number(req.params.id));
  if (!task) return res.status(404).send("Task not found");
  res.render("tasks/show", { title: "View Task", task });
});

router.get("/:id/edit", async (req, res) => {
  const task = await Task.getById(Number(req.params.id));
  if (!task) return res.status(404).send("Task not found");
  res.render("tasks/edit", { title: "Edit Task", task });
});

router.post("/:id/edit", async (req, res) => {
  const id = Number(req.params.id);
  const { title, done } = req.body;

  await Task.update(id, {
    title,
    done: done === "on",
  });

  req.session.flash = { type: "success", message: "Task updated!" };
  res.redirect("/tasks");
});

router.post("/:id/delete", async (req, res) => {
  const id = Number(req.params.id);
  await Task.remove(id);
  req.session.flash = { type: "success", message: "Task deleted!" };
  res.redirect("/tasks");
});

export default router;
