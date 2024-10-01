import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Flex,
  Icon,
  Image,
  Text,
} from '@chakra-ui/react';
import React, { useContext, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { ProductContext } from '../context/ProductContext';
import { UserContext } from '../context/UserContext';
import { FcCheckmark } from 'react-icons/fc';

const CheckoutSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderData } = useContext(ProductContext);
  const totalAmount = parseFloat(localStorage.getItem('totalAmount'));
  const { user } = useContext(UserContext);

  useEffect(() => {
    if (location.search.includes('success')) {
      navigate('/checkout');
    }

    if (location.search.includes('canceled')) {
      navigate('/profile');
    }
  }, [location.search, navigate]);

  return (
    <Box bg='#f3f3f3' p={{ base: '20px', md: '40px' }}>
      <Flex
        justifyContent='center'
        alignItems='center'
        gap='4px'
        flexWrap='wrap'
        mb='20px'
      >
        <Icon
          as={FcCheckmark}
          w={{ base: '40px', md: '32px' }}
          h={{ base: '40px', md: '32px' }}
        />

        <Text
          fontSize={{ base: '28px', md: '32px' }}
          fontWeight='300'
          mb='0'
          textAlign={{ base: 'center', md: 'left' }}
        >
          Thank you! Your order has been placed.
        </Text>
      </Flex>

      <Flex
        alignItems={{ base: 'normal', lg: 'center' }}
        mx={{ base: '0', md: '40px' }}
        gap='20px'
        flexDir={{ base: 'column', lg: 'row' }}
      >
        <Box flex='1'>
          <Box>
            <Flex gap='4px' fontWeight='600' fontSize='18px'>
              <Text mb='8px'>Your order # is:</Text>
              <Text mb='8px'>fdsfkj34353klmc3</Text>
            </Flex>

            <Text>
              An email receipt including the details about your order has been
              sent to your email address.
            </Text>
          </Box>

          <Box>
            <Text mb='8px' fontWeight='600' fontSize='18px'>
              This order will be shipped to:
            </Text>

            <Text mb='0'>
              {user?.firstname} {user?.lastname}
            </Text>
            <Text mb='0'>+91 {user?.contact}</Text>
            <Text mb='0'>{user?.address[0]?.street},</Text>
            <Text mb='0'>
              {user?.address[0]?.landmark}, {user?.address[0]?.area},
            </Text>
            <Text mb='0'>
              {user?.address[0]?.city}, {user?.address[0]?.state},{' '}
              {user?.address[0]?.country}, {user?.address[0]?.pincode}.
            </Text>
          </Box>

          <Box>
            <Text mb='8px' fontWeight='600' fontSize='18px'>
              Payment method:
            </Text>
            <Text>Card</Text>
          </Box>
        </Box>

        <Box flex='1'>
          <Card>
            <CardHeader pb='0' fontWeight='500' fontSize='20px'>
              Order Summary
            </CardHeader>

            <CardBody>
              <Divider mt='0' />

              {orderData?.map((product, index) => (
                <Flex justifyContent='space-between' key={index}>
                  <Flex gap='4px' alignItems='center'>
                    <Image src={product.thumbnail} w='60px' />

                    <Box>
                      <Text
                        mb='0'
                        noOfLines='2'
                        maxW={{
                          base: '160px',
                          md: '380px',
                          lg: '250px',
                          xl: '100%',
                        }}
                      >
                        {product.title}
                      </Text>
                      <Text mb='0'>Qty: {product.productCount}</Text>
                    </Box>
                  </Flex>

                  <Text>
                    ${' '}
                    {(
                      product.price -
                      (
                        (product.discountPercentage * product.price) /
                        100
                      ).toFixed(2)
                    ).toFixed(2)}
                  </Text>
                </Flex>
              ))}

              <Divider />

              <Flex gap='4px' justifyContent='space-between'>
                <Text mb='8px'>Subtotal</Text>
                <Text mb='8px'>$ {totalAmount.toFixed(2)}</Text>
              </Flex>

              <Flex gap='4px' justifyContent='space-between'>
                <Text mb='8px'>Shipping</Text>
                <Text mb='8px'>$ 0.00</Text>
              </Flex>

              <Flex gap='4px' justifyContent='space-between'>
                <Text mb='8px'>Tax</Text>
                <Text mb='8px'>$ 5.00</Text>
              </Flex>

              <Flex gap='4px' justifyContent='space-between' fontWeight='500'>
                <Text mb='8px' fontSize='20px'>
                  Grand Total:
                </Text>
                <Text mb='8px'>$ {(totalAmount + 0 + 5).toFixed(2)}</Text>
              </Flex>
            </CardBody>
          </Card>

          <Button
            mt='12px'
            bg='black'
            color='whitesmoke'
            letterSpacing='2px'
            borderRadius='0'
            _hover={{ backgroundColor: '#463f3f' }}
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </Button>
        </Box>
      </Flex>
    </Box>
  );
};

export default CheckoutSuccess;
