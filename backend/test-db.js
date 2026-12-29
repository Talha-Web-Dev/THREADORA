import pool from "./config/database.js";

async function testDatabase() {
  try {
    const result = await pool.query(`
      SELECT
        current_database() AS database,
        current_user AS username,
        NOW() AS server_time
    `);

    console.log("Database connected successfully!");
    console.log(result.rows[0]);

    const tables = await pool.query(`
      SELECT COUNT(*) AS total_tables
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_type = 'BASE TABLE'
    `);

    console.log("Total tables:", tables.rows[0].total_tables);

  } catch (error) {
    console.error("Database connection failed:", error.message);
  } finally {
    await pool.end();
  }
}

testDatabase();