
import { query } from "../config/database.js";

export const findUserByEmail = async (email) => {
  const result = await query(
    `SELECT user_id, full_name, email, password, phone, role, is_active
     FROM users
     WHERE email = $1`,
    [email]
  );

  return result.rows[0] || null;
};

export const findUserById = async (userId) => {
  const result = await query(
    `SELECT user_id, full_name, email, phone, role, is_active, created_at
     FROM users
     WHERE user_id = $1`,
    [userId]
  );

  return result.rows[0] || null;
};

export const createUser = async ({
  full_name,
  email,
  password,
  phone,
}) => {
  const result = await query(
    `INSERT INTO users
      (full_name, email, password, phone, role)
     VALUES ($1, $2, $3, $4, 'customer')
     RETURNING user_id, full_name, email, phone, role, created_at`,
    [full_name, email, password, phone || null]
  );

  return result.rows[0];
};
