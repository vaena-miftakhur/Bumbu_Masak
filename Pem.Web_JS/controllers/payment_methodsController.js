import db from "../config/db.js";

// 1. GET semua payment method
export const getPaymentMethods = (req, res) => {
  db.query("SELECT * FROM payment_methods", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

// 2. INSERT payment method
export const insertPaymentMethod = (req, res) => {
  const { METHOD } = req.body;

  db.query(
    "INSERT INTO payment_methods (METHOD) VALUES (?)",
    [METHOD],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Payment method berhasil ditambahkan" });
    }
  );
};

// 3. GET payment method by id
export const getPaymentMethodById = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM payment_methods WHERE METHOD_ID = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });

      if (results.length === 0) {
        return res.status(404).json({ message: "Data tidak ditemukan" });
      }

      res.json(results[0]);
    }
  );
};

// 4. UPDATE payment method
export const updatePaymentMethod = (req, res) => {
  const { id } = req.params;
  const { METHOD } = req.body;

  db.query(
    "UPDATE payment_methods SET METHOD=? WHERE METHOD_ID=?",
    [METHOD, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Data tidak ditemukan" });
      }

      res.json({ message: "Payment method berhasil diupdate" });
    }
  );
};

// 5. DELETE payment method
export const deletePaymentMethod = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM payment_methods WHERE METHOD_ID=?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Data tidak ditemukan" });
      }

      res.json({ message: "Payment method berhasil dihapus" });
    }
  );
};