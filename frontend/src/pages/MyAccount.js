import { Badge, Box, Button, Flex, Icon, Text } from '@chakra-ui/react';
import React, { useContext, useEffect, useState } from 'react';
import { FiUser } from 'react-icons/fi';
import { GrMapLocation } from 'react-icons/gr';
import { RiLock2Line } from 'react-icons/ri';
import { BsBoxSeam } from 'react-icons/bs';
import { LuLogOut } from 'react-icons/lu';
import { useNavigate } from 'react-router';
import AccountTabs from '../components/AccountTabs';
import { UserContext } from '../context/UserContext';
import { ProductContext } from '../context/ProductContext';

const pages = [
  {
    title: 'Profile',
    icon: FiUser,
    path: '/profile/',
  },
  {
    title: 'Orders',
    icon: BsBoxSeam,
    path: '/profile/orders',
  },
  {
    title: 'Addresses',
    icon: GrMapLocation,
    path: '/profile/address',
  },
  {
    title: 'Passwords',
    icon: RiLock2Line,
    path: '/profile/password',
  },
];

const MyAccount = () => {
  const navigate = useNavigate();
  const { user, setUser } = useContext(UserContext);
  const { setTotalProducts, setCart } = useContext(ProductContext);

  const [selectedTab, setSelectedTab] = useState(
    parseInt(localStorage.getItem('currentTab')) || 0
  );

  useEffect(() => {
    localStorage.setItem('currentTab', selectedTab);
  }, [selectedTab]);

  const handleTabChange = (tabIndex, page) => {
    setSelectedTab(tabIndex);
    navigate(page.path);
  };

  const handleLogOutUser = () => {
    localStorage.clear();
    navigate('/');
    setUser(null);
    setTotalProducts(0);
    setCart([]);
  };

  return (
    <Box className='account-shell startup-fade'>
      <Box className='hero-panel' p={{ base: '24px', md: '32px', xl: '40px' }} mb='24px'>
        <Flex
          justifyContent='space-between'
          alignItems={{ base: 'flex-start', md: 'center' }}
          flexDir={{ base: 'column', md: 'row' }}
          gap='16px'
        >
          <Box maxW='760px'>
            <Badge
              bg='rgba(37, 99, 235, 0.12)'
              color='#1d4ed8'
              borderRadius='999px'
              px='12px'
              py='6px'
              textTransform='none'
              mb='14px'
            >
              Account center
            </Badge>
            <Text as='h1' fontSize={{ base: '32px', lg: '48px' }} fontWeight='700' mb='8px'>
              Manage your profile, addresses, and security in one place.
            </Text>
            <Text color='#64748b' fontSize={{ base: '15px', md: '18px' }} mb='0'>
              Keep your information current so checkout, delivery, and future
              orders stay smooth.
            </Text>
          </Box>

          <Flex gap='12px' flexWrap='wrap'>
            <Box className='startup-pill'>{pages[selectedTab]?.title} active</Box>
            <Box className='startup-pill'>{user?.firstname || 'Account'} workspace</Box>
          </Flex>
        </Flex>
      </Box>

      <AccountTabs
        pages={pages}
        selectedTab={selectedTab}
        handleTabChange={handleTabChange}
        handleLogOutUser={handleLogOutUser}
      />

      <Button
        mt='18px'
        bg='white'
        color='#0f172a'
        border='1px solid'
        borderColor='rgba(248, 113, 113, 0.28)'
        borderRadius='18px'
        _hover={{ bg: '#fff1f2' }}
        display={{ base: 'flex', lg: 'none' }}
        onClick={handleLogOutUser}
        leftIcon={<Icon as={LuLogOut} />}
      >
        Log out
      </Button>
    </Box>
  );
};

export default MyAccount;
