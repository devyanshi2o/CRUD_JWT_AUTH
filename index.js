const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session');
const routes = require('./router/friends.js');

const app = express();

// In-memory users
let users = [];

// ✅ Middleware
app.use(express.json());

// ✅ Handle invalid JSON (prevents "Unexpected end of JSON input")
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400) {
    return res.status(400).json({ message: "Invalid JSON format" });
  }
  next();
});

// ✅ Session setup (FIXED)
app.use(session({
  secret: "fingerprint",
  resave: true,
  saveUninitialized: true
}));

// 🔍 Check if user exists
const doesExist = (username) => {
  return users.some(user => user.username === username);
};

// 🔍 Authenticate user
const authenticatedUser = (username, password) => {
  return users.some(user => user.username === username && user.password === password);
};

// 🔐 AUTH MIDDLEWARE
const auth = (req, res, next) => {
  if (!req.session.authorization) {
    return res.status(403).json({ message: "User not logged in" });
  }

  const token = req.session.authorization.accessToken;

  jwt.verify(token, "access", (err, user) => {
    if (err) {
      return res.status(403).json({ message: "User not authenticated" });
    }
    req.user = user;
    next();
  });
};

// 📝 REGISTER
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username & password required" });
  }

  if (doesExist(username)) {
    return res.status(409).json({ message: "User already exists" });
  }

  users.push({ username, password });

  return res.json({ message: "User registered successfully" });
});

// 🔑 LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username & password required" });
  }

  if (authenticatedUser(username, password)) {
    const accessToken = jwt.sign(
      { username },
      "access",
      { expiresIn: "1h" }
    );

    req.session.authorization = { accessToken, username };

    return res.json({ message: "Login successful", accessToken });
  }

  return res.status(401).json({ message: "Invalid credentials" });
});

// 🔒 Protected route
app.use("/friends", auth, routes);

// 🚀 Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});