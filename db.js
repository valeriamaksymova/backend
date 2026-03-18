const mysql = require("mysql2/promise");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "productos_aster",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// 🔹 Comprobación de conexión con mensajes claros
(async () => {
  try {
    const connection = await db.getConnection();
    console.log("✅ Conectado a MySQL → BD:", connection.config.database);
    connection.release();
  } catch (error) {
    console.error("❌ Error al conectar con MySQL:");
    console.error(error.message);
  }
})();

module.exports = db;