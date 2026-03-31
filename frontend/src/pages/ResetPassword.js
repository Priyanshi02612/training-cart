import {
  Badge,
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Image,
  Input,
  Link,
  Stack,
  Text,
  useToast,
} from '@chakra-ui/react';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { getCurrentUser } from '../services/user.service';
import logo from '../assets/logo_2.png';
import { resetPassword } from '../services/auth.service';

const ResetPassword = () => {
  const params = useParams();
  const userId = params.userId;
  const [email, setEmail] = useState();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resettingPassword, setResettingPassword] = useState(false);
  const [showPasswords, setShowPasswords] = useState(false);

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

  useEffect(() => {
    if (userId) {
      const fetchUser = async () => {
        try {
          const response = await getCurrentUser(userId);
          setEmail(response.data.email);
        } catch (error) {
          console.log(error);
        }
      };

      fetchUser();
    }
  }, [userId]);

  const handleResetPasseord = async () => {
    if (!password || !confirmPassword) {
      return showToast('Please fill all the fields!', 'error');
    }

    if (password !== confirmPassword) {
      return showToast('Passwords do not match!', 'warning');
    }

    setResettingPassword(true);

    try {
      const response = await resetPassword(password, userId);
      showToast(response.message, 'success');
      navigate('/login');
    } catch (error) {
      showToast(error.response.data.error, 'error');
    } finally {
      setResettingPassword(false);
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
              Secure password recovery
            </Badge>
            <Text
              as='h1'
              fontSize={{ base: '34px', md: '48px' }}
              lineHeight='1.05'
              fontWeight='700'
              mb='12px'
            >
              Create a new password and get back to shopping.
            </Text>
            <Text fontSize={{ base: '15px', md: '18px' }} color='rgba(255,255,255,0.82)' mb='0'>
              Reset your password securely so you can return to your cart,
              wishlist, and checkout flow without friction.
            </Text>
          </Box>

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
                Password reset, redesigned with the same startup polish.
              </Text>
            </Box>
          </Flex>
        </Flex>

        <Box className='auth-panel'>
          <Box className='auth-card'>
            <Text color='#2563eb' fontSize='12px' fontWeight='800' textTransform='uppercase' letterSpacing='0.08em' mb='8px'>
              Reset password
            </Text>
            <Text fontSize={{ base: '28px', md: '36px' }} fontWeight='700' mb='8px'>
              Set your new password
            </Text>

            <Text color='#64748b' mb='12px'>
              {email ? `Resetting password for ${email}` : 'Enter a secure new password below.'}
            </Text>

            <Stack spacing='16px' mt='24px'>
              <FormControl>
                <FormLabel color='#334155' fontWeight='700'>
                  New password
                </FormLabel>

                <Input
                  type={showPasswords ? 'text' : 'password'}
                  placeholder='Enter new password'
                  value={password}
                  className='auth-input'
                  onChange={(e) => setPassword(e.target.value)}
                />
              </FormControl>

              <FormControl>
                <FormLabel color='#334155' fontWeight='700'>
                  Confirm password
                </FormLabel>

                <Input
                  type={showPasswords ? 'text' : 'password'}
                  placeholder='Confirm your new password'
                  value={confirmPassword}
                  className='auth-input'
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </FormControl>
            </Stack>

            <Checkbox mt='16px' colorScheme='blue' onChange={() => setShowPasswords(!showPasswords)}>
              Show passwords
            </Checkbox>

            <Button
              bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
              color='white'
              borderRadius='18px'
              mt='22px'
              _hover={{ backgroundColor: '#1d4ed8' }}
              isLoading={resettingPassword}
              onClick={handleResetPasseord}
              w='100%'
              h='54px'
              boxShadow='0 18px 36px rgba(37, 99, 235, 0.22)'
            >
              Reset password
            </Button>

            <Box textAlign='center' mt='18px'>
              <Link href='/login' color='#2563eb' _hover={{ textDecoration: 'none' }}>
                Back to login
              </Link>
            </Box>
          </Box>
        </Box>
      </Box>
    </Flex>
  );
};

export default ResetPassword;
