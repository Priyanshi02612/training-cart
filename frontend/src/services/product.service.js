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

