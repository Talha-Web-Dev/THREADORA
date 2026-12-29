
import { getClient, query } from "../config/database.js";

export const getAdminProductOptions = async () => {
  const [categories, brands] = await Promise.all([
    query(`SELECT category_id AS id, category_name AS name
      FROM categories WHERE is_active = TRUE ORDER BY category_name`),
    query(`SELECT brand_id AS id, brand_name AS name
      FROM brands ORDER BY brand_name`),
  ]);
  return { categories: categories.rows, brands: brands.rows };
};

export const createAdminCategory = async (name) => {
  const result = await query(`INSERT INTO categories (category_name)
    VALUES ($1) RETURNING category_id AS id, category_name AS name`, [name]);
  return result.rows[0];
};

export const createAdminBrand = async (name) => {
  const result = await query(`INSERT INTO brands (brand_name)
    VALUES ($1) RETURNING brand_id AS id, brand_name AS name`, [name]);
  return result.rows[0];
};

export const getAdminProductPage = async ({
  search = "", categoryId, brandId, status = "all", page = 1, limit = 10,
}) => {
  const values = [];
  const conditions = [];
  const add = (value) => { values.push(value); return `$${values.length}`; };
  if (search.trim()) {
    const parameter = add(`%${search.trim()}%`);
    conditions.push(`(p.product_name ILIKE ${parameter} OR p.description ILIKE ${parameter} OR EXISTS (
      SELECT 1 FROM product_variants search_variant WHERE search_variant.product_id = p.product_id
      AND (search_variant.sku ILIKE ${parameter} OR search_variant.color ILIKE ${parameter} OR search_variant.size ILIKE ${parameter})
    ))`);
  }
  if (categoryId) conditions.push(`p.category_id = ${add(categoryId)}`);
  if (brandId) conditions.push(`p.brand_id = ${add(brandId)}`);
  if (status === "active") conditions.push("p.is_active = TRUE");
  if (status === "archived") conditions.push("p.is_active = FALSE");
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const countResult = await query(`SELECT COUNT(*)::INTEGER AS total FROM products p ${where}`, values);
  const offsetParam = add((page - 1) * limit);
  const limitParam = add(limit);
  const result = await query(`
    SELECT p.product_id AS id, p.product_name AS name, p.description,
      p.base_price AS "basePrice", p.image_url AS "imageUrl", p.is_featured AS featured,
      p.is_active AS active, p.category_id AS "categoryId", c.category_name AS "categoryName",
      p.brand_id AS "brandId", b.brand_name AS "brandName",
      COALESCE((SELECT json_agg(json_build_object(
        'id', pv.variant_id, 'sku', pv.sku, 'size', pv.size, 'color', pv.color,
        'price', pv.price, 'stock', COALESCE(i.stock_quantity, 0)
      ) ORDER BY pv.variant_id) FROM product_variants pv
      LEFT JOIN inventory i ON i.variant_id = pv.variant_id WHERE pv.product_id = p.product_id AND pv.is_active = TRUE), '[]'::json) AS variants
    FROM products p
    JOIN categories c ON c.category_id = p.category_id
    LEFT JOIN brands b ON b.brand_id = p.brand_id
    ${where}
    ORDER BY p.created_at DESC, p.product_id DESC
    OFFSET ${offsetParam} LIMIT ${limitParam}
  `, values);
  return { rows: result.rows, total: countResult.rows[0].total };
};

export const getAdminProductById = async (id) => {
  const result = await query(`SELECT p.product_id AS id, p.product_name AS name,
    p.description, p.base_price AS "basePrice", p.image_url AS "imageUrl",
    p.is_featured AS featured, p.is_active AS active, p.category_id AS "categoryId",
    p.brand_id AS "brandId", COALESCE((SELECT json_agg(json_build_object(
      'id', pv.variant_id, 'sku', pv.sku, 'size', pv.size, 'color', pv.color,
      'price', pv.price, 'stock', COALESCE(i.stock_quantity, 0)
    ) ORDER BY pv.variant_id) FROM product_variants pv
    LEFT JOIN inventory i ON i.variant_id = pv.variant_id WHERE pv.product_id = p.product_id AND pv.is_active = TRUE), '[]'::json) AS variants
    FROM products p WHERE p.product_id = $1`, [id]);
  return result.rows[0] || null;
};

const saveProduct = async (productData, productId = null) => {
  const client = await getClient();
  try {
    await client.query("BEGIN");
    let id = productId;
    if (id === null) {
      const inserted = await client.query(`INSERT INTO products
        (category_id, brand_id, product_name, description, base_price, image_url, is_featured)
        VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING product_id AS id`, [
        productData.categoryId, productData.brandId, productData.name,
        productData.description, productData.basePrice, productData.imageUrl, productData.featured,
      ]);
      id = inserted.rows[0].id;
    } else {
      const updated = await client.query(`UPDATE products SET category_id = $1, brand_id = $2,
        product_name = $3, description = $4, base_price = $5, image_url = $6, is_featured = $7
        WHERE product_id = $8 AND is_active = TRUE RETURNING product_id`, [
        productData.categoryId, productData.brandId, productData.name,
        productData.description, productData.basePrice, productData.imageUrl, productData.featured, id,
      ]);
      if (!updated.rowCount) {
        const error = new Error("Product not found or already archived.");
        error.statusCode = 404;
        throw error;
      }
    }

    const retainedIds = [];
    for (const variant of productData.variants) {
      let variantId = variant.id;
      if (variantId) {
        const updated = await client.query(`UPDATE product_variants SET sku = $1, size = $2,
          color = $3, price = $4, is_active = TRUE WHERE variant_id = $5 AND product_id = $6
          AND is_active = TRUE RETURNING variant_id`, [
          variant.sku, variant.size, variant.color, variant.price, variantId, id,
        ]);
        if (!updated.rowCount) {
          const error = new Error("A submitted variant does not belong to this product.");
          error.statusCode = 400;
          throw error;
        }
      } else {
        const inserted = await client.query(`INSERT INTO product_variants
          (product_id, sku, size, color, price) VALUES ($1, $2, $3, $4, $5) RETURNING variant_id`, [
          id, variant.sku, variant.size, variant.color, variant.price,
        ]);
        variantId = inserted.rows[0].variant_id;
      }
      retainedIds.push(variantId);
      const previousInventory = await client.query(
        "SELECT stock_quantity FROM inventory WHERE variant_id = $1",
        [variantId],
      );
      await client.query(`INSERT INTO inventory (variant_id, stock_quantity)
        VALUES ($1, $2) ON CONFLICT (variant_id) DO UPDATE SET
        stock_quantity = EXCLUDED.stock_quantity, updated_at = CURRENT_TIMESTAMP`, [variantId, variant.stock]);
      const oldStock = previousInventory.rows[0]?.stock_quantity ?? 0;
      const stockChange = variant.stock - Number(oldStock);
      if (stockChange !== 0) {
        await client.query(`INSERT INTO inventory_logs (variant_id, change_quantity, reason)
          VALUES ($1, $2, $3)`, [variantId, stockChange, "Admin product save"]);
      }
    }
    if (productId !== null) {
      await client.query(`UPDATE product_variants SET is_active = FALSE WHERE product_id = $1
        AND is_active = TRUE AND NOT (variant_id = ANY($2::INTEGER[]))`, [id, retainedIds]);
    }
    await client.query("COMMIT");
    return id;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const createProduct = (data) => saveProduct(data);
export const updateProduct = (id, data) => saveProduct(data, id);

export const archiveProduct = async (id) => {
  const result = await query(`UPDATE products SET is_active = FALSE
    WHERE product_id = $1 AND is_active = TRUE RETURNING product_id`, [id]);
  return result.rowCount > 0;
};

export const getAllProducts = async ({
  search,
  category,
  maxPrice,
  sort,
} = {}) => {
  const values = [];
  const conditions = ["p.is_active = TRUE"];

  if (search) {
    values.push(`%${search}%`);
    conditions.push(
      `(p.product_name ILIKE $${values.length}
        OR p.description ILIKE $${values.length}
        OR c.category_name ILIKE $${values.length})`
    );
  }

  if (category && category !== "all") {
    values.push(category);
    conditions.push(`LOWER(c.category_name) = LOWER($${values.length})`);
  }

  if (maxPrice) {
    values.push(Number(maxPrice));
    conditions.push(`p.base_price <= $${values.length}`);
  }

  const sortOptions = {
    featured: "p.is_featured DESC, p.created_at DESC",
    newest: "p.created_at DESC",
    "price-low": "p.base_price ASC",
    "price-high": "p.base_price DESC",
    name: "p.product_name ASC",
  };

  const orderBy = sortOptions[sort] || sortOptions.featured;

  const sql = `
    SELECT
      p.product_id AS id,
      p.product_name AS name,
      p.description,
      p.base_price AS price,
      p.image_url AS image,
      p.is_featured,
      LOWER(c.category_name) AS category,
      c.category_name AS type,
      b.brand_name AS brand,
      COALESCE(
        (
          SELECT json_agg(
            json_build_object(
              'variantId', pv.variant_id,
              'sku', pv.sku,
              'size', pv.size,
              'color', pv.color,
              'price', pv.price,
              'stock', COALESCE(i.stock_quantity, 0)
            )
            ORDER BY pv.variant_id
          )
          FROM product_variants pv
          LEFT JOIN inventory i ON i.variant_id = pv.variant_id
          WHERE pv.product_id = p.product_id AND pv.is_active = TRUE
        ),
        '[]'::json
      ) AS variants
    FROM products p
    LEFT JOIN categories c ON c.category_id = p.category_id
    LEFT JOIN brands b ON b.brand_id = p.brand_id
    WHERE ${conditions.join(" AND ")}
    ORDER BY ${orderBy};
  `;

  const result = await query(sql, values);
  return result.rows;
};

export const getProductById = async (productId) => {
  const productSql = `
    SELECT
      p.product_id AS id,
      p.product_name AS name,
      p.description,
      p.base_price AS price,
      p.image_url AS image,
      p.is_featured,
      LOWER(c.category_name) AS category,
      c.category_name AS type,
      b.brand_name AS brand
    FROM products p
    LEFT JOIN categories c ON c.category_id = p.category_id
    LEFT JOIN brands b ON b.brand_id = p.brand_id
    WHERE p.product_id = $1 AND p.is_active = TRUE;
  `;

  const variantSql = `
    SELECT
      pv.variant_id AS "variantId",
      pv.sku,
      pv.size,
      pv.color,
      pv.price,
      COALESCE(i.stock_quantity, 0) AS stock
    FROM product_variants pv
    LEFT JOIN inventory i ON i.variant_id = pv.variant_id
    JOIN products p ON p.product_id = pv.product_id
    WHERE pv.product_id = $1 AND p.is_active = TRUE AND pv.is_active = TRUE
    ORDER BY pv.variant_id;
  `;

  const [productResult, variantResult] = await Promise.all([
    query(productSql, [productId]),
    query(variantSql, [productId]),
  ]);

  if (productResult.rows.length === 0) return null;

  return {
    ...productResult.rows[0],
    variants: variantResult.rows,
  };
};
