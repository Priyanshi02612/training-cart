import axios from 'axios';

export const getCurrentUser = async (userId) => {
  const response = await axios.get(`/api/users/${userId}`);
  return response.data;
};

export const updateUser = async (userId, userData) => {
  const response = await axios.put(`/api/users/${userId}`, { userData });
  return response.data;
};

export const getUsersCart = async (userId) => {
  const response = await axios.get(`/api/carts/${userId}`);
  return response.data;
};
