import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from '../context/UserContext';
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Grid,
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
    <Box className='account-section-card' p={{ base: '18px', md: '24px' }}>
      <Flex justifyContent='space-between' alignItems={{ base: 'flex-start', md: 'center' }} gap='14px' flexDir={{ base: 'column', md: 'row' }}>
        <Box>
          <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='8px'>
            Profile
          </Text>
          <Text fontSize={{ base: '26px', md: '32px' }} fontWeight='700' mb='8px'>
            Personal information
          </Text>
          <Text color='#64748b' mb='0'>
            Update your details to keep your account accurate and ready for checkout.
          </Text>
        </Box>

        <Button
          bg={isEditing ? 'white' : 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'}
          color={isEditing ? '#0f172a' : 'white'}
          border='1px solid'
          borderColor={isEditing ? 'rgba(148, 163, 184, 0.22)' : 'transparent'}
          borderRadius='18px'
          _hover={{ backgroundColor: isEditing ? '#f8fafc' : '#1d4ed8' }}
          isLoading={updatingUser}
          onClick={() => {
            if (isEditing) {
              handleSave();
            } else {
              setIsEditing(true);
            }
          }}
          boxShadow={isEditing ? 'none' : '0 18px 36px rgba(37, 99, 235, 0.22)'}
        >
          {isEditing ? 'Save changes' : 'Edit profile'}
        </Button>
      </Flex>

      <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap='16px' mt='24px'>
        <FormControl>
          <FormLabel color='#334155' fontWeight='700'>
            First name
          </FormLabel>
          <Input
            type='text'
            value={formData.firstname}
            className='account-input'
            onChange={(e) =>
              setFormData({ ...formData, firstname: e.target.value })
            }
            isDisabled={!isEditing}
          />
        </FormControl>

        <FormControl>
          <FormLabel color='#334155' fontWeight='700'>
            Last name
          </FormLabel>
          <Input
            type='text'
            value={formData.lastname}
            className='account-input'
            onChange={(e) =>
              setFormData({ ...formData, lastname: e.target.value })
            }
            isDisabled={!isEditing}
          />
        </FormControl>

        <FormControl>
          <FormLabel color='#334155' fontWeight='700'>
            Email
          </FormLabel>
          <Input
            type='email'
            value={formData.email}
            className='account-input'
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            isDisabled={!isEditing}
          />
        </FormControl>

        <FormControl>
          <FormLabel color='#334155' fontWeight='700'>
            Contact
          </FormLabel>
          <Input
            type='text'
            value={formData.contact}
            className='account-input'
            onChange={(e) =>
              setFormData({ ...formData, contact: e.target.value })
            }
            isDisabled={!isEditing}
          />
        </FormControl>
      </Grid>
    </Box>
  );
};

export default Profile;
