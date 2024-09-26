import {
  Box,
  Button,
  Flex,
  FormControl,
  FormHelperText,
  FormLabel,
  Icon,
  Image,
  Input,
  InputGroup,
  InputRightElement,
  Text,
  useToast,
} from '@chakra-ui/react';
import React, { useState } from 'react';
import logo from '../assets/logo_2.png';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router';
import { register } from '../services/auth.service';  

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [registerData, setRegisterData] = useState({
    email: '',
    contact: '',
    password: '',
  });
  const [registeringUser, setRegisteringUser] = useState(false);
  const navigate = useNavigate();

  const toast = useToast();

  const showToast = (title, status) => {
    toast({
      title: title,
      status: status,
      duration: 3000,
      isClosable: true,
      position: 'bottom',
    });
  };

  const handleRegisterUser = async () => {
    try {
      setRegisteringUser(true);

      const { email, contact, password } = registerData;

      if (!email || !contact || !password) {
        return showToast('Please fill all fields!', 'error');
      }

      if (contact.length !== 10) {
        return showToast(
          'Invalid contact number! Please enter a 10-digit number.',
          'error'
        );
      }

      if (password.length < 6) {
        return showToast(
          'Password must be at least 6 characters long!',
          'waring'
        );
      }

      const response = await register(registerData);

      setRegisterData({ email: '', contact: '', password: '' });
      showToast(response.message, 'success');

      navigate('/login');
    } catch (error) {
      console.log(error);
    } finally {
      setRegisteringUser(false);
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleRegisterUser();
    }
  };

  return (
    <Flex alignItems='center' justifyContent='center' h='100vh'>
      <Flex
        alignItems='center'
        flexDir='column'
        p={{ base: '0', md: '40px' }}
        bg='white'
        boxShadow='lg'
      >
        <Image src={logo} w='25%' h='25%' />

        <Text fontSize={{ base: '24px', md: '32px' }} letterSpacing='1px'>
          Register to SwiftCart
        </Text>

        <Box textAlign='center'>
          <FormControl>
            <FormLabel>Email:</FormLabel>

            <Input
              type='text'
              placeholder='Enter your email'
              value={registerData.email}
              onChange={(e) =>
                setRegisterData({ ...registerData, email: e.target.value })
              }
              onKeyDown={(event) => handleKeyPress(event)}
            />
          </FormControl>

          <FormControl>
            <FormLabel mt='12px'>Contact:</FormLabel>

            <Input
              type='text'
              placeholder='Enter your contact'
              value={registerData.contact}
              onChange={(e) =>
                setRegisterData({ ...registerData, contact: e.target.value })
              }
              onKeyDown={(event) => handleKeyPress(event)}
            />
          </FormControl>

          <FormControl>
            <FormLabel mt='12px'>Password:</FormLabel>

            <InputGroup>
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder='Enter your password'
                value={registerData.password}
                onChange={(e) =>
                  setRegisterData({ ...registerData, password: e.target.value })
                }
                onKeyDown={(event) => handleKeyPress(event)}
              />

              <InputRightElement>
                <Icon
                  as={showPassword ? FaEye : FaEyeSlash}
                  cursor='pointer'
                  onClick={() => setShowPassword(!showPassword)}
                />
              </InputRightElement>
            </InputGroup>

            <FormHelperText fontSize={{ base: '12px', md: '14px' }}>
              Passwords must be at least 6 characters.
            </FormHelperText>
          </FormControl>

          <Button
            mt='20px'
            bg='black'
            color='whitesmoke'
            letterSpacing='2px'
            _hover={{ backgroundColor: '#463f3f' }}
            borderRadius='0'
            isLoading={registeringUser}
            onClick={handleRegisterUser}
          >
            Register
          </Button>

          <Flex alignItems='center' justifyContent='center' gap='8px' mt='12px'>
            <Text>Already have an account?</Text>

            <Text
              fontWeight='500'
              color='#6d6d6d'
              _hover={{ color: 'black' }}
              cursor='pointer'
              onClick={() => navigate('/login')}
            >
              Login Here
            </Text>
          </Flex>
        </Box>
      </Flex>
    </Flex>
  );
};

export default RegisterPage;
