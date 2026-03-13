import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import session from "express-session";

import taskPagesRoutes from "./routes/taskPages.routes.js";
import tasksRoutes from "./routes/tasks.routes.js";
import authRoutes from "./routes/auth.routes.js";

//Test EJs: http://localhost:3000/

const app = express();

app.set("view engine", "ejs");
app.set("views", "./src/views");

app.disable("x-powered-by");
app.use(helmet());

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET || "supersecret",
    resave: false,
    saveUninitialized: false,
  }),
);

app.use((req, res, next) => {
  res.locals.flash = req.session.flash;
  delete req.session.flash;
  next();
});

app.get("/", (req, res) => {
  res.render("index", { title: "Home" });
});

app.get("/friday", (req, res) => {
  const inputDate = req.query.date;
  const date = inputDate ? new Date(inputDate) : new Date();

  const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
  const formattedDate = date.toLocaleDateString("sv-SE");
  const isFriday = weekday === "Friday";

  res.render("friday", {
    title: "Friday",
    formattedDate,
    weekday,
    isFriday,
    inputDate,
  });
});

app.use("/tasks", taskPagesRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/tasks", tasksRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
