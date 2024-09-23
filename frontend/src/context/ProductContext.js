import { useToast } from '@chakra-ui/react';
import { createContext, useContext, useEffect, useState } from 'react';
import { addToCart, removeFromCart } from '../services/product.service';
import { UserContext } from './UserContext';

export const ProductContext = createContext();

const ProductProvider = ({ children }) => {
  const [totalProducts, setTotalProducts] = useState(
    JSON.parse(localStorage.getItem('totalProducts')) || 0
  );
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem('cart')) || []
  );

  const { userId } = useContext(UserContext);

  const toast = useToast();

  const onAddProductsToCart = async (e, product, productCount) => {
    e.stopPropagation();

    try {
      const response = await addToCart(product._id, productCount, userId);
      setCart(response.data);
      setTotalProducts(totalProducts + productCount);
      showToast(response.message, 'success');
    } catch (error) {
      showToast(error.response.data.error, 'error');
    }
  };

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('totalProducts', JSON.stringify(totalProducts));
  }, [cart, totalProducts]);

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
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export default ProductProvider;
