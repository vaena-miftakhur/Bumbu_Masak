import db from "../config/db.js";

/**
 * 1. GET semua order (JOIN customers, cashiers, payment_methods)
 */
export const getOrders = (req, res) => {
  const sql = `
    SELECT 
      o.ORDER_ID,
      o.ORDER_DATE,
      o.CUST_ID,
      c.CUST_NAME AS CUSTOMER_NAME,
      o.USER_ID,
      ca.USERNAME AS CASHIER_NAME,
      o.TOTAL,
      o.METHOD_ID,
      pm.METHOD AS METHOD_NAME,
      o.BANK_TRANS,
      o.RECEIPT_NUMBER
    FROM orders o
    LEFT JOIN customers c ON o.CUST_ID = c.CUST_ID
    LEFT JOIN cashiers ca ON o.USER_ID = ca.USER_ID
    LEFT JOIN payment_methods pm ON o.METHOD_ID = pm.METHOD_ID
    ORDER BY o.ORDER_DATE DESC
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

/**
 * 2. GET order by ID
 */
export const getOrderById = (req, res) => {
  const { id } = req.params;

  const sql = `
    SELECT 
      o.ORDER_ID,
      o.ORDER_DATE,
      o.CUST_ID,
      c.CUST_NAME AS CUSTOMER_NAME,
      o.USER_ID,
      ca.USERNAME AS CASHIER_NAME,
      o.TOTAL,
      o.METHOD_ID,
      pm.METHOD AS METHOD_NAME,
      o.BANK_TRANS,
      o.RECEIPT_NUMBER
    FROM orders o
    LEFT JOIN customers c ON o.CUST_ID = c.CUST_ID
    LEFT JOIN cashiers ca ON o.USER_ID = ca.USER_ID
    LEFT JOIN payment_methods pm ON o.METHOD_ID = pm.METHOD_ID
    WHERE o.ORDER_ID = ?
  `;

  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) {
      return res.status(404).json({ message: "Order tidak ditemukan" });
    }
    res.json(results[0]);
  });
};

/**
 * 3. INSERT order
 */
export const insertOrder = (req, res) => {
  const {
    order_date,
    cust_id,
    user_id,
    total,
    method_id,
    bank_trans,
    receipt_number
  } = req.body;

  const sql = `
    INSERT INTO orders
      (ORDER_DATE, CUST_ID, USER_ID, TOTAL, METHOD_ID, BANK_TRANS, RECEIPT_NUMBER)
    VALUES (?,?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      order_date,
      cust_id,
      user_id,
      total,
      method_id,
      bank_trans,
      receipt_number
    ],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: "Order berhasil ditambahkan" });
    }
  );
};

/**
 * 4. UPDATE order
 */
export const updateOrder = (req, res) => {
  const { id } = req.params;
  const {
    order_date,
    cust_id,
    user_id,
    total,
    method_id,
    bank_trans,
    receipt_number
  } = req.body;

  const sql = `
    UPDATE orders SET
      ORDER_DATE = ?,
      CUST_ID = ?,
      USER_ID = ?,
      TOTAL = ?,
      METHOD_ID = ?,
      BANK_TRANS = ?,
      RECEIPT_NUMBER = ?
    WHERE ORDER_ID = ?
  `;

  db.query(
    sql,
    [
      order_date,
      cust_id,
      user_id,
      total,
      method_id,
      bank_trans,
      receipt_number,
      id
    ],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Order tidak ditemukan" });
      }
      res.json({ message: "Order berhasil diupdate" });
    }
  );
};

/**
 * 5. DELETE order
 */
export const deleteOrder = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM orders WHERE ORDER_ID = ?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Order tidak ditemukan" });
      }
      res.json({ message: "Order berhasil dihapus" });
    }
  );
};
