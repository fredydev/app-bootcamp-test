const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Bootcamp Platform OK" });
});

app.get("/health", (req, res) => {
  res.status(200).send("healthy");
});

module.exports = app;
