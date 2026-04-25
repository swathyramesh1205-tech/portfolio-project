const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/projects", (req, res) => {
  res.json([
    {
      title: "To-Do App",
      description: "A responsive web application to manage daily tasks.",
      demo: "https://example.com",
      source: "https://github.com/example"
    },
    {
      title: "E-Commerce Website",
      description: "A robust platform for online shopping.",
      demo: "https://example.com",
      source: "https://github.com/example"
    }
  ]);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});