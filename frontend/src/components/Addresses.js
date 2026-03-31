import { Box, Button, Flex, Icon, Spinner, Text } from '@chakra-ui/react';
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
      return showToast('Please fill all the fields!', 'error');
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
    <Box className='account-section-card' p={{ base: '18px', md: '24px' }}>
      <Flex justifyContent='space-between' alignItems={{ base: 'flex-start', md: 'center' }} gap='14px' flexDir={{ base: 'column', md: 'row' }}>
        <Box>
          <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='8px'>
            Addresses
          </Text>
          <Text fontSize={{ base: '26px', md: '32px' }} fontWeight='700' mb='8px'>
            Delivery locations
          </Text>
          <Text color='#64748b' mb='0'>
            Keep your delivery information updated so orders reach the right place.
          </Text>
        </Box>

        <Button
          bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
          color='white'
          borderRadius='18px'
          gap='8px'
          alignItems='center'
          _hover={{ backgroundColor: '#1d4ed8' }}
          onClick={() => setOpenAddressModal(true)}
          boxShadow='0 18px 36px rgba(37, 99, 235, 0.22)'
        >
          <Icon as={MdOutlineAddHome} w='20px' h='20px' />
          <Text mb='0'>Add address</Text>
        </Button>
      </Flex>

      <AddressModal
        openAddressModal={openAddressModal}
        setOpenAddressModal={setOpenAddressModal}
        address={address}
        setAddress={setAddress}
        handleSaveAddress={handleSaveAddress}
        updating={updating}
      />

      {user?.address?.length > 0 ? (
        <Box mt='22px'>
          {user?.address?.map((address, index) => (
            <Box
              key={index}
              mt='14px'
              p='18px'
              borderRadius='22px'
              bg='rgba(248,250,252,0.92)'
              border='1px solid rgba(148, 163, 184, 0.18)'
            >
              <Flex justifyContent='space-between' alignItems='center' gap='12px'>
                <Text fontSize='18px' fontWeight='700' mb='0'>
                  {user?.address?.length > 1 ? `Address ${index + 1}` : 'Address'}
                </Text>

                {deleting && addressId === address._id ? (
                  <Spinner size='xs' />
                ) : (
                  <Button
                    bg='rgba(255,255,255,0.86)'
                    color='#dc2626'
                    border='1px solid'
                    borderColor='rgba(248, 113, 113, 0.25)'
                    borderRadius='14px'
                    _hover={{ bg: '#fff1f2' }}
                    onClick={() => {
                      setAddressId(address._id);
                      handleDeleteAddress(address._id);
                    }}
                    leftIcon={<FaTrash />}
                    size='sm'
                  >
                    Remove
                  </Button>
                )}
              </Flex>

              <SingleAddress address={address} />
            </Box>
          ))}
        </Box>
      ) : (
        user?.address?.length === 0 && (
          <Box
            mt='24px'
            p='28px'
            borderRadius='22px'
            bg='rgba(248,250,252,0.92)'
            border='1px dashed rgba(148, 163, 184, 0.3)'
            textAlign='center'
          >
            <Text color='#64748b' mb='0'>
              You have not added an address yet.
            </Text>
          </Box>
        )
      )}
    </Box>
  );
};

export default Addresses;
