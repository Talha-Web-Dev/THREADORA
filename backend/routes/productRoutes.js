
import { Router } from "express";
import {
  getProducts,
  getProductDetails,
} from "../controllers/productController.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = Router();

router.get("/", asyncHandler(getProducts));
router.get("/:id", asyncHandler(getProductDetails));

export default router;
