import express from "express";
import {
  getProductCategories,
  getProductCategoryById,
  insertProductCategory,
  updateProductCategory,
  deleteProductCategory
} from "../controllers/product_categoriesController.js";

const router = express.Router();

router.get("/", getProductCategories);
router.get("/:id", getProductCategoryById);
router.post("/", insertProductCategory);
router.put("/:id", updateProductCategory);
router.delete("/:id", deleteProductCategory);

export default router;
