
import { query } from "../config/database.js";
import {
  archiveProduct,
  createAdminBrand as insertAdminBrand,
  createAdminCategory as insertAdminCategory,
  createProduct,
  getAdminProductById,
  getAdminProductOptions as loadProductOptions,
  getAdminProductPage,
  updateProduct,
} from "../models/productModel.js";

const parseProductId = (value) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const validateProduct = (body) => {
  const errors = [];
  if (!body || typeof body !== "object" || Array.isArray(body)) return ["Product data is required."];
  if (typeof body.name !== "string" || !body.name.trim() || body.name.trim().length > 150) errors.push("Product name is required and must be at most 150 characters.");
  if (!Number.isInteger(Number(body.categoryId)) || Number(body.categoryId) < 1) errors.push("Choose a valid category.");
  if (body.brandId !== null && body.brandId !== "" && body.brandId !== undefined && (!Number.isInteger(Number(body.brandId)) || Number(body.brandId) < 1)) errors.push("Choose a valid brand.");
  if (!Number.isFinite(Number(body.basePrice)) || Number(body.basePrice) < 0) errors.push("Base price must be zero or more.");
  if (body.description !== undefined && typeof body.description !== "string") errors.push("Description must be text.");
  if (body.imageUrl !== undefined && typeof body.imageUrl !== "string") errors.push("Image URL must be text.");
  if (typeof body.featured !== "boolean") errors.push("Featured must be true or false.");
  if (!Array.isArray(body.variants) || body.variants.length === 0) errors.push("Add at least one product variant.");
  if (Array.isArray(body.variants)) {
    const skus = new Set();
    const combinations = new Set();
    body.variants.forEach((variant) => {
      if (!variant || typeof variant !== "object") { errors.push("Each variant must be an object."); return; }
      if (typeof variant.sku !== "string" || !variant.sku.trim() || variant.sku.trim().length > 50) errors.push("Each variant needs a SKU of at most 50 characters.");
      if (typeof variant.size !== "string" || !variant.size.trim() || variant.size.trim().length > 20) errors.push("Each variant needs a size of at most 20 characters.");
      if (typeof variant.color !== "string" || !variant.color.trim() || variant.color.trim().length > 50) errors.push("Each variant needs a color of at most 50 characters.");
      if (!Number.isFinite(Number(variant.price)) || Number(variant.price) < 0) errors.push("Variant prices must be zero or more.");
      if (!Number.isInteger(Number(variant.stock)) || Number(variant.stock) < 0) errors.push("Stock must be a whole number of zero or more.");
      const sku = String(variant.sku || "").trim().toLowerCase();
      const combination = `${String(variant.size || "").trim().toLowerCase()}|${String(variant.color || "").trim().toLowerCase()}`;
      if (sku && skus.has(sku)) errors.push("Variant SKUs must be unique.");
      if (sku) skus.add(sku);
      if (variant.size && variant.color && combinations.has(combination)) errors.push("Size and color combinations must be unique.");
      if (variant.size && variant.color) combinations.add(combination);
    });
  }
  return [...new Set(errors)];
};

const normalizedProduct = (body) => ({
  name: body.name.trim(),
  categoryId: Number(body.categoryId),
  brandId: body.brandId === "" || body.brandId === undefined ? null : body.brandId === null ? null : Number(body.brandId),
  description: body.description?.trim() || null,
  basePrice: Number(body.basePrice),
  imageUrl: body.imageUrl?.trim() || null,
  featured: body.featured,
  variants: body.variants.map((variant) => ({
    id: variant.id ? Number(variant.id) : null,
    sku: variant.sku.trim(), size: variant.size.trim(), color: variant.color.trim(),
    price: Number(variant.price), stock: Number(variant.stock),
  })),
});

const respondWithDatabaseError = (error, res) => {
  if (error.code === "23505") {
    return res.status(409).json({ success: false, message: "A variant SKU or size/color combination already exists." });
  }
  if (error.code === "23503") {
    return res.status(409).json({ success: false, message: "This category, brand, or variant is referenced by existing data and cannot be removed." });
  }
  throw error;
};

export const getAdminProductOptions = async (req, res) => {
  const data = await loadProductOptions();
  res.status(200).json({ success: true, data });
};

const createNamedOption = async (req, res, tableLabel, insert) => {
  const name = req.body?.name;
  if (typeof name !== "string" || !name.trim() || name.trim().length > 100) {
    return res.status(400).json({ success: false, message: `${tableLabel} name is required and must be at most 100 characters.` });
  }
  try {
    const data = await insert(name.trim());
    return res.status(201).json({ success: true, data });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({ success: false, message: `A ${tableLabel.toLowerCase()} with that name already exists.` });
    }
    throw error;
  }
};

export const createAdminCategory = (req, res) => createNamedOption(req, res, "Category", insertAdminCategory);
export const createAdminBrand = (req, res) => createNamedOption(req, res, "Brand", insertAdminBrand);

export const getAdminProducts = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);
  const categoryId = req.query.categoryId ? parseProductId(req.query.categoryId) : null;
  const brandId = req.query.brandId ? parseProductId(req.query.brandId) : null;
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1 || limit > 100 || (req.query.categoryId && !categoryId) || (req.query.brandId && !brandId)) {
    return res.status(400).json({ success: false, message: "Invalid pagination or filter values." });
  }
  const status = ["all", "active", "archived"].includes(req.query.status) ? req.query.status : "all";
  const result = await getAdminProductPage({
    search: String(req.query.search || ""), categoryId, brandId, status, page, limit,
  });
  res.status(200).json({ success: true, data: result.rows, pagination: { page, limit, total: result.total, pages: Math.ceil(result.total / limit) } });
};

export const getAdminProduct = async (req, res) => {
  const id = parseProductId(req.params.id);
  if (!id) return res.status(400).json({ success: false, message: "Invalid product ID." });
  const product = await getAdminProductById(id);
  if (!product) return res.status(404).json({ success: false, message: "Product not found." });
  res.status(200).json({ success: true, data: product });
};

export const createAdminProduct = async (req, res) => {
  const errors = validateProduct(req.body);
  if (errors.length) return res.status(400).json({ success: false, message: errors[0], errors });
  try {
    const id = await createProduct(normalizedProduct(req.body));
    res.status(201).json({ success: true, message: "Product created.", data: { id } });
  } catch (error) { respondWithDatabaseError(error, res); }
};

export const updateAdminProduct = async (req, res) => {
  const id = parseProductId(req.params.id);
  if (!id) return res.status(400).json({ success: false, message: "Invalid product ID." });
  const errors = validateProduct(req.body);
  if (errors.length) return res.status(400).json({ success: false, message: errors[0], errors });
  try {
    await updateProduct(id, normalizedProduct(req.body));
    res.status(200).json({ success: true, message: "Product updated.", data: { id } });
  } catch (error) { respondWithDatabaseError(error, res); }
};

export const archiveAdminProduct = async (req, res) => {
  const id = parseProductId(req.params.id);
  if (!id) return res.status(400).json({ success: false, message: "Invalid product ID." });
  const archived = await archiveProduct(id);
  if (!archived) return res.status(404).json({ success: false, message: "Product not found or already archived." });
  res.status(200).json({ success: true, message: "Product archived." });
};

export const getDashboardStats = async (req, res) => {
  const sql = `
    SELECT
      (SELECT COUNT(*) FROM products WHERE is_active = TRUE)::INTEGER
        AS total_products,

      (SELECT COUNT(*) FROM categories WHERE is_active = TRUE)::INTEGER
        AS total_categories,

      (SELECT COUNT(*) FROM product_variants)::INTEGER
        AS total_variants,

      (SELECT COUNT(*) FROM orders)::INTEGER
        AS total_orders,

      (SELECT COALESCE(SUM(stock_quantity), 0)
       FROM inventory)::INTEGER AS total_stock,

      (SELECT COUNT(*) FROM inventory
       WHERE stock_quantity <= 5)::INTEGER AS low_stock_items;
  `;

  const result = await query(sql);

  res.status(200).json({
    success: true,
    data: result.rows[0],
  });
};
