const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("✅ Todo App deployed successfully!");
});

app.listen(3000, () => {
  console.log("App running on port 3000");
});
