import {
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  Icon,
  Image,
  Text,
} from '@chakra-ui/react';
import React, { useContext, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { ProductContext } from '../context/ProductContext';
import { UserContext } from '../context/UserContext';
import { FcCheckmark } from 'react-icons/fc';
import { LuArrowRight, LuPackageCheck, LuTruck } from 'react-icons/lu';

const CheckoutSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderData } = useContext(ProductContext);
  const totalAmount = parseFloat(localStorage.getItem('totalAmount')) || 0;
  const { user } = useContext(UserContext);

  const products = useMemo(() => {
    const savedOrderData = localStorage.getItem('orderData');
    if (orderData?.length) return orderData;
    if (savedOrderData) {
      try {
        return JSON.parse(savedOrderData);
      } catch (error) {
        return [];
      }
    }
    return [];
  }, [orderData]);

  const paymentMethod = localStorage.getItem('payment-method') || 'Saved payment method';
  const orderReference = useMemo(() => {
    if (!products.length) return 'SWFT-ORDER';
    const basis = `${products[0]?._id || products[0]?.title || 'SWFT'}${Math.round(
      totalAmount * 100
    )}`;
    return `SWFT-${basis.toString().replace(/[^a-zA-Z0-9]/g, '').slice(0, 12).toUpperCase()}`;
  }, [products, totalAmount]);

  useEffect(() => {
    if (location.search.includes('success')) {
      navigate('/checkout');
    }

    if (location.search.includes('canceled')) {
      navigate('/profile');
    }
  }, [location.search, navigate]);

  return (
    <Box className='success-shell startup-fade'>
      <Box className='hero-panel' p={{ base: '24px', md: '32px', xl: '40px' }} mb='24px'>
        <Flex
          justifyContent='space-between'
          alignItems={{ base: 'flex-start', md: 'center' }}
          flexDir={{ base: 'column', md: 'row' }}
          gap='16px'
        >
          <Box maxW='760px'>
            <Badge
              bg='rgba(15, 159, 110, 0.12)'
              color='#0f9f6e'
              borderRadius='999px'
              px='12px'
              py='6px'
              textTransform='none'
              mb='14px'
            >
              Order confirmed
            </Badge>

            <Flex alignItems='center' gap='10px' mb='10px' flexWrap='wrap'>
              <Icon as={FcCheckmark} w='36px' h='36px' />
              <Text as='h1' fontSize={{ base: '32px', lg: '48px' }} fontWeight='700' mb='0'>
                Your order has been placed successfully.
              </Text>
            </Flex>

            <Text color='#64748b' fontSize={{ base: '15px', md: '18px' }} mb='0'>
              Everything is confirmed. You can review shipping details, saved items,
              and your payment summary below.
            </Text>
          </Box>

          <Box className='startup-pill'>Reference: {orderReference}</Box>
        </Flex>
      </Box>

      <Flex gap='24px' flexDir={{ base: 'column', xl: 'row' }}>
        <Box flex='1' className='success-card' p={{ base: '18px', md: '24px', xl: '28px' }}>
          <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='8px'>
            Next steps
          </Text>
          <Text fontSize={{ base: '28px', md: '34px' }} fontWeight='700' mb='8px'>
            What happens now
          </Text>
          <Text color='#64748b' mb='22px'>
            We have your order details and the experience is ready for fulfillment and follow-up.
          </Text>

          <Flex direction='column' gap='14px'>
            <Flex
              gap='12px'
              alignItems='flex-start'
              p='16px'
              borderRadius='20px'
              bg='rgba(248,250,252,0.92)'
              border='1px solid rgba(148, 163, 184, 0.18)'
            >
              <Icon as={LuPackageCheck} color='#2563eb' w='20px' h='20px' mt='2px' />
              <Box>
                <Text mb='4px' fontWeight='700'>Order saved</Text>
                <Text mb='0' color='#64748b'>
                  Your items and order summary have been recorded successfully.
                </Text>
              </Box>
            </Flex>

            <Flex
              gap='12px'
              alignItems='flex-start'
              p='16px'
              borderRadius='20px'
              bg='rgba(248,250,252,0.92)'
              border='1px solid rgba(148, 163, 184, 0.18)'
            >
              <Icon as={LuTruck} color='#2563eb' w='20px' h='20px' mt='2px' />
              <Box>
                <Text mb='4px' fontWeight='700'>Shipping destination confirmed</Text>
                <Text mb='0' color='#64748b'>
                  Delivery details are locked in for the address listed below.
                </Text>
              </Box>
            </Flex>
          </Flex>

          <Box mt='24px'>
            <Text fontSize='20px' fontWeight='700' mb='10px'>
              Shipping details
            </Text>

            <Box
              p='18px'
              borderRadius='22px'
              bg='rgba(248,250,252,0.92)'
              border='1px solid rgba(148, 163, 184, 0.18)'
            >
              <Text mb='2px' fontWeight='700'>
                {user?.firstname} {user?.lastname}
              </Text>
              <Text mb='2px' color='#64748b'>
                +91 {user?.contact || 'N/A'}
              </Text>
              <Text mb='0' color='#64748b' lineHeight='1.8'>
                {user?.address?.[0]
                  ? `${user.address[0].street}, ${user.address[0].landmark}, ${user.address[0].area}, ${user.address[0].city}, ${user.address[0].state}, ${user.address[0].country}, ${user.address[0].pincode}.`
                  : 'No address was found for this order.'}
              </Text>
            </Box>
          </Box>

          <Box mt='24px'>
            <Text fontSize='20px' fontWeight='700' mb='10px'>
              Payment method
            </Text>
            <Box
              p='16px'
              borderRadius='20px'
              bg='rgba(248,250,252,0.92)'
              border='1px solid rgba(148, 163, 184, 0.18)'
            >
              <Text mb='0' textTransform='capitalize' color='#475569' fontWeight='700'>
                {paymentMethod.replace('-', ' ')}
              </Text>
            </Box>
          </Box>
        </Box>

        <Box w={{ base: '100%', xl: '420px' }} className='success-card' p={{ base: '18px', md: '24px' }}>
          <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='8px'>
            Summary
          </Text>
          <Text fontSize={{ base: '28px', md: '34px' }} fontWeight='700' mb='8px'>
            Order summary
          </Text>

          <Flex direction='column' gap='14px' mt='18px'>
            {products?.map((product, index) => (
              <Flex
                key={index}
                gap='12px'
                alignItems='center'
                p='14px'
                borderRadius='20px'
                bg='rgba(248,250,252,0.92)'
                border='1px solid rgba(148, 163, 184, 0.18)'
              >
                <Image
                  src={product.thumbnail}
                  w='64px'
                  h='64px'
                  borderRadius='16px'
                  objectFit='cover'
                  bg='white'
                />

                <Box flex='1'>
                  <Text mb='2px' noOfLines={2} fontWeight='700'>
                    {product.title}
                  </Text>
                  <Text mb='0' color='#64748b'>
                    Qty: {product.productCount}
                  </Text>
                </Box>

                <Text mb='0' fontWeight='700'>
                  $
                  {(
                    product.price -
                    ((product.discountPercentage * product.price) / 100).toFixed(2)
                  ).toFixed(2)}
                </Text>
              </Flex>
            ))}
          </Flex>

          <Divider my='18px' borderColor='rgba(148, 163, 184, 0.18)' />

          <Flex justifyContent='space-between' mb='10px'>
            <Text mb='0' color='#64748b'>Subtotal</Text>
            <Text mb='0' fontWeight='700'>${totalAmount.toFixed(2)}</Text>
          </Flex>

          <Flex justifyContent='space-between' mb='10px'>
            <Text mb='0' color='#64748b'>Shipping</Text>
            <Text mb='0' fontWeight='700'>$0.00</Text>
          </Flex>

          <Flex justifyContent='space-between' mb='14px'>
            <Text mb='0' color='#64748b'>Tax</Text>
            <Text mb='0' fontWeight='700'>$5.00</Text>
          </Flex>

          <Divider my='18px' borderColor='rgba(148, 163, 184, 0.18)' />

          <Flex justifyContent='space-between' alignItems='center'>
            <Text mb='0' fontWeight='700' fontSize='20px'>
              Grand total
            </Text>
            <Text mb='0' fontWeight='800' fontSize='24px'>
              ${(totalAmount + 5).toFixed(2)}
            </Text>
          </Flex>

          <Button
            mt='20px'
            w='100%'
            bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
            color='white'
            borderRadius='18px'
            _hover={{ backgroundColor: '#1d4ed8' }}
            boxShadow='0 18px 36px rgba(37, 99, 235, 0.22)'
            rightIcon={<LuArrowRight />}
            onClick={() => navigate('/')}
          >
            Continue shopping
          </Button>
        </Box>
      </Flex>
    </Box>
  );
};

export default CheckoutSuccess;
