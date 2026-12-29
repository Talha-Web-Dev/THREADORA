
import api from "./api";

export const fetchProducts = async (filters = {}) => {
  const response = await api.get("/products", {
    params: filters,
  });

  return response.data.data;
};

export const fetchProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data.data;
};

export const fetchCategories = async () => {
  const response = await api.get("/categories");
  return response.data.data;
};
