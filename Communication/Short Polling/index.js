const express = require("express");

const app = express();

let data = "Intial Data";

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.get("/getData", (req, res) => {
  res.send({ data });
});

app.get("/updateData", (req, res) => {
  data = "Updated Data";
  res.send({ data });
});

const Port = 5001;
app.listen(Port, (err) => {
  if (!err) console.log(`Server running on Port : ${Port}`);
});
