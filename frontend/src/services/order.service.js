import axios from "axios";

export const placeOrder = async (orderDetails, userId) => {
  const response = await axios.post(`/api/orders/${userId}`, orderDetails);
  return response.data;
};
