
import { query } from "../config/database.js";

export const getAllCategories = async () => {
  const sql = `
    SELECT
      c.category_id AS id,
      c.category_name AS name,
      c.description,
      COUNT(p.product_id)::INTEGER AS product_count
    FROM categories c
    LEFT JOIN products p
      ON p.category_id = c.category_id
      AND p.is_active = TRUE
    WHERE c.is_active = TRUE
    GROUP BY c.category_id, c.category_name, c.description
    ORDER BY c.category_id;
  `;

  const result = await query(sql);
  return result.rows;
};
