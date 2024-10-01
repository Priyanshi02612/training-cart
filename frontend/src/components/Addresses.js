import { Box, Button, Card, Flex, Icon, Spinner, Text } from '@chakra-ui/react';
import React, { useContext, useState } from 'react';
import AddressModal from './AddressModal';
import { MdOutlineAddHome } from 'react-icons/md';
import { ProductContext } from '../context/ProductContext';
import { deleteUserAddress, updateUserAddress } from '../services/user.service';
import { UserContext } from '../context/UserContext';
import SingleAddress from './SingleAddress';
import { FaTrash } from 'react-icons/fa';

const requiredFields = [
  'street',
  'landmark',
  'area',
  'city',
  'state',
  'country',
  'pincode',
  'type',
];

const Addresses = () => {
  const [address, setAddress] = useState({
    street: '',
    landmark: '',
    area: '',
    city: '',
    state: '',
    country: '',
    pincode: 0,
    type: '',
  });

  const [openAddressModal, setOpenAddressModal] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const { user, userId, setUser } = useContext(UserContext);
  const { showToast } = useContext(ProductContext);
  const [addressId, setAddressId] = useState('');

  const handleSaveAddress = async () => {
    if (requiredFields.some((field) => !address[field])) {
      return showToast('Please fill all th fields!', 'error');
    }

    setUpdating(true);

    try {
      const response = await updateUserAddress(userId, address);
      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data));
      showToast(response.message, 'success');
      setAddress({
        street: '',
        landmark: '',
        area: '',
        city: '',
        state: '',
        country: '',
        pincode: 0,
        type: '',
      });
    } catch (error) {
      showToast(error.response.data.error, 'error');
    } finally {
      setUpdating(false);
    }

    setOpenAddressModal(false);
  };

  const handleDeleteAddress = async (addressId) => {
    try {
      setDeleting(true);

      const response = await deleteUserAddress(userId, addressId);
      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data));
      showToast(response.message, 'success');
    } catch (error) {
      showToast(error.response.data.error, 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box>
      <Text fontSize='28px' display={{ base: 'none', lg: 'block' }}>
        Addresses
      </Text>

      <Text fontSize={{ base: '12px', md: '16px' }}>
        Please provide your address details to ensure accurate delivery and
        service.
      </Text>

      <Button
        bg='black'
        color='whitesmoke'
        letterSpacing='2px'
        borderRadius='0'
        gap='4px'
        alignItems='center'
        _hover={{ backgroundColor: '#463f3f' }}
        onClick={() => setOpenAddressModal(true)}
      >
        <Icon as={MdOutlineAddHome} w='24px' h='24px' />

        <Text mb='0'>Add Address</Text>
      </Button>

      <AddressModal
        openAddressModal={openAddressModal}
        setOpenAddressModal={setOpenAddressModal}
        address={address}
        setAddress={setAddress}
        handleSaveAddress={handleSaveAddress}
        updating={updating}
      />

      {user?.address?.length > 0 ? (
        <Box mt='20px'>
          {user?.address?.map((address, index) => (
            <Card key={index} mt='12px' p='12px' bg='#f3f3f3'>
              <Flex justifyContent='space-between' alignItems='center'>
                <Text fontSize='20px' fontWeight='500' mb='0'>
                  {user?.address?.length > 1
                    ? `Address ${index + 1}`
                    : 'Address'}
                </Text>

                {deleting && addressId === address._id ? (
                  <Spinner size='xs' />
                ) : (
                  <Icon
                    as={FaTrash}
                    opacity='0.2'
                    _hover={{ opacity: 1 }}
                    cursor='pointer'
                    onClick={() => {
                      setAddressId(address._id);
                      handleDeleteAddress(address._id);
                    }}
                  />
                )}
              </Flex>

              <SingleAddress address={address} />
            </Card>
          ))}
        </Box>
      ) : (
        user?.address?.length === 0 && (
          <Text mt='40px' color='gray.500' textAlign='center'>
            You haven't add your address yet.
          </Text>
        )
      )}
    </Box>
  );
};

export default Addresses;
