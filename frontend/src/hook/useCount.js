import { useContext, useState } from "react";
import { ProductContext } from "../context/ProductContext";
import { useNavigate } from "react-router-dom";

const useCount = (product) => {
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const { onAddProductsToCart, cartProducts } = useContext(ProductContext);
  const cartProductData = cartProducts.find(
    (selectedProduct) => selectedProduct.id === product.id
  );

  const isDisable =
    product.stock - (cartProductData?.productCount || 0) < quantity;

  const isDecrementDisable = quantity === 1;

  const incrementProductQuantity = (e) => {
    e.stopPropagation();
    setQuantity((prev) => prev + 1);
  };

  const decrementProductQuantity = (e) => {
    e.stopPropagation();
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const resetQuantity = () => {
    setQuantity(1);
  };

  const addToCartHandler = (e) => {
    e.stopPropagation();
    onAddProductsToCart(e, product, quantity);
    resetQuantity();
  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    if (quantity !== 0) {
      navigate('/cartpage', { state: { product, quantity } });
    }
  };

  return {
    product,
    incrementProductQuantity,
    decrementProductQuantity,
    addToCartHandler,
    handleBuyNow,
    quantity,
    isDisable,
    isDecrementDisable,
  };
};

export default useCount;
