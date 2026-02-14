const db = require('../database/db');

const obtenerProductos = (callback) => {
  db.query('SELECT * FROM productos', callback);
};

module.exports = {
  obtenerProductos
};