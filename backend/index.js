const express = require("express");
const cors = require("cors");


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/productos", require("./routes/productos"));
app.use("/api", require("./routes/contacto"));

app.listen(3001, () => {
  console.log("Servidor corriendo en puerto 3001");
});