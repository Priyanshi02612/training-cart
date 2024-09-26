import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Image,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
} from '@chakra-ui/react';
import React, { useState } from 'react';
import logo from '../assets/logo_2.png';
import { forgotPassword } from '../services/auth.service';

const PasswordModal = ({ passwordModal, setPasswordModal, showToast }) => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSendEmail = async () => {
    setSubmitting(true);

    if (!email) {
      showToast('Please enter your email.', 'error');
      setSubmitting(false);
      return;
    }

    try {
      const response = await forgotPassword(email);
      showToast(response.message, 'success');
      setEmail('');
    } catch (error) {
      showToast(error.response.data.error, 'error');
    } finally {
      setSubmitting(false);
      setPasswordModal(false);
    }
  };

  return (
    <Modal isOpen={passwordModal} onClose={setPasswordModal} isCentered>
      <ModalOverlay />

      <ModalContent>
        <ModalBody p='24px'>
          <Image src={logo} w='18%' h='18%' mx='auto' />

          <ModalHeader textAlign='center' pt='0'>
            Forgot your password?
          </ModalHeader>

          <Text textAlign='center' pt='0' fontSize='14px'>
            Enter your email address associated with your account and we'll send
            you a link to reset your password.
          </Text>

          <FormControl>
            <FormLabel>Enter Email:</FormLabel>

            <Input
              type='text'
              placeholder='Enter email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormControl>

          <Box textAlign='center'>
            <Button
              mt='20px'
              bg='black'
              color='whitesmoke'
              letterSpacing='2px'
              _hover={{ backgroundColor: '#463f3f' }}
              borderRadius='0'
              isLoading={submitting}
              onClick={handleSendEmail}
            >
              Submit
            </Button>
          </Box>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default PasswordModal;
