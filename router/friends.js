const express = require('express');
const router = express.Router();

// In-memory friends
let friends = {
  "johnsmith@gmail.com": {
    firstName: "John",
    lastName: "Doe",
    DOB: "22-12-1990"
  },
  "annasmith@gmail.com": {
    firstName: "Anna",
    lastName: "Smith",
    DOB: "02-07-1983"
  }
};

// 📌 GET ALL FRIENDS
router.get("/", (req, res) => {
  res.json(friends);
});

// 📌 GET FRIEND BY EMAIL
router.get("/:email", (req, res) => {
  const email = req.params.email;

  if (!friends[email]) {
    return res.status(404).json({ message: "Friend not found" });
  }

  res.json(friends[email]);
});

// 📌 ADD FRIEND
router.post("/", (req, res) => {
  const { email, firstName, lastName, DOB } = req.body;

  if (!email || !firstName || !lastName || !DOB) {
    return res.status(400).json({ message: "All fields required" });
  }

  friends[email] = { firstName, lastName, DOB };

  res.json({ message: `Friend ${firstName} added successfully` });
});

// 📌 UPDATE FRIEND
router.put("/:email", (req, res) => {
  const email = req.params.email;

  if (!friends[email]) {
    return res.status(404).json({ message: "Friend not found" });
  }

  const { firstName, lastName, DOB } = req.body;

  if (firstName) friends[email].firstName = firstName;
  if (lastName) friends[email].lastName = lastName;
  if (DOB) friends[email].DOB = DOB;

  res.json({ message: "Friend updated successfully" });
});

// 📌 DELETE FRIEND
router.delete("/:email", (req, res) => {
  const email = req.params.email;

  if (!friends[email]) {
    return res.status(404).json({ message: "Friend not found" });
  }

  delete friends[email];

  res.json({ message: "Friend deleted successfully" });
});

module.exports = router;