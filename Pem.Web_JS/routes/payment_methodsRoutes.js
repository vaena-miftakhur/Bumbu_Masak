import express from "express";
import {
  getPaymentMethods,
  getPaymentMethodById,
  insertPaymentMethod,
  updatePaymentMethod,
  deletePaymentMethod
} from "../controllers/payment_methodsController.js";

const router = express.Router();

router.get("/", getPaymentMethods);
router.get("/:id", getPaymentMethodById);
router.post("/", insertPaymentMethod);
router.put("/:id", updatePaymentMethod);
router.delete("/:id", deletePaymentMethod);

export default router;
