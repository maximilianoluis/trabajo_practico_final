const express = require("express");
const router = express.Router();
const db = require("../database");

// GET productos
router.get("/", (req, res) => {
  db.query("SELECT * FROM productos", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// POST producto
router.post("/", (req, res) => {
  const { nombre, descripcion, precio } = req.body;

  db.query(
    "INSERT INTO productos (nombre, descripcion, precio) VALUES (?, ?, ?)",
    [nombre, descripcion, precio],
    (err) => {
      if (err) throw err;
      res.json({ mensaje: "Producto agregado" });
    }
  );
});

// DELETE producto
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM productos WHERE id = ?", [req.params.id], (err) => {
    if (err) throw err;
    res.json({ mensaje: "Producto eliminado" });
  });
});

module.exports = router;
router.get("/api/productos", async (req, res) => {
  try {
    const productos = await db.query("SELECT * FROM productos");
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener productos" });
  }
});