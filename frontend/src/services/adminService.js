
import api from "./api";

const getAuthConfig = () => {
  const token = localStorage.getItem("threadora-admin-token");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const getAdminDashboard = async () => {
  const response = await api.get("/admin/dashboard", getAuthConfig());
  return response.data.data;
};

export const getAdminProducts = async (params = {}) => {
  const response = await api.get("/admin/products", { ...getAuthConfig(), params });
  return response.data;
};

export const getAdminProduct = async (id) => {
  const response = await api.get(`/admin/products/${id}`, getAuthConfig());
  return response.data.data;
};

export const getAdminProductOptions = async () => {
  const response = await api.get("/admin/product-options", getAuthConfig());
  return response.data.data;
};

export const createAdminCategory = async (name) => {
  const response = await api.post("/admin/categories", { name }, getAuthConfig());
  return response.data.data;
};

export const createAdminBrand = async (name) => {
  const response = await api.post("/admin/brands", { name }, getAuthConfig());
  return response.data.data;
};

export const createAdminProduct = async (productData) => {
  const response = await api.post(
    "/admin/products",
    productData,
    getAuthConfig()
  );

  return response.data;
};

export const updateAdminProduct = async (id, productData) => {
  const response = await api.put(
    `/admin/products/${id}`,
    productData,
    getAuthConfig()
  );

  return response.data;
};

export const deleteAdminProduct = async (id) => {
  const response = await api.delete(
    `/admin/products/${id}`,
    getAuthConfig()
  );

  return response.data;
};

export const getAdminCategories = async () => {
  const response = await api.get("/admin/categories", getAuthConfig());
  return response.data.data;
};

export const getAdminInventory = async () => {
  const response = await api.get("/admin/inventory", getAuthConfig());
  return response.data.data;
};
