const db = require("../db");

// GET
const getProductos = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM productos ORDER BY nombre ASC"
    );
    res.json({ ok: true, data: rows });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: "Error al obtener productos" });
  }
};

// POST (crear)
const createProducto = async (req, res) => {
  try {
    const { nombre, precio, litros, categoria, stock, codigo } = req.body;

    if (!nombre || !precio || !litros || !categoria || stock == null || !codigo) {
      return res.status(400).json({
        ok: false,
        mensaje: "Datos incompletos"
      });
    }

    await db.query(
      `INSERT INTO productos 
       (nombre, precio, litros, categoria, stock, codigo)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [nombre, precio, litros, categoria, stock, codigo]
    );

    res.status(201).json({ ok: true, mensaje: "Producto creado" });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: "Error al crear producto" });
  }
};

// PUT (editar)
const updateProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, precio, litros, categoria, stock, codigo } = req.body;

    if (!nombre || !precio || !litros || !categoria || stock == null || !codigo) {
      return res.status(400).json({
        ok: false,
        mensaje: "Datos incompletos"
      });
    }

    const [result] = await db.query(
      `UPDATE productos
       SET nombre = ?, precio = ?, litros = ?, categoria = ?, stock = ?, codigo = ?
       WHERE id = ?`,
      [nombre, precio, litros, categoria, stock, codigo, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, mensaje: "Producto no encontrado" });
    }

    res.json({ ok: true, mensaje: "Producto actualizado" });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: "Error al actualizar producto" });
  }
};

// DELETE
const deleteProducto = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM productos WHERE id = ?", [id]);
    res.json({ ok: true, mensaje: "Producto eliminado" });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: "Error al eliminar producto" });
  }
};

module.exports = {
  getProductos,
  createProducto,
  updateProducto,
  deleteProducto
};