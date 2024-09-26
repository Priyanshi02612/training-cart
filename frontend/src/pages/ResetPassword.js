import {
  Box,
  Button,
  Card,
  CardBody,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Image,
  Input,
  Link,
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
      title: title,
      status: status,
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
    <Flex
      alignItems='center'
      justifyContent='center'
      h={`${window.innerHeight}px`}
    >
      <Card w={{ base: '340px', md: '600px' }}>
        <CardBody>
          <Image src={logo} w='18%' h='18%' mx='auto' />

          <Text textAlign='center' fontSize='24px'>
            Reset Password
          </Text>

          <Flex
            justifyContent='center'
            fontSize={{ base: '16px', lg: '20px' }}
            gap='4px'
            flexWrap={{ base: 'wrap', md: 'nowrap' }}
          >
            <Text mb='0'>Hello,</Text>

            <Text fontWeight='600' mb='0'>
              {email}!
            </Text>
          </Flex>

          <Text textAlign='center' mt='12px'>
            Enter a new password for signing in to your account.
          </Text>

          <FormControl>
            <FormLabel>New password:</FormLabel>

            <Input
              type={showPasswords ? 'text' : 'password'}
              placeholder='Enter new password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </FormControl>

          <FormControl>
            <FormLabel>Confirm password:</FormLabel>

            <Input
              type={showPasswords ? 'text' : 'password'}
              placeholder='Enter confirm password'
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </FormControl>

          <FormControl>
            <Checkbox onChange={() => setShowPasswords(!showPasswords)}>
              Show passwords!
            </Checkbox>
          </FormControl>

          <Box textAlign='center'>
            <Button
              bg='black'
              color='whitesmoke'
              letterSpacing='2px'
              borderRadius='0'
              mt='12px'
              _hover={{ backgroundColor: '#463f3f' }}
              isLoading={resettingPassword}
              onClick={handleResetPasseord}
            >
              Reset Password
            </Button>
          </Box>

          <Box textAlign='center' mt='12px'>
            <Link href='/login' _hover={{ textDecoration: 'none' }}>
              Back to Login?
            </Link>
          </Box>
        </CardBody>
      </Card>
    </Flex>
  );
};

export default ResetPassword;
