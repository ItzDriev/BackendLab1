const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || typeof username !== "string") {
      return res.status(400).json({ error: "Username is required" });
    }
    if (!password || typeof password !== "string") {
      return res.status(400).json({ error: "Password is required" });
    }

    const exists = await User.findByUsername(username.trim().toLowerCase());
    if (exists)
      return res.status(409).json({ error: "Username already exists" });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create(username.trim().toLocaleLowerCase(), hash);

    res.status(201).json({ id: user.id, username: user.username });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Databse ERROR" });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: "email and password required" });
    }

    const user = await User.findByUsername(username.trim().toLowerCase());
    if (!user) return res.status(401).json({ error: "Invalid creds" });

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "2h" },
    );

    res.json({ token });
  } catch (e) {
    console.error("LOGIN DB ERROR:", e.code, e.message);
    res.status(500).json({ error: "Database error", code: e.code });
  }
};
