import {
  Button,
  Flex,
  Icon,
  Image,
  Spinner,
  Td,
  Text,
  Tr,
} from '@chakra-ui/react';
import React from 'react';
import { FaCartPlus, FaTrash } from 'react-icons/fa';
import useCount from '../hook/useCount';
import useWishList from '../hook/useWishList';

const WishListItem = ({ product }) => {
  const { addToCartHandler } = useCount(product);
  const { removeFromWishlist, removing } = useWishList();

  return (
    <Tr borderBottom='2px solid' borderBottomColor='lightgrey'>
      <Td>
        <Flex
          alignItems='center'
          gap='12px'
          flexWrap={{ base: 'wrap', md: 'nowrap' }}
          justifyContent={{ base: 'center', md: 'normal' }}
        >
          <Image src={product.thumbnail} w='100px' h='100px' />

          <Text
            mb='0'
            textAlign={{ base: 'center', md: 'left' }}
            noOfLines={{ base: '2', md: '1' }}
          >
            {product.title}
          </Text>
        </Flex>
      </Td>

      <Td color='green' fontWeight='bold'>
        ${product.price}
      </Td>

      <Td
        color={
          product.availabilityStatus === 'In Stock'
            ? 'black'
            : product.availabilityStatus === 'Low Stock'
            ? '#c98700'
            : 'red'
        }
        fontWeight='500'
      >
        {product.availabilityStatus}
      </Td>

      <Td>
        <Flex
          justifyContent={{ base: 'center', lg: 'space-between' }}
          alignItems='center'
          gap={{ base: '20px', md: '40px' }}
        >
          <Button
            bg='black'
            display={{ base: 'none', md: 'flex' }}
            color='whitesmoke'
            letterSpacing='2px'
            borderRadius='0'
            _hover={{ backgroundColor: '#463f3f' }}
            onClick={addToCartHandler}
          >
            Add To Cart
          </Button>

          <Icon
            as={FaCartPlus}
            w='20px'
            h='20px'
            display={{ base: 'block', md: 'none' }}
            onClick={addToCartHandler}
          />

          {removing ? (
            <Spinner size='sm' />
          ) : (
            <Icon
              as={FaTrash}
              opacity='0.2'
              _hover={{ opacity: 1 }}
              cursor='pointer'
              onClick={() => removeFromWishlist(product._id)}
            />
          )}
        </Flex>
      </Td>
    </Tr>
  );
};

export default WishListItem;
