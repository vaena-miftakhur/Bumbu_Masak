import db from "../config/db.js";

// GET semua category
export const getProductCategories = (req, res) => {
  db.query("SELECT * FROM product_categories", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

// GET category by ID (CHAR, bukan angka)
export const getProductCategoryById = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM product_categories WHERE CATEGORY_ID = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });

      if (results.length === 0) {
        return res.status(404).json({ message: "Kategori tidak ditemukan" });
      }

      res.status(200).json(results[0]);
    }
  );
};

// INSERT category
export const insertProductCategory = (req, res) => {
  const { CATEGORY_ID, CATEGORY } = req.body;

  db.query(
    "INSERT INTO product_categories (CATEGORY_ID, CATEGORY) VALUES (?, ?)",
    [CATEGORY_ID, CATEGORY],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: "Kategori berhasil ditambahkan" });
    }
  );
};

// UPDATE category
export const updateProductCategory = (req, res) => {
  const { id } = req.params;
  const { CATEGORY } = req.body;

  db.query(
    "UPDATE product_categories SET CATEGORY = ? WHERE CATEGORY_ID = ?",
    [CATEGORY, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Kategori tidak ditemukan" });
      }

      res.json({ message: "Kategori berhasil diupdate" });
    }
  );
};

// DELETE category
export const deleteProductCategory = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM product_categories WHERE CATEGORY_ID = ?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Kategori tidak ditemukan" });
      }

      res.json({ message: "Kategori berhasil dihapus" });
    }
  );
};
