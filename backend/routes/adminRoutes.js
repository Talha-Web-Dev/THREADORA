
import { Router } from "express";

import {
  getDashboardStats,
  getAdminProductOptions,
  getAdminProduct,
  createAdminCategory,
  createAdminBrand,
  getAdminProducts,
  createAdminProduct,
  updateAdminProduct,
  archiveAdminProduct,
} from "../controllers/adminController.js";
import asyncHandler from "../utils/asyncHandler.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = Router();

// Authenticate the user first.
router.use(authMiddleware);

// Only administrators can access these routes.
router.use(roleMiddleware("admin"));

router.get("/dashboard", asyncHandler(getDashboardStats));
router.get("/product-options", asyncHandler(getAdminProductOptions));
router.post("/categories", asyncHandler(createAdminCategory));
router.post("/brands", asyncHandler(createAdminBrand));
router.get("/products", asyncHandler(getAdminProducts));
router.get("/products/:id", asyncHandler(getAdminProduct));
router.post("/products", asyncHandler(createAdminProduct));
router.put("/products/:id", asyncHandler(updateAdminProduct));
router.delete("/products/:id", asyncHandler(archiveAdminProduct));

export default router;
