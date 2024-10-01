import axios from 'axios';

export const sendPayment = async (cartProducts) => {
  const response = await axios.post(`/api/payments/create-checkout-session`, {
    cartProducts,
  });
  return response.data;
};
