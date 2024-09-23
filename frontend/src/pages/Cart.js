import React, { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import cartEmpty from '../assets/preview.png';
import { Box, Button, Flex, Image, Text } from '@chakra-ui/react';
import { SearchContext } from '../context/SearchContext';
import useFetchData from '../hook/useFetchData';
import { getAllProducts } from '../services/product.service';
import CartProductDetails from '../components/CartProductDetails';

const Cart = () => {
  const navigate = useNavigate();
  const { handleRemoveProduct, cart } = useContext(ProductContext);
  const { data: products } = useFetchData(getAllProducts);
  const [addedCartProducts, setAddedCartProducts] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const { searchValue } = useContext(SearchContext);
  const { state } = useLocation();

  const calculateTotalAmount = (products) => {
    return products.reduce(
      (total, product) =>
        total +
        (product.price - (product.discountPercentage / 100) * product.price) *
          product.productCount,
      0
    );
  };

  useEffect(() => {
    const updatedCartProducts = state
      ? [{ ...state.product, productCount: state.quantity }]
      : products
          .filter((product) => {
            const productInCart = cart.find(
              (item) => item.productId === product._id
            );
            return (
              productInCart &&
              product.title.toLowerCase().includes(searchValue.toLowerCase())
            );
          })
          .map((product) => ({
            ...product,
            productCount: cart.find((item) => item.productId === product._id)
              .quantity,
          }));

    setAddedCartProducts(updatedCartProducts);
    setTotalAmount(calculateTotalAmount(updatedCartProducts));
  }, [searchValue, products, cart, state]);

  return (
    <Box mt='40px' overflow='hidden'>
      <Flex
        flexDir='column'
        justifyContent='space-between'
        p='24px'
        pb='0'
        h={`calc(${window.innerHeight}px - 130px)`}
      >
        <Flex justifyContent='space-between' alignItems='center'>
          <Text fontWeight='bold' fontSize='32px'>
            Your Cart
          </Text>

          <Button
            bg='black'
            color='whitesmoke'
            letterSpacing='2px'
            _hover={{ backgroundColor: '#463f3f' }}
            onClick={() => navigate(-1)}
          >
            Continue Shopping
          </Button>
        </Flex>

        {addedCartProducts.length > 0 ? (
          <Flex
            gap='40px'
            flexDir='column'
            bg='whitesmoke'
            borderRadius='12px'
            p='24px'
            my='24px'
            mx='auto'
            w={{ base: '100%', lg: '75%' }}
            h='100%'
            overflow='auto'
            style={{ scrollbarWidth: 'none' }}
          >
            {addedCartProducts.map((product, index) => (
              <Box key={index}>
                <CartProductDetails
                  product={product}
                  handleRemoveProduct={handleRemoveProduct}
                />
              </Box>
            ))}

            <Box textAlign='end'>
              <Text fontSize='24px'>Total: ${totalAmount.toFixed(2)}</Text>

              <Button
                bg='black'
                color='whitesmoke'
                fontSize='20px'
                letterSpacing='2px'
                _hover={{ backgroundColor: '#463f3f' }}
              >
                Checkout
              </Button>
            </Box>
          </Flex>
        ) : (
          <Flex
            alignItems='center'
            justifyContent='center'
            flexDir='column'
            h='100%'
          >
            <Image w='25%' src={cartEmpty} alt='empty cart' />

            <Text fontSize='32px' color='grey'>
              Your cart is empty.
            </Text>
          </Flex>
        )}
      </Flex>
    </Box>
  );
};

export default Cart;
