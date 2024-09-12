import React, { useContext } from 'react';
import { FaShoppingCart, FaUserCircle } from 'react-icons/fa';
import { HiShoppingBag } from 'react-icons/hi2';
import { GiHamburgerMenu } from 'react-icons/gi';
import { ProductContext } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';
import { SearchContext } from '../context/SearchContext';
import {
  Flex,
  Icon,
  Image,
  Input,
  Text,
  useDisclosure,
} from '@chakra-ui/react';
import logo from '../assets/logo_1.png';
import MenuDrawer from './MenuDrawer';

const Header = () => {
  const { totalProducts } = useContext(ProductContext);
  const navigate = useNavigate();
  const { onOpen, isOpen, onClose } = useDisclosure();

  const { searchValue, setSearchValue } = useContext(SearchContext);

  const navigateToCarts = () => {
    navigate(`/cartpage`);
    setSearchValue('');
  };

  const navigateToWishlist = () => {
    navigate(`/wishlist`);
    setSearchValue('');
  };

  return (
    <Flex
      w='100%'
      p={{ base: '14px 28px', lg: '14px 36px', xl: '14px 80px' }}
      gap='24px'
      bg='#dddddd'
      position='sticky'
      top='0'
      zIndex='99'
      alignItems='center'
      justifyContent={{ base: 'space-between', md: 'normal' }}
      flexDir='row'
    >
      <Flex alignItems='center' cursor='pointer' onClick={() => navigate('/')}>
        <Image src={logo} w='60px' />

        <Text mb='0' color='black' fontSize='32px' textTransform='uppercase'>
          SwiftCart
        </Text>
      </Flex>

      <Flex
        flex='1'
        gap='20px'
        alignItems='center'
        justifyContent='end'
        display={{ base: 'none', md: 'flex' }}
      >
        <Input
          type='text'
          placeholder='Search Products...'
          bg='white'
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />

        <Flex alignItems='center' cursor='pointer'>
          <Icon
            as={FaUserCircle}
            w={{ base: '32px', md: '40px' }}
            h={{ base: '32px', md: '40px' }}
          />

          <Text
            mb='0'
            color='black'
            fontSize='20px'
            textTransform='uppercase'
            display={{ base: 'none', lg: 'block' }}
          >
            User
          </Text>
        </Flex>

        <Flex alignItems='center' cursor='pointer' onClick={navigateToWishlist}>
          <Icon
            as={HiShoppingBag}
            w={{ base: '32px', md: '40px' }}
            h={{ base: '32px', md: '40px' }}
          />

          <Text
            mb='0'
            color='black'
            fontSize='20px'
            textTransform='uppercase'
            display={{ base: 'none', lg: 'block' }}
          >
            Wishlist
          </Text>
        </Flex>

        <Flex
          position='relative'
          alignItems='center'
          cursor='pointer'
          onClick={navigateToCarts}
        >
          <Icon
            as={FaShoppingCart}
            w={{ base: '32px', md: '38px' }}
            h={{ base: '32px', md: '38px' }}
          />

          <Text
            w='38px'
            fontSize='20px'
            fontWeight='500'
            position='absolute'
            top='-2px'
            right={{ base: '-40px', lg: '12px' }}
            transform='translate(-50%,-50%)'
          >
            {totalProducts}
          </Text>

          <Text
            mb='0'
            color='black'
            fontSize='20px'
            textTransform='uppercase'
            display={{ base: 'none', lg: 'block' }}
          >
            Cart
          </Text>
        </Flex>
      </Flex>

      <Icon
        as={GiHamburgerMenu}
        w='28px'
        h='28px'
        onClick={onOpen}
        display={{ base: 'block', md: 'none' }}
      />

      <MenuDrawer
        isOpen={isOpen}
        onClose={onClose}
        totalProducts={totalProducts}
      />
    </Flex>
  );
};

export default Header;
