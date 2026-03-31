import React from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';

const OrderPage = () => {
  return (
    <Box className='account-section-card' p={{ base: '18px', md: '24px' }}>
      <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='8px'>
        Orders
      </Text>
      <Text fontSize={{ base: '26px', md: '32px' }} fontWeight='700' mb='8px'>
        Order history
      </Text>
      <Text color='#64748b' mb='22px'>
        Review previous purchases and track upcoming order improvements here.
      </Text>

      <Flex
        alignItems='center'
        justifyContent='center'
        flexDir='column'
        gap='12px'
        p='36px'
        borderRadius='22px'
        bg='rgba(248,250,252,0.92)'
        border='1px dashed rgba(148, 163, 184, 0.3)'
      >
        <Text fontSize='20px' fontWeight='700' mb='0'>
          Orders are coming soon
        </Text>
        <Text color='#64748b' textAlign='center' mb='0' maxW='520px'>
          This section is ready for a richer order timeline once order history is
          connected to the account workspace.
        </Text>
      </Flex>
    </Box>
  );
};

export default OrderPage;
