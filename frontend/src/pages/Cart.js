import React, { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import cartEmpty from '../assets/preview.png';
import { Box, Button, Flex, Icon, Image, Text } from '@chakra-ui/react';
import { SearchContext } from '../context/SearchContext';
import CartProductDetails from '../components/CartProductDetails';
import { LuArrowLeftToLine } from 'react-icons/lu';
import { sendPayment } from '../services/payment.service';
import { PUBLIC_KEY } from '../config';
import { loadStripe } from '@stripe/stripe-js';

const Cart = () => {
  const navigate = useNavigate();
  const { handleRemoveProduct, cart, setOrderData } =
    useContext(ProductContext);
  const [addedCartProducts, setAddedCartProducts] = useState([]);
  const [totalAmount, setTotalAmount] = useState(
    localStorage.getItem('totalAmount') || 0
  );
  const { searchValue, products } = useContext(SearchContext);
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

  const handleCheckout = async () => {
    const stripe = await loadStripe(PUBLIC_KEY);

    try {
      const session = await sendPayment(addedCartProducts, totalAmount);
      console.log(session)
      setOrderData(session.data);
      localStorage.setItem('orderData', JSON.stringify(session.data));
      localStorage.setItem('totalAmount', totalAmount);

      const result = await stripe.redirectToCheckout({
        sessionId: session.id,
      });
      console.log(result)

      // if (result.error) {
      //   console.error(result.error);
      // }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Box mt='40px' overflow='hidden'>
      <Flex
        flexDir='column'
        justifyContent='space-between'
        p='24px'
        pb='0'
        h={`calc(${window.innerHeight}px - 130px)`}
      >
        <Flex
          justifyContent='space-between'
          alignItems={{ base: 'normal', md: 'center' }}
          flexDir={{ base: 'column', md: 'row' }}
        >
          <Text fontWeight='500' fontSize={{ base: '24px', lg: '32px' }}>
            Your Cart
          </Text>

          <Button
            bg='black'
            color='whitesmoke'
            letterSpacing='2px'
            alignItems='center'
            gap='4px'
            _hover={{ backgroundColor: '#463f3f' }}
            borderRadius='0'
            onClick={() => navigate(-1)}
          >
            <Icon as={LuArrowLeftToLine} w='20px' h='20px' />

            <Text mb='0'>Continue Shopping</Text>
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
                borderRadius='0'
                _hover={{ backgroundColor: '#463f3f' }}
                onClick={handleCheckout}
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
