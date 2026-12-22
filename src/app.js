const express = require("express");

const app = express();

app.get("/api/users/:id", (req, res) => {
  res.json({
    id: Number(req.params.id),
    name: "Pritesh",
    fullName: "Pritesh",
    email: "user@example.com"
  });
});

  
//testt3
module.exports = app;
