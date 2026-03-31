import React from 'react';
import { Box, Divider, Flex, Text } from '@chakra-ui/react';

const OrderDetail = ({ product }) => {
  const discountAmount = (
    ((product.discountPercentage * product.price) / 100).toFixed(2) *
    product.productCount
  ).toFixed(2);
  const totalAmount = (
    (product.price -
      ((product.discountPercentage * product.price) / 100).toFixed(2)) *
    product.productCount
  ).toFixed(2);

  return (
    <Box className='order-detail-card' p='18px'>
      <Text fontSize='18px' fontWeight='700' mb='12px' noOfLines={2}>
        {product.title}
      </Text>

      <Divider mb='12px' borderColor='rgba(148, 163, 184, 0.18)' />

      <Flex justifyContent='space-between' mb='8px'>
        <Text mb='0' color='#64748b'>Quantity</Text>
        <Text mb='0' fontWeight='700'>{product.productCount}</Text>
      </Flex>

      <Flex justifyContent='space-between' mb='8px'>
        <Text mb='0' color='#64748b'>Price</Text>
        <Text mb='0' fontWeight='700'>
          ${(product.price * product.productCount).toFixed(2)}
        </Text>
      </Flex>

      <Flex justifyContent='space-between' mb='8px'>
        <Text mb='0' color='#64748b'>Discount</Text>
        <Text mb='0' color='#0f9f6e' fontWeight='700'>
          - ${discountAmount}
        </Text>
      </Flex>

      <Divider my='12px' borderColor='rgba(148, 163, 184, 0.18)' />

      <Flex justifyContent='space-between'>
        <Text mb='0' fontWeight='700'>Total amount</Text>
        <Text mb='0' fontWeight='800'>${totalAmount}</Text>
      </Flex>
    </Box>
  );
};

export default OrderDetail;
