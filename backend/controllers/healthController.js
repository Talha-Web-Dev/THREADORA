import { testConnection } from "../config/database.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getHealth = asyncHandler(async (req, res) => {
  const database = await testConnection();

  res.status(200).json({
    success: true,
    message: "THREADORA API is running successfully",
    server: "Online",
    database: "Connected",
    databaseName: database.database,
    timestamp: new Date().toISOString(),
  });
});