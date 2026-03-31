import React, { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import upiImage from '../assets/upi-icon.webp';
import masterCard from '../assets/mastercard.svg';
import netBanking from '../assets/netbanking.svg';
import cashOn from '../assets/cod.svg';
import OrderDetail from './OrderDetail';
import {
  Badge,
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Grid,
  Image,
  Input,
  Text,
} from '@chakra-ui/react';
import UPIMethod from './UPIMethod';
import CardMethod from './CardMethod';
import { PaymentContext } from '../context/PaymentContext';

const paymentMethods = [
  { type: 'upi', image: upiImage, label: 'UPI' },
  { type: 'card', image: masterCard, label: 'Card' },
  { type: 'net-banking', image: netBanking, label: 'Net Banking' },
  { type: 'cash-on delivery', image: cashOn, label: 'Cash on delivery' },
];

const checkoutFields = [
  { key: 'firstname', label: 'First name' },
  { key: 'lastname', label: 'Last name' },
  { key: 'address1', label: 'Address line 1' },
  { key: 'address2', label: 'Address line 2' },
  { key: 'city', label: 'City' },
  { key: 'state', label: 'State' },
  { key: 'country', label: 'Country' },
  { key: 'pincode', label: 'Pincode', type: 'number' },
];

const UserDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalAmount, addedCartProducts } = location.state;

  const [userDetails, setUserDetails] = useState(
    JSON.parse(localStorage.getItem('user-details')) || {
      firstname: '',
      lastname: '',
      address1: '',
      address2: '',
      city: '',
      state: '',
      country: '',
      pincode: '',
    }
  );

  const { handlePayment, setIsChecked } = useContext(PaymentContext);
  const [paymentMethod, setPaymentMethod] = useState(
    localStorage.getItem('payment-method') || ''
  );

  useEffect(() => {
    localStorage.setItem('payment-method', paymentMethod);
  }, [paymentMethod]);

  return (
    <Box className='checkout-shell startup-fade'>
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
              Checkout workspace
            </Badge>
            <Text as='h1' fontSize={{ base: '32px', lg: '48px' }} fontWeight='700' mb='8px'>
              Confirm delivery details and payment in one polished flow.
            </Text>
            <Text color='#64748b' fontSize={{ base: '15px', md: '18px' }} mb='0'>
              Finish the last step with clearer forms, payment options, and a
              structured order summary.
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

      <Grid templateColumns={{ base: '1fr', xl: '1.05fr 0.95fr' }} gap='24px' className='checkout-grid'>
        <Box className='checkout-card' p={{ base: '18px', md: '24px', xl: '28px' }}>
          <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='8px'>
            Delivery details
          </Text>
          <Text fontSize={{ base: '28px', md: '34px' }} fontWeight='700' mb='8px'>
            Enter your details
          </Text>
          <Text color='#64748b' mb='24px'>
            These details are used to save your order information and delivery preferences.
          </Text>

          <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap='16px'>
            {checkoutFields.map((field) => (
              <FormControl key={field.key}>
                <FormLabel color='#334155' fontWeight='700'>
                  {field.label}
                </FormLabel>
                <Input
                  className='checkout-input'
                  type={field.type || 'text'}
                  value={userDetails[field.key]}
                  onChange={(e) =>
                    setUserDetails({ ...userDetails, [field.key]: e.target.value })
                  }
                />
              </FormControl>
            ))}
          </Grid>

          <Box mt='28px'>
            <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='8px'>
              Payment method
            </Text>
            <Text fontSize='24px' fontWeight='700' mb='8px'>
              Choose how you want to pay
            </Text>

            <Flex gap='12px' wrap='wrap' mt='16px' mb='20px'>
              {paymentMethods.map((method, index) => (
                <Box
                  key={index}
                  p='14px'
                  minW={{ base: '140px', md: '160px' }}
                  borderRadius='20px'
                  bg={paymentMethod === method.type ? 'rgba(37, 99, 235, 0.12)' : 'rgba(248,250,252,0.9)'}
                  border='1px solid'
                  borderColor={paymentMethod === method.type ? '#93c5fd' : 'rgba(148, 163, 184, 0.18)'}
                  cursor='pointer'
                  onClick={() => setPaymentMethod(method.type)}
                >
                  <Image src={method.image} h='36px' objectFit='contain' mb='10px' />
                  <Text mb='0' fontWeight='700'>{method.label}</Text>
                </Box>
              ))}
            </Flex>

            {paymentMethod === 'upi' ? (
              <UPIMethod />
            ) : paymentMethod === 'card' ? (
              <CardMethod />
            ) : paymentMethod === 'net-banking' ? (
              <Box className='payment-method-card' p='20px'>
                <Text fontWeight='700'>Net banking</Text>
                <Text color='#64748b' mb='0'>
                  Net banking UI can be connected here next. The selection is preserved for this checkout flow.
                </Text>
              </Box>
            ) : paymentMethod === 'cash-on delivery' ? (
              <Box className='payment-method-card' p='20px'>
                <Text fontWeight='700'>Cash on delivery</Text>
                <Text color='#64748b' mb='0'>
                  Pay when your order arrives. You can continue with the saved delivery details below.
                </Text>
              </Box>
            ) : null}
          </Box>
        </Box>

        <Box className='checkout-card' p={{ base: '18px', md: '24px' }}>
          <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='8px'>
            Order summary
          </Text>
          <Text fontSize={{ base: '28px', md: '34px' }} fontWeight='700' mb='8px'>
            Review before placing order
          </Text>
          <Text color='#64748b' mb='18px'>
            Double-check your items, total, and terms before you confirm payment.
          </Text>

          <Flex direction='column' gap='14px'>
            {addedCartProducts &&
              addedCartProducts.map((product, index) => (
                <OrderDetail key={index} product={product} />
              ))}
          </Flex>

          <Flex justifyContent='space-between' mt='22px' mb='12px'>
            <Text fontSize='18px' color='#64748b' mb='0'>Amount to pay</Text>
            <Text fontSize='28px' fontWeight='800' mb='0'>
              ${totalAmount.toFixed(2)}
            </Text>
          </Flex>

          <Checkbox
            colorScheme='blue'
            onChange={(e) => setIsChecked(e.target.checked)}
            mt='10px'
          >
            I agree to the terms and conditions.
          </Checkbox>

          <Button
            w='100%'
            mt='18px'
            bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
            color='white'
            borderRadius='18px'
            _hover={{ backgroundColor: '#1d4ed8' }}
            h='54px'
            boxShadow='0 18px 36px rgba(37, 99, 235, 0.22)'
            onClick={() =>
              handlePayment(
                userDetails,
                paymentMethod,
                totalAmount,
                addedCartProducts
              )
            }
          >
            Save & place order
          </Button>
        </Box>
      </Grid>
    </Box>
  );
};

export default UserDetails;
