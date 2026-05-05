import db from "../config/db.js";

// 1. GET semua cashier
export const getCashiers = (req, res) => {
  const sql = `
    SELECT 
      c.USER_ID,
      c.USERNAME,
      c.ADDRESS,
      c.PLACE_OF_BIRTH,
      c.DATE_OF_BIRTH,
      c.CONTACT_NUMBER,
      c.EMAIL,
      c.GENDER_ID,
      g.GENDER,
      c.CREATED_AT,
      c.UPDATED_AT
    FROM cashiers c
    LEFT JOIN genders g ON c.GENDER_ID = g.GENDER_ID
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

// 2. GET cashier by ID
export const getCashierById = (req, res) => {
  const { id } = req.params;

  const sql = `
    SELECT 
      c.*,
      g.GENDER
    FROM cashiers c
    LEFT JOIN genders g ON c.GENDER_ID = g.GENDER_ID
    WHERE c.USER_ID = ?
  `;

  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.length === 0) {
      return res.status(404).json({ message: "Data cashier tidak ditemukan" });
    }

    res.status(200).json(results[0]);
  });
};

// 3. INSERT cashier
export const insertCashier = (req, res) => {
  const {
    user_id,
    username,
    address,
    place_of_birth,
    date_of_birth,
    contact_number,
    email,
    gender_id
  } = req.body;

  const sql = `
    INSERT INTO cashiers
    (USER_ID, USERNAME, ADDRESS, PLACE_OF_BIRTH, DATE_OF_BIRTH, CONTACT_NUMBER, EMAIL, GENDER_ID)
    VALUES (?,?,?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      user_id,
      username,
      address,
      place_of_birth,
      date_of_birth,
      contact_number,
      email,
      gender_id
    ],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: "Data cashier berhasil ditambahkan" });
    }
  );
};

// 4. UPDATE cashier
export const updateCashier = (req, res) => {
  const { id } = req.params;
  const {
    username,
    address,
    place_of_birth,
    date_of_birth,
    contact_number,
    email,
    gender_id
  } = req.body;

  const sql = `
    UPDATE cashiers SET
      USERNAME = ?,
      ADDRESS = ?,
      PLACE_OF_BIRTH = ?,
      DATE_OF_BIRTH = ?,
      CONTACT_NUMBER = ?,
      EMAIL = ?,
      GENDER_ID = ?,
      UPDATED_AT = CURRENT_TIMESTAMP
    WHERE USER_ID = ?
  `;

  db.query(
    sql,
    [
      username,
      address,
      place_of_birth,
      date_of_birth,
      contact_number,
      email,
      gender_id,
      id
    ],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Data cashier tidak ditemukan" });
      }

      res.json({ message: "Data cashier berhasil diupdate" });
    }
  );
};

// 5. DELETE cashier
export const deleteCashier = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM cashiers WHERE USER_ID = ?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Data cashier tidak ditemukan" });
      }

      res.json({ message: "Data cashier berhasil dihapus" });
    }
  );
};
