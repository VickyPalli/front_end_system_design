const express = require("express");

const app = express();

let data = "Intial Data";
let clientsList = [];
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.get("/getData", (req, res) => {
  if (data !== req.query.lastData) {
    res.send({ data });
  } else {
    res.setTimeout(50000);
    clientsList.push(res);

    res.on("close", () => {
      clientsList = clientsList.filter((c) => c !== res);
      console.log("Client disconnected");
    });
  }
});

app.get("/updateData", (req, res) => {
  data = req.query.data;
  while (clientsList.length > 0) {
    const client = clientsList.pop();
    client.send({ data });
  }
  res.send({ message: "data is updated" });
});

const Port = 5001;
app.listen(Port, (err) => {
  if (!err) console.log(`Server running on Port : ${Port}`);
});
