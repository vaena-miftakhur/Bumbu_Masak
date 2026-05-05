// reportController.js
import db from "../config/db.js"; 

// ================= SOAL 1 =================
// Produk yang paling banyak dibeli tahun sebelumnya
export const getMostBoughtProduct = (req, res) => {
    const query = `
    SELECT 
      p.PRODUCT_NAME,
      SUM(od.QTY) AS total_qty
    FROM orders o
    JOIN order_details od ON od.ORDER_ID = o.ORDER_ID
    JOIN products p ON p.PRODUCT_ID = od.PRODUCT_ID
    WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
    GROUP BY p.PRODUCT_ID, p.PRODUCT_NAME
    HAVING total_qty = (
      SELECT MAX(total_qty)
      FROM (
        SELECT SUM(od2.QTY) AS total_qty
        FROM orders o2
        JOIN order_details od2 ON od2.ORDER_ID = o2.ORDER_ID
        WHERE YEAR(o2.ORDER_DATE) = YEAR(CURDATE()) - 1
        GROUP BY od2.PRODUCT_ID
      ) x
    );
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(results);
    });
};

// ================= SOAL 2 =================
// Customer paling banyak melakukan order tahun sebelumnya
export const getTopCustomersByOrders = (req, res) => {
  const query = `
      SELECT c.cust_name, COUNT(o.order_id) AS total_order
      FROM customers c
      NATURAL JOIN orders o
      WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
      GROUP BY c.cust_id, c.cust_name
      HAVING COUNT(o.order_id) = (
        SELECT MAX(jumlah_order)
        FROM (
          SELECT COUNT(order_id) AS jumlah_order
          FROM orders
          WHERE YEAR(order_date) = YEAR(CURDATE()) - 1
          GROUP BY cust_id
        ) t
      )
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};



// ================= SOAL 3 =================
// Customer dengan total nominal order terbesar tahun sebelumnya
export const getTopCustomersByOrderValue = (req, res) => {
  const query = `
    SELECT c.cust_name, SUM(od.qty * od.price) AS total_nilai_order
      FROM customers c
      NATURAL JOIN orders o
      NATURAL JOIN order_details od
      WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
      GROUP BY c.cust_id, c.cust_name
      HAVING SUM(od.qty * od.price) = (
        SELECT MAX(total_nilai)
        FROM (
          SELECT SUM(od2.qty * od2.price) AS total_nilai
          FROM orders o2
          NATURAL JOIN order_details od2
          WHERE YEAR(o2.order_date) = YEAR(CURDATE()) - 1
          GROUP BY o2.cust_id
        ) t
      )
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};



// ================= SOAL 4 =================
// Siapa saja customers dengan item terbanyak tahun sebelumnya
export const getTopCustomersByItemCount = (req, res) => {
  const query = `
    SELECT 
      c.CUST_NAME,
      SUM(od.QTY) AS total_items
    FROM orders o
    JOIN order_details od ON od.ORDER_ID = o.ORDER_ID
    JOIN customers c ON c.CUST_ID = o.CUST_ID
    WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
    GROUP BY c.CUST_ID, c.CUST_NAME
    HAVING total_items = (
      SELECT MAX(total_items)
      FROM (
        SELECT SUM(od2.QTY) AS total_items
        FROM orders o2
        JOIN order_details od2 ON od2.ORDER_ID = o2.ORDER_ID
        WHERE YEAR(o2.ORDER_DATE) = YEAR(CURDATE()) - 1
        GROUP BY o2.CUST_ID
      ) x
    );

  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

// ================= SOAL 5 =================
// 10 produk terlaris tahun sebelumnya
export const getTop10Products = (req, res) => {
    const query = `
    SELECT 
        p.PRODUCT_NAME,
        SUM(od.QTY) AS total_qty
    FROM order_details od
    JOIN products p ON p.PRODUCT_ID = od.PRODUCT_ID
    JOIN orders o ON o.ORDER_ID = od.ORDER_ID
    WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
    GROUP BY p.PRODUCT_ID
    ORDER BY total_qty DESC
    LIMIT 10
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(results);
    });
};

// ================= SOAL 6 =================
// Profit (Total Penjualan) Bulanan per Customer Tahun Sebelumnya
export const getMonthlyProfitByCustomer = (req, res) => {
  const query = `
    SELECT
      c.CUST_NAME,
      MONTH(o.ORDER_DATE) AS bulan,
      SUM(od.QTY * od.PRICE) AS profit
    FROM orders o
    JOIN customers c ON c.CUST_ID = o.CUST_ID
    JOIN order_details od ON od.ORDER_ID = o.ORDER_ID
    WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
    GROUP BY c.CUST_ID, bulan
    ORDER BY c.CUST_NAME, bulan;
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

// ================= SOAL 7 =================
// Jumlah penjualan bulanan per produk tahun sebelumnya
export const getMonthlySalesByProduct = (req, res) => {
  const query = `
    SELECT
      p.PRODUCT_NAME,
      MONTH(o.ORDER_DATE) AS bulan,
      SUM(od.QTY) AS total_qty
    FROM orders o
    JOIN order_details od ON od.ORDER_ID = o.ORDER_ID
    JOIN products p ON p.PRODUCT_ID = od.PRODUCT_ID
    WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
    GROUP BY p.PRODUCT_ID, bulan
    ORDER BY p.PRODUCT_NAME, bulan;
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};


// ================= SOAL 8 =================
// Jumlah order bulanan per customer
export const getMonthlyOrdersByCustomer = (req, res) => {
    const query = `
    SELECT 
        c.CUST_NAME,
        MONTH(o.ORDER_DATE) AS bulan,
        COUNT(o.ORDER_ID) AS total_order
    FROM orders o
    JOIN customers c ON c.CUST_ID = o.CUST_ID
    WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
    GROUP BY c.CUST_ID, bulan
    ORDER BY c.CUST_NAME, bulan
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(results);
    });
};

// ================= SOAL 9 =================
// Total nominal order bulanan per customer
export const getMonthlyOrderValueByCustomer = (req, res) => {
    const query = `
    SELECT 
        c.CUST_NAME,
        MONTH(o.ORDER_DATE) AS bulan,
        SUM(od.QTY * od.PRICE) AS total_nominal
    FROM orders o
    JOIN customers c ON c.CUST_ID = o.CUST_ID
    JOIN order_details od ON od.ORDER_ID = o.ORDER_ID
    WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
    GROUP BY c.CUST_ID, bulan
    ORDER BY c.CUST_NAME, bulan
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(results);
    });
};

// ================= SOAL 10 =================
// Jumlah layanan bulanan per kasir
export const getMonthlyServicesByCashier = (req, res) => {
    const query = `
    SELECT 
        c.USERNAME AS kasir,
        MONTH(o.ORDER_DATE) AS bulan,
        COUNT(o.ORDER_ID) AS total_layanan
    FROM orders o
    JOIN cashiers c ON c.USER_ID = o.USER_ID
    WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
    GROUP BY c.USERNAME, bulan
    ORDER BY c.USERNAME, bulan
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(results);
    });
};
