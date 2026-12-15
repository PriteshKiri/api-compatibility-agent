const express = require("express");

const app = express();

app.get("/api/users/:id", (req, res) => {
  res.json({
    id: Number(req.params.id),
    name: "Pritesh",
    email: "user@example.com"
  });
});

module.exports = app;
