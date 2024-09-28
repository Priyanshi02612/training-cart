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

export const updateUserAddress = async (userId, address) => {
  const response = await axios.put(`/api/users/addresses/${userId}`, {
    address,
  });
  return response.data;
};

export const deleteUserAddress = async (userId, addressId) => {
  const response = await axios.delete(
    `/api/users/addresses/${userId}/${addressId}`
  );
  return response.data;
};

export const updatePassword = async (userId, password) => {
  const response = await axios.put(`/api/users/password/${userId}`, {
    password,
  });
  return response.data;
};
