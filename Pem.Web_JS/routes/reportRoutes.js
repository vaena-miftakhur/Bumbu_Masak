import express from "express";
import {
  getMostBoughtProduct,
  getTopCustomersByOrders,
  getTopCustomersByOrderValue,
  getTopCustomersByItemCount,
  getTop10Products,
  getMonthlyProfitByCustomer,  // ✅ BENAR
  getMonthlySalesByProduct,
  getMonthlyOrdersByCustomer,
  getMonthlyOrderValueByCustomer,
  getMonthlyServicesByCashier
} from "../controllers/reportController.js";


const router = express.Router();

// SOAL 1
router.get("/products/most-bought-product", getMostBoughtProduct);

// SOAL 2
router.get("/customers/top-orders", getTopCustomersByOrders);

// SOAL 3
router.get("/customers/top-order-value", getTopCustomersByOrderValue);

// SOAL 4
router.get("/customers/top-item-count", getTopCustomersByItemCount);

// SOAL 5
router.get("/products/top-10", getTop10Products);

// SOAL 6
router.get("/customers/monthly-profit", getMonthlyProfitByCustomer);

// SOAL 7
router.get("/products/monthly-sales", getMonthlySalesByProduct);

// SOAL 8
router.get("/customers/monthly-orders", getMonthlyOrdersByCustomer);

// SOAL 9
router.get("/customers/monthly-order-value", getMonthlyOrderValueByCustomer);

// SOAL 10
router.get("/cashiers/monthly-services", getMonthlyServicesByCashier);

export default router;
