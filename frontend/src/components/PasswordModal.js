import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormHelperText,
  FormLabel,
  Image,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  useToast,
} from '@chakra-ui/react';
import React, { useState } from 'react';
import logo from '../assets/logo_2.png';

const PasswordModal = ({ passwordModal, setPasswordModal }) => {
  const [showPasswords, setShowPasswords] = useState(false);
  const [data, setData] = useState({
    email: '',
    newPassword: '',
    repeatPassword: '',
  });

  const toast = useToast();

  const handleUpdatePassword = () => {
    const { email, newPassword, repeatPassword } = data;

    if (!email || !newPassword || !repeatPassword) {
      return toast({
        title: 'Please all the fields!',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    }

    if (newPassword.length < 6) {
      return toast({
        title: 'Password must be at least 6 characters long!',
        status: 'warning',
        duration: 2000,
        isClosable: true,
      });
    }

    if (newPassword !== repeatPassword) {
      return toast({
        title: 'Passwords do not match!',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    }

    setPasswordModal(false);
  };

  return (
    <Modal isOpen={passwordModal} onClose={setPasswordModal} isCentered>
      <ModalOverlay />

      <ModalContent>
        <ModalBody p='24px'>
          <Image src={logo} w='18%' h='18%' mx='auto' />

          <ModalHeader textAlign='center' pt='0'>
            Update your password
          </ModalHeader>

          <FormControl>
            <FormLabel>Enter Email:</FormLabel>

            <Input
              type='text'
              placeholder='Enter email'
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
            />
          </FormControl>

          <FormControl>
            <FormLabel mt='12px'>Enter new password:</FormLabel>

            <Input
              type={showPasswords ? 'text' : 'password'}
              placeholder='Enter password'
              value={data.newPassword}
              onChange={(e) =>
                setData({ ...data, newPassword: e.target.value })
              }
            />

            <FormHelperText
              textAlign='start'
              fontSize={{ base: '12px', md: '14px' }}
            >
              Passwords must be at least 6 characters.
            </FormHelperText>
          </FormControl>

          <FormControl>
            <FormLabel mt='12px'>Re-enter new password:</FormLabel>

            <Input
              type={showPasswords ? 'text' : 'password'}
              placeholder='Re-enter password'
              value={data.repeatPassword}
              onChange={(e) =>
                setData({ ...data, repeatPassword: e.target.value })
              }
            />

            <Checkbox onChange={() => setShowPasswords(!showPasswords)}>
              Show passwords!
            </Checkbox>
          </FormControl>

          <Box textAlign='center'>
            <Button
              mt='20px'
              bg='black'
              color='whitesmoke'
              letterSpacing='2px'
              _hover={{ backgroundColor: '#463f3f' }}
              borderRadius='0'
              onClick={handleUpdatePassword}
            >
              Update
            </Button>
          </Box>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default PasswordModal;
