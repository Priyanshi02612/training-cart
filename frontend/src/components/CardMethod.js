import React, { useContext, useState } from 'react';
import visaImage from '../assets/visa.png';
import cvvImage from '../assets/cvv.png';
import { ProductContext } from '../context/ProductContext';
import { PaymentContext } from '../context/PaymentContext';
import { useCreditCardValidator } from 'react-creditcard-validator';
import { Box, Button, Flex, Image, Input, Text } from '@chakra-ui/react';

const CardMethod = () => {
  const [cardDetails, setCardDetails] = useState({
    cardHolderName: '',
    cardNumber: 0,
    cardExpiredOn: '00/00',
    cardCvv: 0,
  });

  const { showToast } = useContext(ProductContext);
  const { setIsSubmitted } = useContext(PaymentContext);

  function expDateValidate(month, year) {
    if (year > 2035) {
      return 'Expiry Date Year cannot be greater than 2035';
    }
    return;
  }

  const {
    getCardNumberProps,
    getCVCProps,
    getExpiryDateProps,
    meta: { erroredInputs },
  } = useCreditCardValidator({ expiryDateValidator: expDateValidate });

  const handleCardPayment = () => {
    if (cardDetails.cardHolderName === '') {
      showToast('Card holder name is required', 'error');
      setIsSubmitted(false);
    } else if (cardDetails.cardNumber === 0) {
      showToast('Card number is required.', 'error');
      setIsSubmitted(false);
    } else if (erroredInputs.cardNumber && erroredInputs.cardNumber) {
      showToast('Card number is invalid.', 'error');
      setIsSubmitted(false);
    } else {
      setIsSubmitted(true);
      showToast('Card details saved.', 'success');
    }
  };

  return (
    <Box className='payment-method-card' p='20px'>
      <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='8px'>
        Credit / Debit
      </Text>

      <Text fontWeight='700' fontSize='20px' mb='6px'>
        Pay with your card
      </Text>

      <Text color='#64748b' mb='18px'>
        Enter your card details securely and save them before placing the order.
      </Text>

      <Box mb='14px'>
        <Text mb='8px' fontWeight='700'>Card holder name</Text>
        <Input
          type='text'
          className='checkout-input'
          placeholder='Name on card'
          onChange={(e) =>
            setCardDetails({ ...cardDetails, cardHolderName: e.target.value })
          }
        />
      </Box>

      <Box mb='14px'>
        <Text mb='8px' fontWeight='700'>Card number</Text>
        <Flex gap='10px' alignItems='center'>
          <Input
            {...getCardNumberProps()}
            type='text'
            className='checkout-input'
            placeholder='1234 1234 1234 1234'
            onChange={(e) =>
              setCardDetails({ ...cardDetails, cardNumber: e.target.value })
            }
          />
          <Image
            src={visaImage}
            alt='visa card'
            w='58px'
            h='44px'
            objectFit='contain'
            borderRadius='12px'
            bg='white'
            p='6px'
            border='1px solid rgba(148, 163, 184, 0.18)'
          />
        </Flex>
      </Box>

      <Flex gap='12px' flexDir={{ base: 'column', md: 'row' }} mb='14px'>
        <Box flex='1'>
          <Text mb='8px' fontWeight='700'>Expiry date</Text>
          <Input
            {...getExpiryDateProps()}
            type='text'
            className='checkout-input'
            placeholder='MM/YY'
            onChange={(e) =>
              setCardDetails({ ...cardDetails, cardExpiredOn: e.target.value })
            }
          />
        </Box>

        <Box flex='1'>
          <Text mb='8px' fontWeight='700'>CVV</Text>
          <Flex gap='10px' alignItems='center'>
            <Input
              {...getCVCProps()}
              type='text'
              className='checkout-input'
              placeholder='CVV'
              onChange={(e) =>
                setCardDetails({ ...cardDetails, cardCvv: e.target.value })
              }
            />
            <Image
              src={cvvImage}
              alt='cvv card'
              w='58px'
              h='44px'
              objectFit='contain'
              borderRadius='12px'
              bg='white'
              p='6px'
              border='1px solid rgba(148, 163, 184, 0.18)'
            />
          </Flex>
        </Box>
      </Flex>

      <Button
        bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
        color='white'
        borderRadius='16px'
        _hover={{ backgroundColor: '#1d4ed8' }}
        onClick={handleCardPayment}
        w={{ base: '100%', md: '220px' }}
      >
        Save card details
      </Button>
    </Box>
  );
};

export default CardMethod;
