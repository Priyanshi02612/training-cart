import React, { useContext, useEffect, useState } from 'react';
import bhimImage from '../assets/bhim.webp';
import phonepeImage from '../assets/PhonePe.png';
import gpayImage from '../assets/GPay.png';
import paytmImage from '../assets/paytm.webp';
import {
  Box,
  Button,
  Flex,
  Image,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
  useDisclosure,
} from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import { PaymentContext } from '../context/PaymentContext';

const upiApps = [
  {
    name: 'bhim',
    image: bhimImage,
    steps: [
      { id: 1, step: 'Log in to your account using your app password.' },
      {
        id: 2,
        step: 'Open profile settings to view your UPI ID and QR code.',
      },
    ],
  },
  {
    name: 'phonepe',
    image: phonepeImage,
    steps: [
      { id: 1, step: 'Open the PhonePe app.' },
      { id: 2, step: 'Tap your profile picture in the top left.' },
      { id: 3, step: 'Open the linked bank account section.' },
      { id: 4, step: 'Your UPI IDs will be listed there.' },
    ],
  },
  {
    name: 'gpay',
    image: gpayImage,
    steps: [
      { id: 1, step: 'Open Google Pay.' },
      { id: 2, step: 'Tap your name on the top left.' },
      { id: 3, step: 'Your UPI ID appears below your email.' },
    ],
  },
  {
    name: 'paytm',
    image: paytmImage,
    steps: [
      { id: 1, step: 'Open the Paytm app.' },
      { id: 2, step: 'Tap the profile picture from the top left.' },
      { id: 3, step: 'Your UPI ID appears below your profile details.' },
    ],
  },
];

const UPIMethod = () => {
  const [upiApp, setUpiApp] = useState(
    JSON.parse(localStorage.getItem('upi-app')) || ''
  );
  const { usersUpiId, setUsersUpiId, setIsSubmitted } =
    useContext(PaymentContext);
  const { showToast } = useContext(ProductContext);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleUpiPayment = () => {
    const regex = /(@sbi|@icici|@axis|@hdfcbank|@ybl)/;
    const regexOfPaytm = /(@paytm)/;
    const regexOfGPay = /(@oksbi|@okicici|@okhdfcbank|@okaxis)/;

    if (upiApp.name === 'bhim' && regex.test(usersUpiId)) {
      localStorage.setItem('upi-id', usersUpiId);
      setIsSubmitted(true);
      showToast('UPI details saved.', 'success');
    } else if (upiApp.name === 'phonepe' && regex.test(usersUpiId)) {
      localStorage.setItem('upi-id', usersUpiId);
      setIsSubmitted(true);
      showToast('UPI details saved.', 'success');
    } else if (upiApp.name === 'paytm' && regexOfPaytm.test(usersUpiId)) {
      localStorage.setItem('upi-id', usersUpiId);
      setIsSubmitted(true);
      showToast('UPI details saved.', 'success');
    } else if (upiApp.name === 'gpay' && regexOfGPay.test(usersUpiId)) {
      localStorage.setItem('upi-id', usersUpiId);
      setIsSubmitted(true);
      showToast('UPI details saved.', 'success');
    } else {
      showToast('Please enter a valid UPI ID.', 'error');
    }
  };

  useEffect(() => {
    localStorage.setItem('upi-app', JSON.stringify(upiApp));
  }, [upiApp]);

  return (
    <Box className='payment-method-card' p='20px'>
      <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='8px'>
        UPI / BHIM
      </Text>

      <Text fontWeight='700' fontSize='20px' mb='6px'>
        Pay with your UPI app
      </Text>

      <Text color='#64748b' mb='18px'>
        Choose your preferred app, enter your UPI ID, and verify it before placing the order.
      </Text>

      <Text mb='10px' fontWeight='700'>Select your UPI app</Text>
      <Flex gap='10px' wrap='wrap' mb='20px'>
        {upiApps.map((app, index) => (
          <Box
            key={index}
            p='12px'
            borderRadius='18px'
            bg={upiApp.name === app.name ? 'rgba(37, 99, 235, 0.12)' : 'rgba(248,250,252,0.9)'}
            border='1px solid'
            borderColor={upiApp.name === app.name ? '#93c5fd' : 'rgba(148, 163, 184, 0.18)'}
            cursor='pointer'
            onClick={() => setUpiApp(app)}
          >
            <Image className='app-image' src={app.image} alt={app.name} boxSize='56px' objectFit='contain' />
          </Box>
        ))}
      </Flex>

      <Text mb='8px' fontWeight='700'>Enter your UPI ID</Text>
      <Input
        type='text'
        className='checkout-input'
        placeholder='name@bank'
        value={usersUpiId}
        onChange={(e) => setUsersUpiId(e.target.value)}
      />

      {upiApp && (
        <Button
          mt='10px'
          variant='link'
          color='#2563eb'
          fontWeight='700'
          onClick={onOpen}
        >
          How to find UPI ID?
        </Button>
      )}

      <Button
        mt='18px'
        bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
        color='white'
        borderRadius='16px'
        _hover={{ backgroundColor: '#1d4ed8' }}
        onClick={handleUpiPayment}
        w={{ base: '100%', md: '220px' }}
      >
        Save UPI details
      </Button>

      <Text mt='16px' color='#64748b'>
        <Link
          to='https://groww.in/blog/how-to-transfer-money-through-upi'
          target='_blank'
        >
          How to pay using UPI?
        </Link>
      </Text>

      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay bg='blackAlpha.300' backdropFilter='blur(6px)' />
        <ModalContent borderRadius='24px'>
          <ModalHeader>Where can I find my UPI ID?</ModalHeader>
          <ModalBody pb='24px'>
            {upiApp && (
              <>
                <Image
                  src={upiApp.image}
                  alt={upiApp.name}
                  boxSize='80px'
                  objectFit='contain'
                  mb='14px'
                />
                <Box as='ol' pl='18px'>
                  {upiApp.steps.map((app, index) => (
                    <Text as='li' key={index} mb='8px' color='#475569'>
                      {app.step}
                    </Text>
                  ))}
                </Box>
              </>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default UPIMethod;
