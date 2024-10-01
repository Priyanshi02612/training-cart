import { useToast } from '@chakra-ui/react';
import { createContext, useContext, useEffect, useState } from 'react';
import {
  addToCart,
  getWishList,
  removeFromCart,
} from '../services/product.service';
import { UserContext } from './UserContext';
import { getUsersCart } from '../services/user.service';

export const ProductContext = createContext();

const ProductProvider = ({ children }) => {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem('cart')) || []
  );

  const [totalProducts, setTotalProducts] = useState(
    localStorage.getItem('totalProducts') || 0
  );

  const [addingToCart, setAddingToCart] = useState(false);

  const [wishList, setWishList] = useState();

  const { userId } = useContext(UserContext);

  const toast = useToast();

  const [orderData, setOrderData] = useState(
    JSON.parse(localStorage.getItem('orderData')) || []
  );

  useEffect(() => {
    const fetchUsersCart = async () => {
      try {
        const response = await getUsersCart(userId);
        setCart(response.data);
        localStorage.setItem('cart', JSON.stringify(response.data));
      } catch (error) {
        console.error(error);
      }
    };

    if (userId) {
      fetchUsersCart();
    }
  }, [userId]);

  useEffect(() => {
    if (!userId) return;

    const fetchWishList = async () => {
      try {
        const response = await getWishList(userId);
        setWishList(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchWishList();
  }, [userId]);

  const onAddProductsToCart = async (product, productCount) => {
    setAddingToCart(true);
    try {
      const response = await addToCart(product._id, productCount, userId);
      setCart(response.data);
      setTotalProducts(totalProducts + productCount);
      showToast(response.message, 'success');
    } catch (error) {
      showToast(error.response.data.error, 'error');
    } finally {
      setAddingToCart(false);
    }
  };

  useEffect(() => {
    if (userId) {
      const total = cart.reduce((acc, item) => acc + item.quantity, 0);
      setTotalProducts(total);

      localStorage.setItem('cart', JSON.stringify(cart));
      localStorage.setItem('totalProducts', totalProducts);
    }
  }, [cart, totalProducts, userId]);

  const handleRemoveProduct = async (product, productCount) => {
    try {
      const response = await removeFromCart(product._id, userId);
      setCart(response.data);
      setTotalProducts(totalProducts - productCount);
      showToast(response.message, 'success');
    } catch (error) {
      showToast(error.response.data.error, 'error');
    }
  };

  const showToast = (title, status) => {
    toast({
      title: title,
      status: status,
      duration: 3000,
      isClosable: true,
      position: 'bottom',
    });
  };

  return (
    <ProductContext.Provider
      value={{
        totalProducts,
        onAddProductsToCart,
        handleRemoveProduct,
        showToast,
        cart,
        setTotalProducts,
        setCart,
        wishList,
        setWishList,
        addingToCart,
        setAddingToCart,
        orderData,
        setOrderData,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export default ProductProvider;
