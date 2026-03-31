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
import { FaArrowRight, FaCheckCircle, FaEye, FaEyeSlash } from 'react-icons/fa';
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
      title,
      status,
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
          'warning'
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
              SwiftCart onboarding
            </Badge>
            <Text
              as='h1'
              fontSize={{ base: '34px', md: '48px' }}
              lineHeight='1.05'
              fontWeight='700'
              mb='12px'
            >
              Create your account and start shopping with clarity.
            </Text>
            <Text fontSize={{ base: '15px', md: '18px' }} color='rgba(255,255,255,0.82)' mb='0'>
              Join SwiftCart to save favorites, manage checkout details, and
              unlock a smoother product-first shopping flow.
            </Text>
          </Box>

          <Stack spacing='14px'>
            {[
              'Save your cart and wishlist across sessions',
              'Complete profile and address details for faster checkout',
              'Start with a simple setup built for repeat shopping',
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
                Build your shopping workspace in minutes.
              </Text>
            </Box>
          </Flex>
        </Flex>

        <Box className='auth-panel'>
          <Box className='auth-card'>
            <Text color='#2563eb' fontSize='12px' fontWeight='800' textTransform='uppercase' letterSpacing='0.08em' mb='8px'>
              Register
            </Text>
            <Text fontSize={{ base: '28px', md: '36px' }} fontWeight='700' mb='8px'>
              Create your SwiftCart account
            </Text>
            <Text color='#64748b' mb='24px'>
              Enter a few details to start saving products and checking out faster.
            </Text>

            <Stack spacing='16px'>
              <FormControl>
                <FormLabel color='#334155' fontWeight='700'>
                  Email
                </FormLabel>

                <Input
                  type='text'
                  placeholder='Enter your email'
                  value={registerData.email}
                  className='auth-input'
                  onChange={(e) =>
                    setRegisterData({ ...registerData, email: e.target.value })
                  }
                  onKeyDown={handleKeyPress}
                />
              </FormControl>

              <FormControl>
                <FormLabel color='#334155' fontWeight='700'>
                  Contact
                </FormLabel>

                <Input
                  type='text'
                  placeholder='Enter your contact number'
                  value={registerData.contact}
                  className='auth-input'
                  onChange={(e) =>
                    setRegisterData({ ...registerData, contact: e.target.value })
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
                    placeholder='Create your password'
                    value={registerData.password}
                    className='auth-input'
                    onChange={(e) =>
                      setRegisterData({ ...registerData, password: e.target.value })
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

                <FormHelperText color='#64748b'>
                  Passwords must be at least 6 characters.
                </FormHelperText>
              </FormControl>
            </Stack>

            <Button
              mt='22px'
              bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
              color='white'
              rightIcon={<FaArrowRight />}
              _hover={{ backgroundColor: '#1d4ed8' }}
              borderRadius='18px'
              isLoading={registeringUser}
              onClick={handleRegisterUser}
              w='100%'
              h='54px'
              boxShadow='0 18px 36px rgba(37, 99, 235, 0.22)'
            >
              Register
            </Button>

            <Flex alignItems='center' justifyContent='center' gap='8px' mt='18px'>
              <Text mb='0' color='#64748b'>
                Already have an account?
              </Text>

              <Text
                fontWeight='700'
                color='#0f172a'
                _hover={{ color: '#2563eb' }}
                cursor='pointer'
                onClick={() => navigate('/login')}
              >
                Login here
              </Text>
            </Flex>
          </Box>
        </Box>
      </Box>
    </Flex>
  );
};

export default RegisterPage;
