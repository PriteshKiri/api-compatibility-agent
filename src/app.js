const express = require("express");

const app = express();

app.get("/api/users/:id", (req, res) => {
    res.json({
      id: Number(req.params.id),
      fullName: "Pritesh"
    });
  });
  
//testt3
module.exports = app;
