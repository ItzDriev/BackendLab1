//Making in memory storage (Just temporary will be replaced with a real database once I've set it up lul)
let tasks = [];
let nextId = 1;

//Get the /api/tasks
exports.getAllTasks = (req, res) => {
  res.json(tasks);
};

//Get the /api/tasks/:id
exports.getTaskById = (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ wrror: "Task not found" });
  }
  res.json(task);
};

//POST /api/tasks
exports.createTask = (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string") {
    return res
      .status(400)
      .json({ error: "A title is required and it msut be a string" });
  }
  const newTask = {
    id: nextId++,
    title: title.trim(),
    done: false,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
};

//PUT /api/tasks/:id
exports.updateTask = (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  const { title, done } = req.body;

  if (title !== undefined) {
    if (typeof title !== "string") {
      return res.status(400).json({ error: "title must be a string" });
    }
    task.title = title.trim();
  }

  if (done !== undefined) {
    if (typeof done !== "boolean") {
      return res.status(400).json({ error: "done must be a boolean" });
    }
    task.done = done;
  }

  res.json(task);
};

//DELETE /api/tasks/:id
exports.deleteTask = (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks.splice(index, 1);
  res.status(204).send();
};
