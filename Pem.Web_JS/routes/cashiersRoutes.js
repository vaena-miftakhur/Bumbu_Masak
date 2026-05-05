import express from "express";
import {
  getCashiers,
  getCashierById,
  insertCashier,
  updateCashier,
  deleteCashier
} from "../controllers/cashiersController.js";

const router = express.Router();

// GET semua cashier
router.get("/", getCashiers);

// GET cashier by ID
router.get("/:id", getCashierById);

// INSERT cashier
router.post("/", insertCashier);

// UPDATE cashier
router.put("/:id", updateCashier);

// DELETE cashier
router.delete("/:id", deleteCashier);

export default router;
