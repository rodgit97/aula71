const express = require("express");
const mysql = require("mysql2");
const app = express();
const port = 3000;

let pool = mysql.createPool({
  connectionLimit: 10,
  host: "localhost",
  user: "root",
  password: "",
  database: "aula7-1",
});

app.get("/users", (req, res) => {
  pool.query("SELECT * FROM users", (err, results) => {
    if (err) {
      return res.status(500).end(error);
    }
    res.json(results);
  });
});

app.listen(port, () => {
  console.log(`Servidor rodando`);
});
