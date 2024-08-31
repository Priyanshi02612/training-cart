import { useToast } from '@chakra-ui/react';
import { createContext, useEffect, useState } from 'react';

export const ProductContext = createContext();

const ProductProvider = ({ children }) => {
  const [totalProducts, setTotalProducts] = useState(
    JSON.parse(localStorage.getItem('totalProducts')) || 0
  );
  const [cartProducts, setCartProducts] = useState(
    JSON.parse(localStorage.getItem('cartProducts')) || []
  );

  const toast = useToast();

  const onAddProductsToCart = (e, product, productCount) => {
    e.stopPropagation();

    const existingProductIndex = cartProducts.findIndex(
      (item) => item.id === product.id
    );

    if (existingProductIndex !== -1) {
      const updatedCartProducts = cartProducts.map((item, index) =>
        index === existingProductIndex
          ? { ...item, productCount: item.productCount + productCount }
          : item
      );
      setCartProducts(updatedCartProducts);
    } else {
      setCartProducts((prevCartProducts) => [
        ...prevCartProducts,
        { ...product, productCount },
      ]);
    }

    setTotalProducts(totalProducts + productCount);
  };

  useEffect(() => {
    localStorage.setItem('cartProducts', JSON.stringify(cartProducts));
    localStorage.setItem('totalProducts', JSON.stringify(totalProducts));
  }, [cartProducts, totalProducts]);

  const handleRemoveProduct = (product, productCount) => {
    const existingProductIndex = cartProducts.findIndex(
      (item) => item.id === product.id
    );
    const updatedCartProducts = [...cartProducts];

    if (existingProductIndex !== -1) {
      const existingProduct = updatedCartProducts[existingProductIndex];
      const newProductCount = existingProduct.productCount - productCount;
      if (newProductCount <= 0) {
        updatedCartProducts.splice(existingProductIndex, 1);
      } else {
        existingProduct.productCount = newProductCount;
      }
      setCartProducts(updatedCartProducts);
    } else {
      setCartProducts((prevCartProducts) => [
        ...prevCartProducts,
        { ...product, productCount },
      ]);
    }

    setTotalProducts(totalProducts - productCount);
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
        cartProducts,
        handleRemoveProduct,
        showToast
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export default ProductProvider;
