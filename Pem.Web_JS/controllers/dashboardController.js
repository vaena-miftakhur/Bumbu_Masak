import db from "../config/db.js";

export const getDashboardStats = (req, res) => {
  const sql = `
    SELECT
      (SELECT IFNULL(SUM(TOTAL), 0) FROM orders) AS totalSales,
      (SELECT COUNT(*) FROM products) AS totalProducts,
      (SELECT COUNT(*) FROM customers) AS totalCustomers
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results[0]);
  });
};
