const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

const tohirgoo = {
  host: "127.0.0.1",
  user: "root",
  password: process.env.DB_PASSWORD || ""
};

async function ehluuleh() {
  // Өгөгдлийн сан, хүснэгт байхгүй бол үүсгэнэ
  const c = await mysql.createConnection(tohirgoo);
  await c.query("CREATE DATABASE IF NOT EXISTS shinejil CHARACTER SET utf8mb4");
  await c.query(`CREATE TABLE IF NOT EXISTS shinejil.onoo (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ner VARCHAR(30) NOT NULL,
    too INT NOT NULL,
    ognoo TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`);
  await c.end();

  const db = mysql.createPool({ ...tohirgoo, database: "shinejil" });
  const app = express();
  app.use(express.json());
  app.use(express.static(path.join(__dirname, "public")));

  app.post("/onoo", async (req, res) => {
    const { ner, too } = req.body || {};
    if (typeof ner !== "string" || !ner.trim() || !Number.isInteger(too) || too < 0 || too > 1000) {
      return res.status(400).json({ aldaa: "Буруу өгөгдөл" });
    }
    await db.execute("INSERT INTO onoo (ner, too) VALUES (?, ?)", [ner.trim().slice(0, 30), too]);
    res.json({ ok: true });
  });

  app.get("/onoo", async (req, res) => {
    const [rows] = await db.query("SELECT ner, too FROM onoo ORDER BY too DESC, id LIMIT 5");
    res.json(rows);
  });

  app.listen(3000, "127.0.0.1", () => console.log("Ажиллаж байна: http://localhost:3000"));
}

ehluuleh().catch(aldaa => {
  console.error("MySQL-тэй холбогдож чадсангүй:", aldaa.message);
  process.exit(1);
});
