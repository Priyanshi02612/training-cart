import React from 'react';
import { Box, Tag, Text } from '@chakra-ui/react';

const SingleAddress = ({ address }) => {
  return (
    <Box mt='12px'>
      <Text color='#64748b' fontWeight='500' mb='12px' lineHeight='1.7'>
        {address.street}, {address.landmark}, {address.area}, {address.city},{' '}
        {address.state}, {address.country}, {address.pincode}.
      </Text>

      <Tag
        bg={address.type === 'home' ? 'rgba(15, 159, 110, 0.12)' : 'rgba(37, 99, 235, 0.12)'}
        color={address.type === 'home' ? '#0f9f6e' : '#2563eb'}
        borderRadius='999px'
        px='12px'
        py='8px'
        textTransform='capitalize'
        fontWeight='700'
      >
        <Text mb='0'>{address.type}</Text>
      </Tag>
    </Box>
  );
};

export default SingleAddress;
