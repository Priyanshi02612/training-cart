import React, { useContext } from 'react';
import {
  HiOutlineShoppingBag,
  HiOutlineShoppingCart,
  HiOutlineUser,
} from 'react-icons/hi2';
import { IoSearchOutline } from 'react-icons/io5';
import { GiHamburgerMenu } from 'react-icons/gi';
import { ProductContext } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';
import { SearchContext } from '../context/SearchContext';
import {
  Box,
  Button,
  Flex,
  Icon,
  Image,
  Input,
  InputGroup,
  InputRightElement,
  Text,
  Tooltip,
  useDisclosure,
} from '@chakra-ui/react';
import logo from '../assets/logo_1.png';
import MenuDrawer from './MenuDrawer';
import { UserContext } from '../context/UserContext';

const Header = () => {
  const { totalProducts } = useContext(ProductContext);
  const navigate = useNavigate();
  const { onOpen, isOpen, onClose } = useDisclosure();

  const { user, userId } = useContext(UserContext);
  const { searchValue, setSearchValue } = useContext(SearchContext);

  const navigateToCarts = () => {
    navigate(`/cartpage`);
    setSearchValue('');
  };

  const navigateToWishlist = () => {
    navigate(`/wishlist`);
    setSearchValue('');
  };

  const navigateToProfile = () => {
    if (userId) {
      navigate(`/profile`);
    } else {
      navigate('/login');
    }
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
        gap='12px'
        alignItems='center'
        justifyContent='end'
        display={{ base: 'none', md: 'flex' }}
      >
        <InputGroup w={{ xl: '30%' }}>
          <Input
            type='text'
            placeholder='Search Products...'
            bg='white'
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />

          <InputRightElement>
            <Icon as={IoSearchOutline} w='32px' h='32px' />
          </InputRightElement>
        </InputGroup>

        <Tooltip
          label={user !== null ? 'Profile' : 'Login'}
          hasArrow
          placement='bottom'
        >
          <Box cursor='pointer' onClick={navigateToProfile}>
            {userId ? (
              <Flex alignItems='center'>
                <Icon as={HiOutlineUser} w='32px' h='32px' />

                <Text mb='0'>{user?.firstname}</Text>
              </Flex>
            ) : (
              <Button
                bg='tranparent'
                color='black'
                letterSpacing='2px'
                borderRadius='0'
                _hover={{ backgroundColor: '#f3f3f3' }}
              >
                Login
              </Button>
            )}
          </Box>
        </Tooltip>

        <Tooltip label='Wishlist' hasArrow placement='bottom'>
          <Box cursor='pointer' onClick={navigateToWishlist}>
            <Icon as={HiOutlineShoppingBag} w='32px' h='32px' />
          </Box>
        </Tooltip>

        <Tooltip label='Cart' placement='bottom' hasArrow>
          <Box cursor='pointer' onClick={navigateToCarts}>
            <Icon
              as={HiOutlineShoppingCart}
              w='32px'
              h='32px'
              position='relative'
            />

            <Text
              w='38px'
              fontSize='20px'
              fontWeight='500'
              position='absolute'
              top='16px'
              right={{ base: '-10px', lg: '-2px', xl: '40px' }}
              transform='translate(-50%,-50%)'
            >
              {totalProducts}
            </Text>
          </Box>
        </Tooltip>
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
