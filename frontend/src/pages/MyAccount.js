import { Box, Button, Text } from '@chakra-ui/react';
import React, { useContext, useEffect, useState } from 'react';
import { FiUser } from 'react-icons/fi';
import { GrMapLocation } from 'react-icons/gr';
import { RiLock2Line } from 'react-icons/ri';
import { BsBoxSeam } from 'react-icons/bs';
import { useNavigate } from 'react-router';
import AccountAccordion from '../components/AccountAccordion';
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
  const { setUser } = useContext(UserContext);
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
    <Box bg='#f3f3f3' p='40px'>
      <Text fontSize='32px'>My Account</Text>

      <AccountTabs
        pages={pages}
        selectedTab={selectedTab}
        handleTabChange={handleTabChange}
        handleLogOutUser={handleLogOutUser}
      />

      <Button
        m='20px auto'
        bg='black'
        color='whitesmoke'
        letterSpacing='2px'
        borderRadius='0'
        _hover={{ backgroundColor: '#463f3f' }}
        display={{ base: 'flex', lg: 'none' }}
        onClick={handleLogOutUser}
      >
        LogOut
      </Button>
    </Box>
  );
};

export default MyAccount;
