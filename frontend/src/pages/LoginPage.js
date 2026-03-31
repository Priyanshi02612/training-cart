import {
  Badge,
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
  Stack,
  Text,
  useToast,
} from '@chakra-ui/react';
import React, { useState } from 'react';
import logo from '../assets/logo_2.png';
import { FcGoogle } from 'react-icons/fc';
import { FaArrowRight, FaCheckCircle, FaEye, FaEyeSlash } from 'react-icons/fa';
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

  const showToast = (title, status) => {
    toast({
      title,
      status,
      duration: 3000,
      isClosable: true,
      position: 'bottom',
    });
  };

  const handleLoginUser = async () => {
    try {
      setLoginingUser(true);

      const { email, password } = loginData;

      if (!email || !password) {
        return showToast('Please fill all the fields!', 'error');
      }

      if (password.length < 6) {
        return showToast(
          'Password must be at least 6 characters long!',
          'warning'
        );
      }

      const response = await login(loginData);

      localStorage.setItem('token', response.token);
      localStorage.setItem('userId', response.data._id);

      setLoginData({ email: '', password: '' });
      showToast(response.message, 'success');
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

        showToast(userData.message, 'success');
        navigate('/');
      } catch (error) {
        showToast(error.response.data.error, 'error');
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
    <Flex className='auth-shell startup-fade' alignItems='center' justifyContent='center'>
      <Box className='auth-frame'>
        <Flex className='auth-showcase' flexDir='column' justifyContent='space-between' gap='24px'>
          <Box>
            <Badge
              bg='rgba(255,255,255,0.14)'
              color='white'
              borderRadius='999px'
              px='12px'
              py='6px'
              textTransform='none'
              mb='18px'
            >
              SwiftCart access portal
            </Badge>
            <Text
              as='h1'
              fontSize={{ base: '34px', md: '48px' }}
              lineHeight='1.05'
              fontWeight='700'
              mb='12px'
            >
              Welcome back to your smarter storefront.
            </Text>
            <Text fontSize={{ base: '15px', md: '18px' }} color='rgba(255,255,255,0.82)' mb='0'>
              Sign in to manage your cart, wishlist, profile, and checkout flow
              inside the refreshed SwiftCart experience.
            </Text>
          </Box>

          <Stack spacing='14px'>
            {[
              'Track orders and manage saved products in one place',
              'Move from discovery to checkout with a cleaner workspace',
              'Secure sign-in with email or Google',
            ].map((item) => (
              <Flex
                key={item}
                alignItems='center'
                gap='12px'
                p='14px 16px'
                borderRadius='20px'
                bg='rgba(255,255,255,0.1)'
                border='1px solid rgba(255,255,255,0.12)'
                backdropFilter='blur(8px)'
              >
                <Icon as={FaCheckCircle} color='#bfdbfe' />
                <Text mb='0' color='white'>
                  {item}
                </Text>
              </Flex>
            ))}
          </Stack>

          <Flex
            alignItems='center'
            gap='14px'
            p='16px'
            borderRadius='22px'
            bg='rgba(15,23,42,0.22)'
            border='1px solid rgba(255,255,255,0.1)'
            w='fit-content'
          >
            <Image src={logo} boxSize='52px' borderRadius='16px' bg='whiteAlpha.250' p='8px' />
            <Box>
              <Text mb='0' fontWeight='700'>
                SwiftCart
              </Text>
              <Text mb='0' color='rgba(255,255,255,0.78)' fontSize='14px'>
                Modern commerce. Cleaner checkout.
              </Text>
            </Box>
          </Flex>
        </Flex>

        <Box className='auth-panel'>
          <Box className='auth-card'>
            <Text color='#2563eb' fontSize='12px' fontWeight='800' textTransform='uppercase' letterSpacing='0.08em' mb='8px'>
              Login
            </Text>
            <Text fontSize={{ base: '28px', md: '36px' }} fontWeight='700' mb='8px'>
              Sign in to SwiftCart
            </Text>
            <Text color='#64748b' mb='24px'>
              Access your account and continue shopping where you left off.
            </Text>

            <Button
              variant='outline'
              leftIcon={<FcGoogle style={{ width: '22px', height: '22px' }} />}
              isLoading={logining}
              onClick={handleGoogleLogin}
              w='100%'
              h='54px'
              borderRadius='18px'
              borderColor='rgba(148, 163, 184, 0.24)'
              bg='white'
              _hover={{ bg: '#f8fafc' }}
            >
              Continue with Google
            </Button>

            <Flex alignItems='center' justifyContent='center' gap='12px' mt='18px' mb='18px'>
              <Box h='1px' bg='rgba(148, 163, 184, 0.28)' flex='1' />
              <Text textAlign='center' mb='0' color='#94a3b8' fontSize='13px' fontWeight='700'>
                OR CONTINUE WITH EMAIL
              </Text>
              <Box h='1px' bg='rgba(148, 163, 184, 0.28)' flex='1' />
            </Flex>

            <Stack spacing='16px'>
              <FormControl>
                <FormLabel color='#334155' fontWeight='700'>
                  Email
                </FormLabel>
                <Input
                  type='text'
                  placeholder='Enter your email'
                  value={loginData.email}
                  className='auth-input'
                  onChange={(e) =>
                    setLoginData({ ...loginData, email: e.target.value })
                  }
                  onKeyDown={handleKeyPress}
                />
              </FormControl>

              <FormControl>
                <FormLabel color='#334155' fontWeight='700'>
                  Password
                </FormLabel>

                <InputGroup>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder='Enter your password'
                    value={loginData.password}
                    className='auth-input'
                    onChange={(e) =>
                      setLoginData({ ...loginData, password: e.target.value })
                    }
                    onKeyDown={handleKeyPress}
                  />

                  <InputRightElement h='54px'>
                    <Icon
                      as={showPassword ? FaEye : FaEyeSlash}
                      cursor='pointer'
                      color='#64748b'
                      onClick={() => setShowPassword(!showPassword)}
                    />
                  </InputRightElement>
                </InputGroup>

                <FormHelperText
                  textAlign='end'
                  cursor='pointer'
                  color='#2563eb'
                  fontWeight='700'
                  onClick={() => setPasswordModal(true)}
                >
                  Forgot password?
                </FormHelperText>
              </FormControl>
            </Stack>

            <PasswordModal
              passwordModal={passwordModal}
              setPasswordModal={setPasswordModal}
              showToast={showToast}
            />

            <Button
              mt='22px'
              bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
              color='white'
              rightIcon={<FaArrowRight />}
              _hover={{ backgroundColor: '#1d4ed8' }}
              borderRadius='18px'
              isLoading={loginingUser}
              onClick={handleLoginUser}
              w='100%'
              h='54px'
              boxShadow='0 18px 36px rgba(37, 99, 235, 0.22)'
            >
              Login
            </Button>

            <Flex alignItems='center' justifyContent='center' gap='8px' mt='18px'>
              <Text mb='0' color='#64748b'>
                New to SwiftCart?
              </Text>

              <Text
                fontWeight='700'
                color='#0f172a'
                _hover={{ color: '#2563eb' }}
                cursor='pointer'
                onClick={() => navigate('/register')}
              >
                Create an account
              </Text>
            </Flex>
          </Box>
        </Box>
      </Box>
    </Flex>
  );
};

export default LoginPage;
