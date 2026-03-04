//Reads .env and puts the values into process.env which allows me to access process.env.PORT
require("dotenv").config();

//Imports express and cors
const express = require("express");
const cors = require("cors");
const tasksRoutes = require("./routes/tasks.routes");

//Creates the server instances
const app = express();

//Enables CORS so that it can be accessed from a browser frontend
app.use(cors());

//Makes it so that express can read JSON requests
//Essentially checks if the incoming data is of JSON and
//parses it to a JS Object that Node.js can read
app.use(express.json());

//Test route to ensure the server works
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.use("/api/tasks", tasksRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
