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
import { FcGoogle } from 'react-icons/fc';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router';
import PasswordModal from '../components/PasswordModal';
import { googleLogin, login } from '../services/auth.service';
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [passwordModal, setPasswordModal] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [loginingUser, setLoginingUser] = useState(false);
  const [logining, setLogining] = useState(false);

  const navigate = useNavigate();
  const toast = useToast();

  const handleLoginUser = async () => {
    try {
      setLoginingUser(true);

      const { email, password } = loginData;

      if (!email || !password) {
        return toast({
          title: 'Please fill all fields!',
          status: 'error',
          isClosable: true,
          duration: 2000,
        });
      }

      if (password.length < 6) {
        return toast({
          title: 'Password must be at least 6 characters!',
          status: 'warning',
          isClosable: true,
          duration: 2000,
        });
      }

      const response = await login(loginData);

      localStorage.setItem('token', response.token);
      localStorage.setItem('userId', response.data._id);

      setLoginData({ email: '', password: '' });
      toast({
        title: response.message,
        status: 'success',
        isClosable: true,
        duration: 2000,
      });

      navigate('/');
    } catch (error) {
      console.log(error);
    } finally {
      setLoginingUser(false);
    }
  };

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (res) => {
      try {
        setLogining(true);
        const response = await axios.get(
          'https://www.googleapis.com/oauth2/v3/userinfo',
          {
            headers: {
              Authorization: `Bearer ${res.access_token}`,
            },
          }
        );

        const userData = await googleLogin(response.data);
        localStorage.setItem('token', userData.token);
        localStorage.setItem('userId', userData.data._id);

        toast({
          title: userData.message,
          status: 'success',
          duration: 2000,
          isClosable: true,
        });

        navigate('/');
      } catch (error) {
        toast({
          title: error.response.data.error,
          status: 'error',
          duration: 2000,
          isClosable: true,
        });
      } finally {
        setLogining(false);
      }
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleLoginUser();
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
          Login to SwiftCart
        </Text>

        <Box textAlign='center'>
          <Button
            variant='outline'
            leftIcon={<FcGoogle style={{ width: '24px', height: '24px' }} />}
            isLoading={logining}
            onClick={handleGoogleLogin}
          >
            Sign up With Google
          </Button>

          <Flex
            alignItems='center'
            justifyContent='center'
            gap='12px'
            mt='12px'
          >
            <hr style={{ width: '100px' }} />

            <Text textAlign='center' mb='0' color='gray'>
              OR
            </Text>

            <hr style={{ width: '100px' }} />
          </Flex>

          <FormControl>
            <FormLabel>Email:</FormLabel>

            <Input
              type='text'
              placeholder='Enter your email'
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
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
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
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

            <FormHelperText
              textAlign='end'
              cursor='pointer'
              onClick={() => setPasswordModal(true)}
            >
              Forgot password?
            </FormHelperText>
          </FormControl>

          <PasswordModal
            passwordModal={passwordModal}
            setPasswordModal={setPasswordModal}
          />

          <Button
            mt='20px'
            bg='black'
            color='whitesmoke'
            letterSpacing='2px'
            _hover={{ backgroundColor: '#463f3f' }}
            borderRadius='0'
            isLoading={loginingUser}
            onClick={handleLoginUser}
          >
            Login
          </Button>

          <Flex alignItems='center' justifyContent='center' gap='8px' mt='12px'>
            <Text>New to SwiftCart?</Text>

            <Text
              fontWeight='500'
              color='#6d6d6d'
              _hover={{ color: 'black' }}
              cursor='pointer'
              onClick={() => navigate('/register')}
            >
              Register Now
            </Text>
          </Flex>
        </Box>
      </Flex>
    </Flex>
  );
};

export default LoginPage;
