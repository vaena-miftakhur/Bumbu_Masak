import db from "../config/db.js";

// GET semua order details
export const getOrderDetails = (req, res) => {
  db.query(
    "SELECT * FROM order_details",
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(200).json(results);
    }
  );
};

// GET order detail by ID
export const getOrderDetailById = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM order_details WHERE ORDER_DETAIL_ID = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });

      if (results.length === 0) {
        return res.status(404).json({ message: "Order detail tidak ditemukan" });
      }

      res.status(200).json(results[0]);
    }
  );
};

// INSERT order detail
export const insertOrderDetail = (req, res) => {
  const { ORDER_ID, PRODUCT_ID, QTY, PRICE } = req.body;

  db.query(
    "INSERT INTO order_details (ORDER_ID, PRODUCT_ID, QTY, PRICE) VALUES (?, ?, ?, ?)",
    [ORDER_ID, PRODUCT_ID, QTY, PRICE],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: "Order detail berhasil ditambahkan" });
    }
  );
};

// UPDATE order detail
export const updateOrderDetail = (req, res) => {
  const { id } = req.params;
  const { QTY, PRICE } = req.body;

  db.query(
    "UPDATE order_details SET QTY = ?, PRICE = ? WHERE ORDER_DETAIL_ID = ?",
    [QTY, PRICE, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Order detail tidak ditemukan" });
      }

      res.json({ message: "Order detail berhasil diupdate" });
    }
  );
};

// DELETE order detail
export const deleteOrderDetail = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM order_details WHERE ORDER_DETAIL_ID = ?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Order detail tidak ditemukan" });
      }

      res.json({ message: "Order detail berhasil dihapus" });
    }
  );
};
