
import { getAllCategories } from "../models/categoryModel.js";

export const getCategories = async (req, res) => {
  const categories = await getAllCategories();

  res.status(200).json({
    success: true,
    count: categories.length,
    data: categories,
  });
};
