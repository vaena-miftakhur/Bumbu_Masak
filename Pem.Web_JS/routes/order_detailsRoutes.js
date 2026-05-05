import express from "express";
import {
  getOrderDetails,
  getOrderDetailById,
  insertOrderDetail,
  updateOrderDetail,
  deleteOrderDetail
} from "../controllers/order_detailsController.js";

const router = express.Router();

router.get("/", getOrderDetails);
router.get("/:id", getOrderDetailById);
router.post("/", insertOrderDetail);
router.put("/:id", updateOrderDetail);
router.delete("/:id", deleteOrderDetail);

export default router;
