const express = require("express");
const router = express.Router();

router.post("/api/contacto", async (req, res) => {
  const { nombre, email, mensaje } = req.body;

  console.log(nombre, email, mensaje);

  res.json({ ok: true });
});

module.exports = router;