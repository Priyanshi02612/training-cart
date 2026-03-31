import {
  Badge,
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
import { useNavigate } from 'react-router';
import useCount from '../hook/useCount';
import useWishList from '../hook/useWishList';

const WishListItem = ({ product }) => {
  const navigate = useNavigate();
  const { addToCartHandler } = useCount(product);
  const { removeFromWishlist, removing } = useWishList();

  const stockColor =
    product.availabilityStatus === 'In Stock'
      ? { bg: 'rgba(15, 159, 110, 0.12)', color: '#0f9f6e' }
      : product.availabilityStatus === 'Low Stock'
      ? { bg: 'rgba(201, 135, 0, 0.12)', color: '#c98700' }
      : { bg: 'rgba(220, 38, 38, 0.12)', color: '#dc2626' };

  return (
    <Tr className='wishlist-row'>
      <Td borderBottom='1px solid' borderBottomColor='rgba(148, 163, 184, 0.16)' py='18px'>
        <Flex
          alignItems='center'
          gap='14px'
          flexWrap={{ base: 'wrap', md: 'nowrap' }}
          justifyContent={{ base: 'center', md: 'normal' }}
        >
          <Image
            src={product.thumbnail}
            w='96px'
            h='96px'
            borderRadius='18px'
            objectFit='cover'
            border='1px solid rgba(148, 163, 184, 0.18)'
            bg='white'
            cursor='pointer'
            onClick={() =>
              navigate(`/products/:${product.title}`, {
                state: { product },
              })
            }
          />

          <Flex flexDir='column' gap='6px'>
            <Text
              mb='0'
              textAlign={{ base: 'center', md: 'left' }}
              fontWeight='700'
              color='#0f172a'
              cursor='pointer'
              onClick={() =>
                navigate(`/products/:${product.title}`, {
                  state: { product },
                })
              }
            >
              {product.title}
            </Text>
            <Text mb='0' color='#64748b' fontSize='14px' noOfLines={2}>
              {product.description}
            </Text>
          </Flex>
        </Flex>
      </Td>

      <Td borderBottom='1px solid' borderBottomColor='rgba(148, 163, 184, 0.16)'>
        <Text color='#0f9f6e' fontWeight='800' fontSize='22px' mb='0'>
          ${product.price}
        </Text>
      </Td>

      <Td borderBottom='1px solid' borderBottomColor='rgba(148, 163, 184, 0.16)'>
        <Badge
          bg={stockColor.bg}
          color={stockColor.color}
          textTransform='none'
          borderRadius='999px'
          px='10px'
          py='6px'
          fontSize='12px'
        >
          {product.availabilityStatus}
        </Badge>
      </Td>

      <Td borderBottom='1px solid' borderBottomColor='rgba(148, 163, 184, 0.16)'>
        <Flex
          justifyContent={{ base: 'center', lg: 'space-between' }}
          alignItems='center'
          gap='14px'
          flexWrap='wrap'
        >
          <Button
            bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
            display={{ base: 'none', md: 'flex' }}
            color='white'
            borderRadius='16px'
            _hover={{ backgroundColor: '#1d4ed8' }}
            onClick={addToCartHandler}
            leftIcon={<FaCartPlus />}
            boxShadow='0 14px 28px rgba(37, 99, 235, 0.18)'
          >
            Add to cart
          </Button>

          <Button
            display={{ base: 'flex', md: 'none' }}
            bg='rgba(37, 99, 235, 0.12)'
            color='#2563eb'
            borderRadius='14px'
            onClick={addToCartHandler}
            minW='42px'
            h='42px'
            p='0'
          >
            <Icon as={FaCartPlus} w='18px' h='18px' />
          </Button>

          {removing ? (
            <Spinner size='sm' />
          ) : (
            <Button
              bg='rgba(255,255,255,0.86)'
              color='#dc2626'
              border='1px solid'
              borderColor='rgba(248, 113, 113, 0.25)'
              borderRadius='16px'
              _hover={{ bg: '#fff1f2' }}
              onClick={() => removeFromWishlist(product._id)}
              leftIcon={<FaTrash />}
            >
              Remove
            </Button>
          )}
        </Flex>
      </Td>
    </Tr>
  );
};

export default WishListItem;
