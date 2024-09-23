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
    <Modal isOpen={loginModal} onClose={setLoginModal} isCentered>
      <ModalOverlay />

      <ModalContent>
        <ModalBody
          className='arsenal-sc'
          display='flex'
          alignItems='center'
          justifyContent='center'
          flexDir='column'
          gap='40px'
          p='32px 60px !important'
          bg='#f3f3f3'
          borderRadius='20px'
          boxShadow='lg'
        >
          <Text fontSize='20px' fontWeight='600' textAlign='center'>
            You need to be logged in to add products to your cart.
          </Text>

          <Flex gap='20px'>
            <Button
              flex='1'
              border='none'
              bg='black'
              color='whitesmoke'
              letterSpacing='2px'
              borderRadius='0'
              _hover={{ backgroundColor: '#463f3f' }}
              onClick={() => {
                setLoginModal(false);
                setAdding(false);
              }}
            >
              Cancle
            </Button>

            <Button
              flex='1'
              border='none'
              bg='black'
              color='whitesmoke'
              letterSpacing='2px'
              borderRadius='0'
              _hover={{ backgroundColor: '#463f3f' }}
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
