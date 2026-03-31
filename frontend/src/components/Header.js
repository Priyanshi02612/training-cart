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
  Badge,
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
    <Box className='startup-header'>
      <Flex
        w='min(1440px, calc(100% - 32px))'
        mx='auto'
        py={{ base: '14px', md: '18px' }}
        gap={{ base: '12px', md: '24px' }}
        alignItems='center'
        justifyContent='space-between'
        flexWrap='wrap'
      >
        <Flex
          alignItems='center'
          cursor='pointer'
          onClick={() => navigate('/')}
          gap='14px'
          minW='fit-content'
        >
          <Flex
            alignItems='center'
            justifyContent='center'
            w={{ base: '48px', md: '56px' }}
            h={{ base: '48px', md: '56px' }}
            borderRadius='18px'
            bg='linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)'
            boxShadow='0 18px 36px rgba(37, 99, 235, 0.28)'
          >
            <Image src={logo} w={{ base: '28px', md: '34px' }} />
          </Flex>

          <Box>
            <Text
              mb='0'
              color='#0f172a'
              fontSize={{ base: '24px', md: '30px' }}
              fontFamily="'Space Grotesk', sans-serif"
              fontWeight='700'
              letterSpacing='-0.04em'
            >
              SwiftCart
            </Text>
            <Text mb='0' color='#64748b' fontSize='13px' fontWeight='600'>
              Modern commerce workspace
            </Text>
          </Box>
        </Flex>

        <Flex flex='1' gap='12px' alignItems='center' justifyContent='end' flexWrap='wrap'>
        {(location.pathname === '/' || location.pathname === '/cartpage') && (
          <InputGroup
            maxW='480px'
            display={{ base: 'none', md: 'block' }}
          >
            <Input
              type='text'
              placeholder='Search products, brands, categories...'
              bg='rgba(255,255,255,0.88)'
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              border='1px solid'
              borderColor='rgba(148, 163, 184, 0.24)'
              borderRadius='18px'
              h='54px'
              pl='18px'
              _placeholder={{ color: '#94a3b8' }}
              _focusVisible={{
                borderColor: '#2563eb',
                boxShadow: '0 0 0 4px rgba(37, 99, 235, 0.12)',
              }}
            />

            <InputRightElement>
              <Icon as={IoSearchOutline} w='22px' h='22px' color='#64748b' />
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
              <Flex
                alignItems='center'
                gap='10px'
                px='12px'
                py='10px'
                borderRadius='18px'
                bg='rgba(255,255,255,0.76)'
                border='1px solid rgba(148, 163, 184, 0.18)'
              >
                <Icon
                  as={HiOutlineUser}
                  w='38px'
                  h='38px'
                  backgroundColor='#eff6ff'
                  color='#2563eb'
                  p='8px'
                  borderRadius='14px'
                />

                <Text mb='0' display={{ base: 'none', md: 'block' }} fontWeight='700'>
                  {user?.firstname}
                </Text>
              </Flex>
            ) : (
              <Button
                bg='white'
                color='#0f172a'
                border='1px solid'
                borderColor='rgba(148, 163, 184, 0.2)'
                borderRadius='18px'
                display={{ base: 'none', md: 'flex' }}
                px='20px'
                _hover={{ backgroundColor: '#f8fafc' }}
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
              w='46px'
              h='46px'
              backgroundColor='rgba(255,255,255,0.84)'
              border='1px solid rgba(148, 163, 184, 0.18)'
              p='10px'
              borderRadius='18px'
              color='#0f172a'
            />
          </Box>
        </Tooltip>

        <Tooltip label='Cart' placement='bottom' hasArrow>
          <Box cursor='pointer' onClick={navigateToCarts} position='relative'>
            <Icon
              as={HiOutlineShoppingCart}
              w='46px'
              h='46px'
              backgroundColor='#0f172a'
              color='white'
              p='10px'
              borderRadius='18px'
              boxShadow='0 18px 36px rgba(15, 23, 42, 0.18)'
            />

            <Badge
              position='absolute'
              top='-6px'
              right='-6px'
              minW='24px'
              h='24px'
              borderRadius='999px'
              display='flex'
              alignItems='center'
              justifyContent='center'
              px='6px'
              color='white'
              bg='linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)'
              fontSize='11px'
              fontWeight='800'
              boxShadow='0 12px 24px rgba(37, 99, 235, 0.28)'
            >
              {totalProducts}
            </Badge>

            <Text
              display={{ base: 'none', xl: 'block' }}
              ml='14px'
              mb='0'
              fontWeight='700'
              position='absolute'
              top='50%'
              left='100%'
              transform='translateY(-50%)'
              whiteSpace='nowrap'
            >
              Cart
            </Text>
          </Box>
        </Tooltip>
      </Flex>
      </Flex>
    </Box>
  );
};

export default Header;
