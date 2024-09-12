import { Box } from '@chakra-ui/react';
import React from 'react';
import { Outlet } from 'react-router';
import ProductProvider from '../context/ProductContext';
import SearchProvider from '../context/SearchContext';
import PaymentProvider from '../context/PaymentContext';
import Header from './Header';

const AppLayout = () => {
  return (
    <Box
      position='relative'
      h='100vh'
      overflowY='scroll'
      style={{ scrollbarWidth: 'none' }}
    >
      <ProductProvider>
        <SearchProvider>
          <PaymentProvider>
            <Header />
            <Outlet />
          </PaymentProvider>
        </SearchProvider>
      </ProductProvider>
    </Box>
  );
};

export default AppLayout;
