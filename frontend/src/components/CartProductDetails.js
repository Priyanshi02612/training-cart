import React from 'react';
import { IoBagRemove } from 'react-icons/io5';
import { Box, Button, Divider, Flex, Icon, Image, Text } from '@chakra-ui/react';
import { useLocation, useNavigate } from 'react-router';

const CartProductDetails = ({ product, handleRemoveProduct }) => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const discountedPrice = (
    product.price -
    ((product.discountPercentage * product.price) / 100).toFixed(2)
  ).toFixed(2);
  const discountAmount = (
    ((product.discountPercentage * product.price) / 100).toFixed(2) *
    product.productCount
  ).toFixed(2);
  const totalAmount = (discountedPrice * product.productCount).toFixed(2);

  return (
    <Flex
      gap='24px'
      alignItems={{ base: 'normal', lg: 'center' }}
      flexDir={{ base: 'column', lg: 'row' }}
      className='cart-item-card'
      p={{ base: '18px', md: '24px' }}
    >
      <Flex flexDir='row' alignItems='center' gap='20px' flex='1'>
        <Image
          src={product.thumbnail}
          alt={product.title}
          w={{ base: '110px', md: '140px', xl: '160px' }}
          h={{ base: '110px', md: '140px', xl: '160px' }}
          objectFit='cover'
          borderRadius='20px'
          bg='white'
          border='1px solid rgba(148, 163, 184, 0.18)'
        />

        <Flex
          flex='1'
          flexWrap='wrap'
          flexDir='column'
          justifyContent={{
            base: 'space-between',
            md: 'normal',
          }}
          gap='12px'
        >
          <Text
            fontSize={{ base: '18px', md: '22px' }}
            mb='0'
            cursor='pointer'
            fontWeight='700'
            onClick={() =>
              navigate(`/products/:${product.title}`, {
                state: { product },
              })
            }
          >
            {product.title}
          </Text>

          <Flex flexWrap='wrap' alignItems='center' gap='8px'>
            <Text
              display={{ base: 'none', md: 'block' }}
              textDecoration='line-through'
              color='#94a3b8'
              mb='0'
            >
              ${product.price}
            </Text>

            <Text fontWeight='800' fontSize='26px' mb='0' color='#0f172a'>
              ${discountedPrice}
            </Text>

            <Text
              color='#0f9f6e'
              fontWeight='700'
              mb='0'
              bg='rgba(15, 159, 110, 0.12)'
              px='10px'
              py='4px'
              borderRadius='999px'
              fontSize='13px'
            >
              {product.discountPercentage}% off
            </Text>
          </Flex>

          <Text color='#64748b' mb='0'>
            Quantity selected: {product.productCount}
          </Text>

          {!state && (
            <Button
              alignItems='center'
              gap='8px'
              onClick={() => handleRemoveProduct(product, product.productCount)}
              width='fit-content'
              bg='rgba(255,255,255,0.8)'
              border='1px solid'
              borderColor='rgba(148, 163, 184, 0.2)'
              borderRadius='14px'
              _hover={{ bg: '#fff1f2', borderColor: '#fecdd3' }}
              leftIcon={
                <Icon
                  as={IoBagRemove}
                  w={{ base: '24px', md: '20px' }}
                  h={{ base: '24px', md: '20px' }}
                />
              }
            >
              Remove product
            </Button>
          )}
        </Flex>
      </Flex>

      <Box
        w={{ base: '100%', lg: '280px' }}
        bg='rgba(248, 250, 252, 0.9)'
        border='1px solid rgba(148, 163, 184, 0.18)'
        borderRadius='20px'
        p='18px'
      >
        <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='8px'>
          Price details
        </Text>

        <Divider mb='14px' borderColor='rgba(148, 163, 184, 0.18)' />

        <Flex justifyContent='space-between' mb='10px'>
          <Text mb='0' color='#64748b'>Quantity</Text>
          <Text mb='0' fontWeight='700'>{product.productCount}</Text>
        </Flex>

        <Flex justifyContent='space-between' mb='10px'>
          <Text mb='0' color='#64748b'>Price</Text>
          <Text mb='0' fontWeight='700'>
            ${(product.price * product.productCount).toFixed(2)}
          </Text>
        </Flex>

        <Flex justifyContent='space-between' mb='10px'>
          <Text mb='0' color='#64748b'>Discount</Text>
          <Text mb='0' color='#0f9f6e' fontWeight='700'>
            - ${discountAmount}
          </Text>
        </Flex>

        <Divider my='14px' borderColor='rgba(148, 163, 184, 0.18)' />

        <Flex justifyContent='space-between'>
          <Text mb='0' fontWeight='700'>Total Amount</Text>
          <Text mb='0' fontWeight='800' fontSize='18px'>
            ${totalAmount}
          </Text>
        </Flex>
      </Box>
    </Flex>
  );
};

export default CartProductDetails;
