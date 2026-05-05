import db from "../config/db.js";

/* ================= GET ALL PRODUCTS ================= */
export const getProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

/* ================= GET PRODUCT BY ID ================= */
export const getProductById = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM products WHERE PRODUCT_ID = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.length === 0) {
        return res.status(404).json({ message: "Produk tidak ditemukan" });
      }
      res.status(200).json(results[0]);
    }
  );
};

/* ================= CREATE PRODUCT ================= */
export const createProduct = (req, res) => {
  const {
    PRODUCT_NAME,
    CATEGORY_ID,
    PRICE,
    STOCK
  } = req.body;

  if (!PRODUCT_NAME || !CATEGORY_ID || !PRICE) {
    return res.status(400).json({ message: "Field wajib belum diisi" });
  }

  const query = `
    INSERT INTO products (
      PRODUCT_NAME,
      CATEGORY_ID,
      PRICE,
      STOCK,
      CREATED_AT,
      CREATED_BY,
      UPDATED_AT,
      UPDATED_BY
    ) VALUES (?, ?, ?, ?, CURDATE(), ?, CURDATE(), ?)
  `;

  db.query(
    query,
    [
      PRODUCT_NAME,
      CATEGORY_ID,
      PRICE,
      STOCK ?? null,
      "admin", // CREATED_BY
      "admin"  // UPDATED_BY
    ],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json({
        message: "Produk berhasil ditambahkan",
        PRODUCT_ID: result.insertId
      });
    }
  );
};

/* ================= UPDATE PRODUCT ================= */
export const updateProduct = (req, res) => {
  const {
    PRODUCT_NAME,
    CATEGORY_ID,
    PRICE,
    STOCK
  } = req.body;

  const { id } = req.params;

  const query = `
    UPDATE products
    SET
      PRODUCT_NAME = ?,
      CATEGORY_ID = ?,
      PRICE = ?,
      STOCK = ?,
      UPDATED_AT = CURDATE(),
      UPDATED_BY = ?
    WHERE PRODUCT_ID = ?
  `;

  db.query(
    query,
    [
      PRODUCT_NAME,
      CATEGORY_ID,
      PRICE,
      STOCK ?? null,
      "admin",
      id
    ],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Produk tidak ditemukan" });
      }

      res.json({ message: "Produk berhasil diupdate" });
    }
  );
};

/* ================= DELETE PRODUCT ================= */
export const deleteProduct = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM products WHERE PRODUCT_ID = ?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Produk tidak ditemukan" });
      }

      res.json({ message: "Produk berhasil dihapus" });
    }
  );
};
