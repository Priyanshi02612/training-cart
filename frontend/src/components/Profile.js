import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from '../context/UserContext';
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Text,
} from '@chakra-ui/react';
import { updateUser } from '../services/user.service';
import { ProductContext } from '../context/ProductContext';

const Profile = () => {
  const { user, setUser } = useContext(UserContext);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    contact: '',
  });

  const [updatingUser, setUpdatingUser] = useState(false);

  const { showToast } = useContext(ProductContext);

  useEffect(() => {
    if (user) {
      setFormData({
        firstname: user.firstname || '',
        lastname: user.lastname || '',
        email: user.email || '',
        contact: user.contact || '',
      });
    }
  }, [user]);

  const handleSave = async () => {
    try {
      setUpdatingUser(true);

      const response = await updateUser(user?._id, formData);
      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data));

      showToast(response.message, 'success');
    } catch (error) {
      showToast(error.response.data.error, 'error');
    } finally {
      setUpdatingUser(false);
    }
    setIsEditing(false);
  };

  return (
    <Box>
      <Text fontSize='28px' display={{ base: 'none', lg: 'block' }}>
        Profile
      </Text>

      <Text fontSize={{ base: '12px', md: '16px' }}>
        Update your details to keep your account information accurate and
        up-to-date.
      </Text>

      <FormControl mb='15px'>
        <FormLabel>Firstname:</FormLabel>

        <Input
          type='text'
          value={formData.firstname}
          onChange={(e) =>
            setFormData({ ...formData, firstname: e.target.value })
          }
          isDisabled={!isEditing}
        />
      </FormControl>

      <FormControl mb='15px'>
        <FormLabel>Lastname:</FormLabel>

        <Input
          type='text'
          value={formData.lastname}
          onChange={(e) =>
            setFormData({ ...formData, lastname: e.target.value })
          }
          isDisabled={!isEditing}
        />
      </FormControl>

      <FormControl mb='15px'>
        <FormLabel>Email:</FormLabel>

        <Input
          type='email'
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          isDisabled={!isEditing}
        />
      </FormControl>

      <FormControl mb='15px'>
        <FormLabel>Contact:</FormLabel>

        <Input
          type='text'
          value={formData.contact}
          onChange={(e) =>
            setFormData({ ...formData, contact: e.target.value })
          }
          isDisabled={!isEditing}
        />
      </FormControl>

      <Button
        bg='black'
        color='whitesmoke'
        letterSpacing='2px'
        borderRadius='0'
        mt='20px'
        _hover={{ backgroundColor: '#463f3f' }}
        isLoading={updatingUser}
        onClick={() => {
          if (isEditing) {
            handleSave();
          } else {
            setIsEditing(true);
          }
        }}
      >
        {isEditing ? 'Save' : 'Edit'}
      </Button>
    </Box>
  );
};

export default Profile;
