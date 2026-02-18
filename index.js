const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// callback từ gachthe123 gửi về
app.all("/callback.php", (req, res) => {
  console.log("Callback nhận được:", req.method === "POST" ? req.body : req.query);

  // lưu log (để test)
  fs.appendFileSync("log.txt", JSON.stringify(req.body || req.query) + "\n");

  res.send("callback ok");
});

app.listen(10000, () => console.log("Server running"));
