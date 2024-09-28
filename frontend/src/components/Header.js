import React, { useContext } from 'react';
import {
  HiOutlineShoppingBag,
  HiOutlineShoppingCart,
  HiOutlineUser,
} from 'react-icons/hi2';
import { IoSearchOutline } from 'react-icons/io5';
import { ProductContext } from '../context/ProductContext';
import { useLocation, useNavigate } from 'react-router-dom';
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
} from '@chakra-ui/react';
import logo from '../assets/logo_1.png';
import { UserContext } from '../context/UserContext';

const Header = () => {
  const { totalProducts } = useContext(ProductContext);
  const navigate = useNavigate();
  const location = useLocation();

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
        <Image src={logo} w={{ base: '34px', md: '60px' }} />

        <Text
          mb='0'
          color='black'
          fontSize={{ base: '24px', md: '32px' }}
          textTransform='uppercase'
        >
          SwiftCart
        </Text>
      </Flex>

      <Flex flex='1' gap='4px' alignItems='center' justifyContent='end'>
        {(location.pathname === '/' || location.pathname === '/cartpage') && (
          <InputGroup
            w={{ xl: '30%' }}
            display={{ base: 'none', md: 'block' }}
            boxShadow='lg'
          >
            <Input
              type='text'
              placeholder='Search Products...'
              bg='white'
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />

            <InputRightElement>
              <Icon as={IoSearchOutline} w='32px' h='32px' color='#717f95' />
            </InputRightElement>
          </InputGroup>
        )}

        <Tooltip
          label={user !== null ? 'Profile' : 'Login'}
          hasArrow
          placement='bottom'
        >
          <Box cursor='pointer' onClick={navigateToProfile}>
            {userId ? (
              <Flex alignItems='center' gap='4px'>
                <Icon
                  as={HiOutlineUser}
                  w='40px'
                  h='40px'
                  backgroundColor='white'
                  p='6px'
                  borderRadius='20%'
                  boxShadow='lg'
                />

                <Text
                  mb='0'
                  display={{ base: 'none', md: 'block' }}
                  fontWeight='500'
                >
                  {user?.firstname}
                </Text>
              </Flex>
            ) : (
              <Button
                bg='tranparent'
                color='black'
                letterSpacing='2px'
                borderRadius='0'
                display={{ base: 'none', md: 'flex' }}
                _hover={{ backgroundColor: '#f3f3f3' }}
              >
                Login
              </Button>
            )}
          </Box>
        </Tooltip>

        <Tooltip label='Wishlist' hasArrow placement='bottom'>
          <Box cursor='pointer' onClick={navigateToWishlist}>
            <Icon
              as={HiOutlineShoppingBag}
              w='40px'
              h='40px'
              backgroundColor='white'
              p='6px'
              borderRadius='20%'
              boxShadow='lg'
            />
          </Box>
        </Tooltip>

        <Tooltip label='Cart' placement='bottom' hasArrow>
          <Box cursor='pointer' onClick={navigateToCarts}>
            <Icon
              as={HiOutlineShoppingCart}
              w='40px'
              h='40px'
              position='relative'
              backgroundColor='white'
              p='6px'
              borderRadius='20%'
              boxShadow='lg'
            />

            <Text
              w='38px'
              fontWeight='500'
              position='absolute'
              top={{ base: '20px', md: '24px' }}
              right={{ base: '-10px', lg: '-2px', xl: '40px' }}
              transform='translate(-50%,-50%)'
            >
              {totalProducts}
            </Text>
          </Box>
        </Tooltip>
      </Flex>
    </Flex>
  );
};

export default Header;
