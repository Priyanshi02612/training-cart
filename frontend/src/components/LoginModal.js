import {
  Button,
  Flex,
  Modal,
  ModalBody,
  ModalContent,
  ModalOverlay,
  Text,
} from '@chakra-ui/react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router';

const LoginModal = ({ loginModal, setLoginModal, setAdding }) => {
  const navigate = useNavigate();
  const [navigating, setNavigating] = useState(false);

  return (
    <Modal isOpen={loginModal} onClose={setLoginModal} isCentered className='auth-modal'>
      <ModalOverlay bg='blackAlpha.300' backdropFilter='blur(8px)' />

      <ModalContent>
        <ModalBody
          display='flex'
          flexDir='column'
          gap='14px'
          p='32px !important'
          bg='linear-gradient(180deg, rgba(255,255,255,0.98), rgba(239,246,255,0.96))'
        >
          <Text
            fontSize='12px'
            textTransform='uppercase'
            letterSpacing='0.08em'
            color='#2563eb'
            fontWeight='800'
            mb='0'
          >
            Account required
          </Text>

          <Text fontSize='24px' fontWeight='700' textAlign='center' mb='0'>
            Log in to start collecting your favorite products.
          </Text>

          <Text textAlign='center' color='#64748b' mb='0'>
            Sign in to save items, build your wishlist, and continue with checkout.
          </Text>

          <Flex gap='12px' w='100%' mt='6px'>
            <Button
              flex='1'
              bg='white'
              color='#0f172a'
              border='1px solid'
              borderColor='rgba(148, 163, 184, 0.22)'
              borderRadius='16px'
              _hover={{ backgroundColor: '#f8fafc' }}
              onClick={() => {
                setLoginModal(false);
                setAdding(false);
              }}
            >
              Cancel
            </Button>

            <Button
              flex='1'
              bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
              color='white'
              borderRadius='16px'
              _hover={{ backgroundColor: '#1d4ed8' }}
              isLoading={navigating}
              onClick={() => {
                setNavigating(true);

                setTimeout(() => {
                  navigate('/login');
                  setNavigating(false);
                }, [1000]);
              }}
            >
              Login
            </Button>
          </Flex>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default LoginModal;
