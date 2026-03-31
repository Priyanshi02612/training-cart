import { Box } from '@chakra-ui/react';
import React from 'react';
import { Outlet } from 'react-router';
import ProductProvider from '../context/ProductContext';
import SearchProvider from '../context/SearchContext';
import PaymentProvider from '../context/PaymentContext';
import Header from './Header';
import UserProvider from '../context/UserContext';

const AppLayout = () => {
  return (
    <Box
      position='relative'
      minH='100vh'
      className='app-shell'
    >
      <UserProvider>
        <ProductProvider>
          <SearchProvider>
            <PaymentProvider>
              <Header />
              <Outlet />
            </PaymentProvider>
          </SearchProvider>
        </ProductProvider>
      </UserProvider>
    </Box>
  );
};

export default AppLayout;
