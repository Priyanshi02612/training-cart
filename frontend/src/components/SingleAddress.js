import React from 'react';
import { Box, Tag, Text } from '@chakra-ui/react';

const SingleAddress = ({ address }) => {
  return (
    <Box>
      <Text color='gray.500' fontWeight='500' mb='12px'>
        {address.street}, {address.landmark}, {address.area}, {address.city},{' '}
        {address.state}, {address.country}, {address.pincode}.
      </Text>

      <Tag colorScheme={address.type === 'home' ? 'green' : 'blue'}>
        <Text mb='0'>{address.type}</Text>
      </Tag>
    </Box>
  );
};

export default SingleAddress;
