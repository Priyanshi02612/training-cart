import axios from 'axios';

// Register user
export const register = async (registerData) => {
  const response = await axios.post('/api/auth/register', { registerData });
  return response.data;
};

//Login user
export const login = async (loginData) => {
  const response = await axios.post('/api/auth/login', { loginData });
  return response.data;
};

//Google Login
export const googleLogin = async (googleData) => {
  const response = await axios.post('/api/auth/google', { googleData });
  return response.data;
};
