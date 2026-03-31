import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Badge, Box, Button, Flex, Grid, Text } from '@chakra-ui/react';
import OrderDetail from './OrderDetail';
import { loadStripe } from '@stripe/stripe-js';
import { PUBLIC_KEY } from '../config';
import { sendPayment } from '../services/payment.service';
import { placeOrder } from '../services/order.service';
import { ProductContext } from '../context/ProductContext';
import { UserContext } from '../context/UserContext';
import { useContext, useState } from 'react';

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalAmount, addedCartProducts, paymentMethod } = location.state || {};
  const { setOrderData, showToast, setCart } = useContext(ProductContext);
  const { userId } = useContext(UserContext);
  const [processingPayment, setProcessingPayment] = useState(false);

  const handlePlaceOrder = async () => {
    const orderDetails = {
      products: addedCartProducts,
      totalAmount,
    };

    try {
      const response = await placeOrder(orderDetails, userId);
      showToast(response.message, 'success');
      return true;
    } catch (error) {
      showToast(error.response?.data?.error || 'Unable to place order.', 'error');
      return false;
    }
  };

  const handlePayNow = async () => {
    if (!addedCartProducts?.length) {
      showToast('No products found for payment.', 'error');
      return;
    }

    setProcessingPayment(true);
    const orderPlaced = await handlePlaceOrder();

    if (!orderPlaced) {
      setProcessingPayment(false);
      return;
    }

    if (paymentMethod === 'cash-on delivery') {
      localStorage.setItem('totalAmount', totalAmount);
      setCart([]);
      navigate('/checkout');
      setProcessingPayment(false);
      return;
    }

    try {
      const stripe = await loadStripe(PUBLIC_KEY);
      const session = await sendPayment(addedCartProducts, totalAmount);

      setOrderData(session.data);
      localStorage.setItem('orderData', JSON.stringify(session.data));
      localStorage.setItem('totalAmount', totalAmount);

      const result = await stripe.redirectToCheckout({
        sessionId: session.id,
      });

      if (result.error) {
        console.error(result.error);
      } else {
        setCart([]);
      }
    } catch (error) {
      console.error(error);
      showToast('Unable to continue to payment.', 'error');
    } finally {
      setProcessingPayment(false);
    }
  };

  return (
    <Box className='payment-shell startup-fade'>
      <Box className='hero-panel' p={{ base: '24px', md: '32px', xl: '40px' }} mb='24px'>
        <Flex
          justifyContent='space-between'
          alignItems={{ base: 'flex-start', md: 'center' }}
          flexDir={{ base: 'column', md: 'row' }}
          gap='16px'
        >
          <Box maxW='760px'>
            <Badge
              bg='rgba(37, 99, 235, 0.12)'
              color='#1d4ed8'
              borderRadius='999px'
              px='12px'
              py='6px'
              textTransform='none'
              mb='14px'
            >
              Payment review
            </Badge>
            <Text as='h1' fontSize={{ base: '32px', lg: '48px' }} fontWeight='700' mb='8px'>
              Final payment summary in the same polished flow.
            </Text>
            <Text color='#64748b' fontSize={{ base: '15px', md: '18px' }} mb='0'>
              Review the full order and proceed with a cleaner handoff to payment.
            </Text>
          </Box>

          <Button
            bg='white'
            color='#0f172a'
            border='1px solid'
            borderColor='rgba(148, 163, 184, 0.22)'
            borderRadius='18px'
            _hover={{ bg: '#f8fafc' }}
            onClick={() => navigate(-1)}
          >
            Back
          </Button>
        </Flex>
      </Box>

      <Grid templateColumns={{ base: '1fr', xl: '1.1fr 0.9fr' }} gap='24px' className='payment-grid'>
        <Box className='payment-card' p={{ base: '18px', md: '24px' }}>
          <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='8px'>
            Items
          </Text>
          <Text fontSize={{ base: '28px', md: '34px' }} fontWeight='700' mb='18px'>
            Order details
          </Text>

          <Flex direction='column' gap='14px'>
            {addedCartProducts &&
              addedCartProducts.map((product, index) => (
                <OrderDetail key={index} product={product} />
              ))}
          </Flex>
        </Box>

        <Box className='payment-card' p={{ base: '18px', md: '24px' }}>
          <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='8px'>
            Total
          </Text>
          <Text fontSize={{ base: '28px', md: '34px' }} fontWeight='700' mb='8px'>
            ${totalAmount?.toFixed(2)}
          </Text>
          <Text color='#64748b' mb='20px'>
            Payment method: {paymentMethod || 'Not selected'}
          </Text>

          <Button
            w='100%'
            bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
            color='white'
            borderRadius='18px'
            h='54px'
            _hover={{ backgroundColor: '#1d4ed8' }}
            boxShadow='0 18px 36px rgba(37, 99, 235, 0.22)'
            onClick={handlePayNow}
            isLoading={processingPayment}
          >
            Pay now
          </Button>
        </Box>
      </Grid>
    </Box>
  );
};

export default PaymentPage;
