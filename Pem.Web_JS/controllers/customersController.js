import db from "../config/db.js";

/* ===============================
   GET ALL CUSTOMERS
================================ */
export const getCustomers = (req, res) => {
  db.query("SELECT * FROM customers", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

/* ===============================
   GET CUSTOMER BY ID
================================ */
export const getCustomerById = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM customers WHERE CUST_ID = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });

      if (results.length === 0) {
        return res.status(404).json({ message: "Customer tidak ditemukan" });
      }

      res.status(200).json(results[0]);
    }
  );
};

/* ===============================
   CREATE CUSTOMER
================================ */
export const createCustomer = (req, res) => {
  const {
    CUST_ID,
    CUST_NAME,
    ADDRESS,
    PLACE_OF_BIRTH,
    DATE_OF_BIRTH,
    CONTACT_NUMBER,
    EMAIL,
    GENDER_ID,
  } = req.body;

  db.query(
    `
    INSERT INTO customers
    (CUST_ID, CUST_NAME, ADDRESS, PLACE_OF_BIRTH, DATE_OF_BIRTH, CONTACT_NUMBER, EMAIL, GENDER_ID)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      CUST_ID,
      CUST_NAME,
      ADDRESS,
      PLACE_OF_BIRTH,
      DATE_OF_BIRTH,
      CONTACT_NUMBER,
      EMAIL,
      GENDER_ID,
    ],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });

      res.status(201).json({
        message: "Customer berhasil ditambahkan",
      });
    }
  );
};

/* ===============================
   UPDATE CUSTOMER
   (CUST_ID TIDAK DIUBAH)
================================ */
export const updateCustomer = (req, res) => {
  const { id } = req.params;
  const {
    CUST_NAME,
    ADDRESS,
    PLACE_OF_BIRTH,
    DATE_OF_BIRTH,
    CONTACT_NUMBER,
    EMAIL,
    GENDER_ID,
  } = req.body;

  db.query(
    `
    UPDATE customers SET
      CUST_NAME = ?,
      ADDRESS = ?,
      PLACE_OF_BIRTH = ?,
      DATE_OF_BIRTH = ?,
      CONTACT_NUMBER = ?,
      EMAIL = ?,
      GENDER_ID = ?
    WHERE CUST_ID = ?
    `,
    [
      CUST_NAME,
      ADDRESS,
      PLACE_OF_BIRTH,
      DATE_OF_BIRTH,
      CONTACT_NUMBER,
      EMAIL,
      GENDER_ID,
      id,
    ],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Customer tidak ditemukan" });
      }

      res.json({ message: "Customer berhasil diupdate" });
    }
  );
};

/* ===============================
   DELETE CUSTOMER
================================ */
export const deleteCustomer = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM customers WHERE CUST_ID = ?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Customer tidak ditemukan" });
      }

      res.json({ message: "Customer berhasil dihapus" });
    }
  );
};
