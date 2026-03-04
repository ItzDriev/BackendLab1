//This is responsible for mapping HTTP methods + URLs to the functions in the controller
const express = require("express");
const router = express.Router();

const tasksController = require("../controllers/tasks.controller");

//the CRUD (Create, Remove, Update, DELETE) routes
// :id tells express that its a variabel so tasks/api/5 can be accessed through req.params.id
router.get("/", tasksController.getAllTasks);
router.get("/:id", tasksController.getTaskById);
router.post("/", tasksController.createTask);
router.put("/:id", tasksController.updateTask);
router.delete("/:id", tasksController.deleteTask);

module.exports = router;
