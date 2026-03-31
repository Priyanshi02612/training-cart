import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Radio,
  RadioGroup,
  Stack,
  Button,
  Icon,
  Text,
  Box,
} from '@chakra-ui/react';
import React, { useEffect, useState } from 'react';
import { BiCurrentLocation } from 'react-icons/bi';
import { getLocation } from '../helpers/getLocation';

const AddressModal = ({
  address,
  setAddress,
  handleSaveAddress,
  openAddressModal,
  setOpenAddressModal,
  updating,
}) => {
  const [position, setPosition] = useState({
    city: '',
    area: '',
    state: '',
    country: '',
    pincode: 0,
  });

  const [gettingLocation, setGettingLocation] = useState(false);

  const handleGetLocation = () => {
    setGettingLocation(true);
    getLocation(setPosition, setGettingLocation);
  };

  useEffect(() => {
    if (position) {
      setAddress((prevAddress) => ({
        ...prevAddress,
        city: position.city,
        area: position.area,
        state: position.state,
        country: position.country,
        pincode: position.pincode,
      }));
    }
  }, [position, setAddress]);

  return (
    <Modal
      isOpen={openAddressModal}
      onClose={setOpenAddressModal}
      size='xl'
      isCentered
      className='account-modal'
    >
      <ModalOverlay bg='blackAlpha.300' backdropFilter='blur(8px)' />

      <ModalContent p='12px' w={{ base: '364px', md: '560px' }} bg='linear-gradient(180deg, rgba(255,255,255,0.98), rgba(239,246,255,0.96))'>
        <ModalHeader>Add a new address</ModalHeader>

        <ModalBody>
          <Box maxH={{ base: '460px', lg: '600px' }} overflow='auto' pb='4px'>
            <Flex flexDir={{ base: 'column', lg: 'row' }} gap='12px'>
              <FormControl mb='15px'>
                <FormLabel>Street</FormLabel>

                <Input
                  type='text'
                  className='account-input'
                  value={address.street}
                  onChange={(e) =>
                    setAddress({ ...address, street: e.target.value })
                  }
                />
              </FormControl>

              <FormControl mb='15px'>
                <FormLabel>Area</FormLabel>

                <Input
                  type='text'
                  className='account-input'
                  value={address.area}
                  onChange={(e) =>
                    setAddress({ ...address, area: e.target.value })
                  }
                />
              </FormControl>
            </Flex>

            <FormControl mb='15px'>
              <FormLabel>Landmark</FormLabel>

              <Input
                type='text'
                className='account-input'
                placeholder='E.g. near apollo hospital'
                value={address.landmark}
                onChange={(e) =>
                  setAddress({ ...address, landmark: e.target.value })
                }
              />
            </FormControl>

            <Flex flexDir={{ base: 'column', lg: 'row' }} gap='12px'>
              <FormControl mb='15px'>
                <FormLabel>City</FormLabel>

                <Input
                  type='text'
                  className='account-input'
                  value={address.city}
                  onChange={(e) =>
                    setAddress({ ...address, city: e.target.value })
                  }
                />
              </FormControl>

              <FormControl mb='15px'>
                <FormLabel>State</FormLabel>

                <Input
                  type='text'
                  className='account-input'
                  value={address.state}
                  onChange={(e) =>
                    setAddress({ ...address, state: e.target.value })
                  }
                />
              </FormControl>
            </Flex>

            <Flex flexDir={{ base: 'column', lg: 'row' }} gap='12px'>
              <FormControl mb='15px'>
                <FormLabel>Country</FormLabel>

                <Input
                  type='text'
                  className='account-input'
                  value={address.country}
                  onChange={(e) =>
                    setAddress({ ...address, country: e.target.value })
                  }
                />
              </FormControl>

              <FormControl mb='15px'>
                <FormLabel>Pincode</FormLabel>

                <Input
                  type='number'
                  className='account-input'
                  value={address.pincode}
                  onChange={(e) =>
                    setAddress({ ...address, pincode: e.target.value })
                  }
                />
              </FormControl>
            </Flex>

            <FormControl>
              <FormLabel>Address type</FormLabel>

              <RadioGroup value={address.type}>
                <Stack spacing={5} direction='row'>
                  <Radio
                    colorScheme='blue'
                    value='home'
                    onChange={(e) =>
                      setAddress({ ...address, type: e.target.value })
                    }
                  >
                    Home
                  </Radio>

                  <Radio
                    colorScheme='blue'
                    value='work'
                    onChange={(e) =>
                      setAddress({ ...address, type: e.target.value })
                    }
                  >
                    Work
                  </Radio>
                </Stack>
              </RadioGroup>
            </FormControl>

            <Flex flexDir='column' mt='20px' gap='14px'>
              <Button
                bg='white'
                color='#0f172a'
                gap='8px'
                w='fit-content'
                border='1px solid'
                borderColor='rgba(148, 163, 184, 0.22)'
                borderRadius='16px'
                _hover={{ backgroundColor: '#f8fafc' }}
                isLoading={gettingLocation}
                onClick={handleGetLocation}
              >
                <Icon as={BiCurrentLocation} w='20px' h='20px' />

                <Text mb='0'>Use current location</Text>
              </Button>

              <Flex gap='12px'>
                <Button
                  bg='white'
                  flex='1'
                  color='#0f172a'
                  border='1px solid'
                  borderColor='rgba(148, 163, 184, 0.22)'
                  borderRadius='16px'
                  _hover={{ backgroundColor: '#f8fafc' }}
                  onClick={() => setOpenAddressModal(false)}
                >
                  Cancel
                </Button>

                <Button
                  bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
                  flex='1'
                  color='white'
                  borderRadius='16px'
                  _hover={{ backgroundColor: '#1d4ed8' }}
                  onClick={handleSaveAddress}
                  isLoading={updating}
                  boxShadow='0 18px 36px rgba(37, 99, 235, 0.22)'
                >
                  Save
                </Button>
              </Flex>
            </Flex>
          </Box>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default AddressModal;
