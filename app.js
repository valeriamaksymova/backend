const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// LOG GLOBAL (para depurar)
app.use((req, res, next) => {
  console.log("🔥 PETICIÓN:", req.method, req.url);
  next();
});

// RUTAS
app.use("/api/productos", require("./routes/productos.routes"));

app.listen(3000, () => {
  console.log("API en http://localhost:3000");
});