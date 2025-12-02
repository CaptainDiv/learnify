const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(express.json()); // allows JSON body

// create database file
const db = new sqlite3.Database('./mydb.sqlite');

// create table if not exists
db.run("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT)");


// GET endpoint (read data)
app.get('/users', (req, res) => {
  db.all("SELECT * FROM users", [], (err, rows) => {
    res.json(rows);
  });
});


// POST endpoint (create data)
app.post('/users', (req, res) => {
  const name = req.body.name;
  db.run("INSERT INTO users (name) VALUES (?)", [name], function(err) {
    res.json({ id: this.lastID, name });
  });
});


app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
