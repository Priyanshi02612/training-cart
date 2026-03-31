import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormLabel,
  Grid,
  Input,
  Text,
} from '@chakra-ui/react';
import React, { useContext, useState } from 'react';
import { UserContext } from '../context/UserContext';
import { ProductContext } from '../context/ProductContext';
import { updatePassword } from '../services/user.service';

const Passwords = () => {
  const [showPasswords, setShowPasswords] = useState(false);
  const [password, setPassword] = useState({ old: '', new: '', confirm: '' });
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const { userId, setUser } = useContext(UserContext);
  const { showToast } = useContext(ProductContext);

  const handleUpdatePassword = async () => {
    setUpdatingPassword(true);
    try {
      const response = await updatePassword(userId, password);
      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data));
      showToast(response.message, 'success');
    } catch (error) {
      showToast(error.response.data.error, 'error');
    } finally {
      setUpdatingPassword(false);
    }
  };

  return (
    <Box className='account-section-card' p={{ base: '18px', md: '24px' }}>
      <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='8px'>
        Security
      </Text>
      <Text fontSize={{ base: '26px', md: '32px' }} fontWeight='700' mb='8px'>
        Change password
      </Text>
      <Text color='#64748b' mb='22px'>
        Update your password regularly to keep your account secure.
      </Text>

      <Grid templateColumns={{ base: '1fr', md: '1fr' }} gap='16px' maxW='720px'>
        <FormControl>
          <FormLabel color='#334155' fontWeight='700'>
            Current password
          </FormLabel>
          <Input
            type={showPasswords ? 'text' : 'password'}
            className='account-input'
            value={password.old}
            onChange={(e) => setPassword({ ...password, old: e.target.value })}
          />
        </FormControl>

        <FormControl>
          <FormLabel color='#334155' fontWeight='700'>
            New password
          </FormLabel>
          <Input
            type={showPasswords ? 'text' : 'password'}
            className='account-input'
            value={password.new}
            onChange={(e) => setPassword({ ...password, new: e.target.value })}
          />
        </FormControl>

        <FormControl>
          <FormLabel color='#334155' fontWeight='700'>
            Confirm new password
          </FormLabel>
          <Input
            type={showPasswords ? 'text' : 'password'}
            className='account-input'
            value={password.confirm}
            onChange={(e) =>
              setPassword({ ...password, confirm: e.target.value })
            }
          />
        </FormControl>
      </Grid>

      <Checkbox
        mt='16px'
        colorScheme='blue'
        onChange={() => setShowPasswords(!showPasswords)}
      >
        Show passwords
      </Checkbox>

      <Button
        mt='22px'
        bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
        color='white'
        borderRadius='18px'
        _hover={{ backgroundColor: '#1d4ed8' }}
        isLoading={updatingPassword}
        onClick={handleUpdatePassword}
        boxShadow='0 18px 36px rgba(37, 99, 235, 0.22)'
      >
        Save password
      </Button>
    </Box>
  );
};

export default Passwords;
