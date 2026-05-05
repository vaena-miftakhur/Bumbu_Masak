import express from "express";
import {
  getOrders,
  getOrderById,
  insertOrder,
  updateOrder,
  deleteOrder
} from "../controllers/ordersController.js";

const router = express.Router();

router.get("/", getOrders);
router.get("/:id", getOrderById);
router.post("/", insertOrder);
router.put("/:id", updateOrder);
router.delete("/:id", deleteOrder);

export default router;
