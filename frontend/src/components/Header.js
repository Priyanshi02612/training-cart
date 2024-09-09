import React, { useContext } from 'react';
import { FaShoppingCart, FaUserCircle } from 'react-icons/fa';
import { HiShoppingBag } from 'react-icons/hi2';
import { ProductContext } from '../context/ProductContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { SearchContext } from '../context/SearchContext';
import { Box, Flex, Icon, Input, Text } from '@chakra-ui/react';

const Header = () => {
  const { totalProducts } = useContext(ProductContext);
  const navigate = useNavigate();
  const location = useLocation();

  const { searchValue, setSearchValue } = useContext(SearchContext);

  const navigateToCarts = () => {
    navigate(`/cartpage`);
  };

  const navigateToOrders = () => {
    navigate(`/orders`);
  };

  return (
    <Flex
      w='100%'
      p='20px 40px'
      justifyContent='space-between'
      bg='#6c757d'
      position='sticky'
      top='0'
      zIndex='99'
      alignItems='center'
      flexDir={{ base: 'column', md: 'row' }}
    >
      <Text
        color='whitesmoke'
        fontSize='40px'
        cursor='pointer'
        onClick={() => navigate('/')}
      >
        SwiftCart
      </Text>

      <Flex gap='8px' alignItems='center'>
        {location.pathname === '/' && (
          <Input
            type='text'
            placeholder='Search Products...'
            bg='whitesmoke'
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        )}

        <Icon
          as={FaUserCircle}
          w='40px'
          h='40px'
          cursor='pointer'
          color='whitesmoke'
        />

        <Icon
          as={HiShoppingBag}
          w='40px'
          h='40px'
          cursor='pointer'
          color='whitesmoke'
          onClick={navigateToOrders}
        />

        <Box position='relative'>
          <Icon
            as={FaShoppingCart}
            w='38px'
            h='38px'
            cursor='pointer'
            color='whitesmoke'
            onClick={navigateToCarts}
          />
          <Box
            position='absolute'
            top='8px'
            right='-32px'
            transform='translate(-50%,-50%)'
          >
            <Text
              p='4px 8px'
              fontSize='14px'
              fontWeight='500'
              borderRadius='50%'
              color='black'
              bg='whitesmoke'
              textAlign='center'
            >
              {totalProducts}
            </Text>
          </Box>
        </Box>
      </Flex>
    </Flex>
  );
};

export default Header;
