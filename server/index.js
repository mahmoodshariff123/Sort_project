const express = require("express");
const path = require("path");
const app = express();
const server = require("http").createServer(app);

server.listen(3000);

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(express.static(__dirname + "/../client"));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../index.html"));
});
