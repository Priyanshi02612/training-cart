import { createContext, useEffect, useState } from 'react';
import { getCurrentUser } from '../services/user.service';

export const OrderContext = createContext();

const OrderProvider = ({ children }) => {
  const [order, setOrder] = useState();
  const [gettingOrder, setGettingOrder] = useState(false);
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    const handleGetOrder = async () => {
      if (!userId) return;

      try {
        setGettingOrder(true);
        const response = await getCurrentUser(userId);
        setOrder(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setGettingOrder(false);
      }
    };

    handleGetOrder();
  }, [userId]);

  return (
    <OrderContext.Provider value={{ order, setOrder, gettingOrder }}>
      {children}
    </OrderContext.Provider>
  );
};

export default OrderProvider;
