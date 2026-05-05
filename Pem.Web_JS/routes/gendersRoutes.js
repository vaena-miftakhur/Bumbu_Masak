import express from "express";
import {
  getGenders,
  insertGender,
  updateGender,
  deleteGender
} from "../controllers/gendersController.js";

const router = express.Router();

router.get("/", getGenders);
router.post("/", insertGender);
router.put("/:id", updateGender);
router.delete("/:id", deleteGender);

export default router;