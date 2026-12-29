
import {
  getAllProducts,
  getProductById,
} from "../models/productModel.js";

export const getProducts = async (req, res) => {
  const { search, category, maxPrice, sort } = req.query;

  const products = await getAllProducts({
    search,
    category,
    maxPrice,
    sort,
  });

  const formattedProducts = products.map((product) => {
    const variants = product.variants || [];

    const sizes = [...new Set(
      variants.map((variant) => variant.size).filter(Boolean)
    )];

    const colors = [...new Set(
      variants.map((variant) => variant.color).filter(Boolean)
    )];

    return {
      ...product,
      price: Number(product.price),
      oldPrice: null,
      label: product.is_featured ? "FEATURED" : "",
      color: colors[0] || "",
      sizes,
    };
  });

  res.status(200).json({
    success: true,
    count: formattedProducts.length,
    data: formattedProducts,
  });
};

export const getProductDetails = async (req, res) => {
  const productId = Number(req.params.id);

  if (!Number.isInteger(productId) || productId < 1) {
    return res.status(400).json({
      success: false,
      message: "Invalid product ID.",
    });
  }

  const product = await getProductById(productId);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found.",
    });
  }

  const variants = product.variants || [];

  res.status(200).json({
    success: true,
    data: {
      ...product,
      price: Number(product.price),
      oldPrice: null,
      label: product.is_featured ? "FEATURED" : "",
      color: [...new Set(
        variants.map((variant) => variant.color).filter(Boolean)
      )][0] || "",
      sizes: [...new Set(
        variants.map((variant) => variant.size).filter(Boolean)
      )],
    },
  });
};
