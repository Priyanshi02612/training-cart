import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormLabel,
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
    <Box>
      <Text fontSize='28px' display={{ base: 'none', lg: 'block' }}>
        Change Password
      </Text>

      <Text fontSize={{ base: '12px', md: '16px' }}>
        Update your password to keep your account secure.
      </Text>

      <FormControl>
        <FormLabel>Enter Old Password:</FormLabel>

        <Input
          type={showPasswords ? 'text' : 'password'}
          w={{ base: '100%', lg: '50%' }}
          value={password.old}
          onChange={(e) => setPassword({ ...password, old: e.target.value })}
        />
      </FormControl>

      <FormControl mt='12px'>
        <FormLabel>Enter New Password:</FormLabel>

        <Input
          type={showPasswords ? 'text' : 'password'}
          w={{ base: '100%', lg: '50%' }}
          value={password.new}
          onChange={(e) => setPassword({ ...password, new: e.target.value })}
        />
      </FormControl>

      <FormControl mt='12px'>
        <FormLabel>Enter Confirm Password:</FormLabel>

        <Input
          type={showPasswords ? 'text' : 'password'}
          w={{ base: '100%', lg: '50%' }}
          value={password.confirm}
          onChange={(e) =>
            setPassword({ ...password, confirm: e.target.value })
          }
        />
      </FormControl>

      <FormControl>
        <Checkbox onChange={() => setShowPasswords(!showPasswords)}>
          Show passwords!
        </Checkbox>
      </FormControl>

      <Button
        mt='20px'
        bg='black'
        color='whitesmoke'
        letterSpacing='2px'
        borderRadius='0'
        _hover={{ backgroundColor: '#463f3f' }}
        isLoading={updatingPassword}
        onClick={handleUpdatePassword}
      >
        Save
      </Button>
    </Box>
  );
};

export default Passwords;
