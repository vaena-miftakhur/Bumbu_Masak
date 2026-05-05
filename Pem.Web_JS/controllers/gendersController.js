import db from "../config/db.js";

// GET semua gender
export const getGenders = (req, res) => {
  db.query(
    "SELECT GENDER_ID, GENDER FROM genders",
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(200).json(results);
    }
  );
};

// GET gender by ID
export const getGenderById = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT GENDER_ID, GENDER FROM genders WHERE GENDER_ID = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });

      if (results.length === 0) {
        return res.status(404).json({ message: "Gender tidak ditemukan" });
      }

      res.status(200).json(results[0]);
    }
  );
};

// INSERT gender
export const insertGender = (req, res) => {
  const { gender } = req.body;

  db.query(
    "INSERT INTO genders (GENDER) VALUES (?)",
    [gender],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: "Gender berhasil ditambahkan" });
    }
  );
};

// UPDATE gender
export const updateGender = (req, res) => {
  const { id } = req.params;
  const { gender } = req.body;

  db.query(
    "UPDATE genders SET GENDER = ? WHERE GENDER_ID = ?",
    [gender, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Gender tidak ditemukan" });
      }

      res.json({ message: "Gender berhasil diupdate" });
    }
  );
};

// DELETE gender
export const deleteGender = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM genders WHERE GENDER_ID = ?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Gender tidak ditemukan" });
      }

      res.json({ message: "Gender berhasil dihapus" });
    }
  );
};
