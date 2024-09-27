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
    >
      <ModalOverlay />

      <ModalContent p='12px' w={{ base: '364px', md: '560px' }}>
        <ModalHeader>Add a new address</ModalHeader>

        <ModalBody>
          <Box maxH={{ base: '460px', lg: '600px' }} overflow='auto'>
            <Flex flexDir={{ base: 'column', lg: 'row' }} gap='12px'>
              <FormControl mb='15px'>
                <FormLabel>Street</FormLabel>

                <Input
                  type='text'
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
                  value={address.pincode}
                  onChange={(e) =>
                    setAddress({ ...address, pincode: e.target.value })
                  }
                />
              </FormControl>
            </Flex>

            <FormControl>
              <FormLabel>Address Type</FormLabel>

              <RadioGroup>
                <Stack spacing={5} direction='row'>
                  <Radio
                    colorScheme='gray'
                    value='home'
                    onChange={(e) =>
                      setAddress({ ...address, type: e.target.value })
                    }
                  >
                    Home
                  </Radio>

                  <Radio
                    colorScheme='gray'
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

            <Flex flexDir='column' mt='20px' gap='20px'>
              <Button
                bg='black'
                color='whitesmoke'
                letterSpacing='2px'
                borderRadius='0'
                gap='8px'
                w='fit-content'
                _hover={{ backgroundColor: '#463f3f' }}
                isLoading={gettingLocation}
                onClick={handleGetLocation}
              >
                <Icon as={BiCurrentLocation} w='24px' h='24px' />

                <Text mb='0'>Get Current Location</Text>
              </Button>

              <Flex gap='20px'>
                <Button
                  bg='black'
                  flex='1'
                  color='whitesmoke'
                  letterSpacing='2px'
                  borderRadius='0'
                  _hover={{ backgroundColor: '#463f3f' }}
                  onClick={() => setOpenAddressModal(false)}
                >
                  Cancle
                </Button>

                <Button
                  bg='black'
                  flex='1'
                  color='whitesmoke'
                  letterSpacing='2px'
                  borderRadius='0'
                  _hover={{ backgroundColor: '#463f3f' }}
                  onClick={handleSaveAddress}
                  isLoading={updating}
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
