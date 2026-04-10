const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());

// -------- SERVE FRONTEND --------
app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// -------- DB --------
const db = new sqlite3.Database("./boq.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS boq (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT,
      area INTEGER,
      cement REAL,
      steel REAL,
      bricks REAL,
      cost REAL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

// -------- SIMPLE AI PARSER --------
function parseInput(text) {
  const areaMatch = text.match(/(\d+)/);
  const area = areaMatch ? parseInt(areaMatch[0]) : 1000;

  let type = "residential";
  if (text.toLowerCase().includes("commercial")) {
    type = "commercial";
  }

  return { area, type };
}

// -------- BOQ CALCULATION --------
function calculateBOQ(area) {
  const cement = area * 0.4;
  const steel = area * 3;
  const bricks = area * 8;

  const cost =
    cement * 350 +
    steel * 70 +
    bricks * 8;

  return { cement, steel, bricks, cost };
}

// -------- API --------
app.post("/generate-boq", (req, res) => {
  const { text } = req.body;

  const parsed = parseInput(text);
  const boq = calculateBOQ(parsed.area);

  db.run(
    `INSERT INTO boq (type, area, cement, steel, bricks, cost)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      parsed.type,
      parsed.area,
      boq.cement,
      boq.steel,
      boq.bricks,
      boq.cost
    ],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({
        input: parsed,
        output: boq
      });
    }
  );
});

// -------- GET HISTORY --------
app.get("/boq", (req, res) => {
  db.all("SELECT * FROM boq", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.listen(3000, () => {
  console.log("BOQ Backend running on http://localhost:3000");
});