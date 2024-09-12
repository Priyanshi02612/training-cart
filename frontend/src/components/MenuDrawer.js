import React from 'react';
import {
  Drawer,
  DrawerBody,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  Text,
  Flex,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router';

const MenuDrawer = ({ isOpen, onClose, totalProducts }) => {
  const navigate = useNavigate();
  return (
    <Drawer isOpen={isOpen} placement='right' onClose={onClose} size='xs'>
      <DrawerOverlay />

      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody mt={20} fontSize='22px'>
          <Text
            onClick={() => {
              navigate('/');
              onClose();
            }}
          >
            Home
          </Text>

          <Text>Profile</Text>

          <Text
            onClick={() => {
              navigate('/orders');
              onClose();
            }}
          >
            Orders
          </Text>

          <Flex justifyContent='space-between'>
            <Text
              onClick={() => {
                navigate('/cartPage');
                onClose();
              }}
            >
              Cart
            </Text>

            {totalProducts !== 0 && (
              <Text
                bg='grey'
                color='whitesmoke'
                h='fit-content'
                p='0 10px'
                borderRadius='50%'
              >
                {totalProducts}
              </Text>
            )}
          </Flex>

          <Text>Wishlist</Text>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default MenuDrawer;
