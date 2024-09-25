import axios from 'axios';

// Get all product's categories
export const getAllProductsCategories = async () => {
  const response = await axios.get('/api/categories');
  return response.data;
};

//Get all products
export const getAllProducts = async () => {
  const response = await axios.get('/api/products');
  return response.data;
};

//Add to cart
export const addToCart = async (productId, productCount, userId) => {
  const response = await axios.post(`/api/carts/${userId}`, {
    productId,
    productCount,
  });
  return response.data;
};

//Remove from cart
export const removeFromCart = async (productId, userId) => {
  const response = await axios.delete(`/api/carts/${productId}/${userId}`);
  return response.data;
};

//Get wishlist's products
export const getWishList = async (userId) => {
  const response = await axios.get(`/api/wishLists/${userId}`);
  return response.data;
};

//Add to wishlist
export const addToWishList = async (productId, userId) => {
  const response = await axios.post(`/api/wishLists/${userId}`, {
    productId,
  });
  return response.data;
};

//Remove from wishlist
export const removeFromWishList = async (productId, userId) => {
  const response = await axios.delete(`/api/wishLists/${productId}/${userId}`);
  return response.data;
};
