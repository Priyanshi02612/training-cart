import React from 'react';
import { IoBagRemove } from 'react-icons/io5';
import { Box, Flex, Icon, Image, Text } from '@chakra-ui/react';
import { useLocation, useNavigate } from 'react-router';

const CartProductDetails = ({ product, handleRemoveProduct }) => {
  const navigate = useNavigate();
  const { state } = useLocation();

  return (
    <Flex
      gap='40px'
      alignItems={{ base: 'normal', md: 'center' }}
      flexDir={{ base: 'column', md: 'row' }}
    >
      <Flex flexDir='row' alignItems='center' gap='20px' flex='1'>
        <Image
          src={product.thumbnail}
          alt='...'
          w={{ base: '120px', xl: '180px' }}
        />

        <Flex
          flex='1'
          flexWrap='wrap'
          flexDir={{ base: 'row', md: 'column' }}
          justifyContent={{
            base: 'space-between',
            md: 'normal',
          }}
          gap='12px'
        >
          <Text
            fontSize={{ base: '16px', md: '20px' }}
            mb='0'
            cursor='pointer'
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
              color='grey'
              mb='0'
            >
              ${product.price}
            </Text>

            <Text fontWeight='700' fontSize='20px' mb='0'>
              $
              {(
                product.price -
                ((product.discountPercentage * product.price) / 100).toFixed(2)
              ).toFixed(2)}
            </Text>

            <Text
              display={{ base: 'none', md: 'block' }}
              color='green'
              fontWeight='500'
              mb='0'
            >
              {product.discountPercentage}% off
            </Text>
          </Flex>

          {!state && (
            <Flex
              alignItems='center'
              gap='4px'
              onClick={() => handleRemoveProduct(product, product.productCount)}
            >
              <Icon
                as={IoBagRemove}
                w={{ base: '24px', md: '20px' }}
                h={{ base: '24px', md: '20px' }}
              />

              <Text
                display={{ base: 'none', md: 'block' }}
                mb='0'
                lineHeight='normal'
              >
                Remove product
              </Text>
            </Flex>
          )}
        </Flex>
      </Flex>

      <Box flex='1'>
        <Text>Price Details</Text>

        <hr />

        <Flex justifyContent='space-between'>
          <Text mb='0'>Quantity</Text>

          <Text mb='0'>{product.productCount}</Text>
        </Flex>

        <Flex justifyContent='space-between'>
          <Text mb='0'>Price</Text>

          <Text mb='0'>
            ${(product.price * product.productCount).toFixed(2)}
          </Text>
        </Flex>

        <Flex justifyContent='space-between'>
          <Text mb='0'>Discount</Text>

          <Text mb='0' color='green'>
            - $
            {(
              ((product.discountPercentage * product.price) / 100).toFixed(2) *
              product.productCount
            ).toFixed(2)}
          </Text>
        </Flex>

        <hr />

        <Flex justifyContent='space-between'>
          <Text mb='0'>Total Amount</Text>

          <Text mb='0'>
            $
            {(
              (product.price -
                ((product.discountPercentage * product.price) / 100).toFixed(
                  2
                )) *
              product.productCount
            ).toFixed(2)}
          </Text>
        </Flex>
      </Box>
    </Flex>
  );
};

export default CartProductDetails;
