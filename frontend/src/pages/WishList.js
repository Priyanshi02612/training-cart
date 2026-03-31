import React, { useContext } from 'react';
import {
  Badge,
  Box,
  Flex,
  Image,
  Table,
  Tbody,
  Text,
  Th,
  Thead,
  Tr,
} from '@chakra-ui/react';
import useWishList from '../hook/useWishList';
import WishListItem from '../components/WishListItem';
import noData from '../assets/empty-cart.png';
import { UserContext } from '../context/UserContext';

const WishList = () => {
  const { userId } = useContext(UserContext);
  const { wishListProducts } = useWishList();

  return (
    <Box className='wishlist-shell startup-fade'>
      <Box className='hero-panel' p={{ base: '24px', md: '32px', xl: '40px' }} mb='24px'>
        <Flex
          justifyContent='space-between'
          alignItems={{ base: 'flex-start', md: 'center' }}
          flexDir={{ base: 'column', md: 'row' }}
          gap='16px'
        >
          <Box maxW='760px'>
            <Badge
              bg='rgba(37, 99, 235, 0.12)'
              color='#1d4ed8'
              borderRadius='999px'
              px='12px'
              py='6px'
              textTransform='none'
              mb='14px'
            >
              Saved products
            </Badge>
            <Text as='h1' fontSize={{ base: '32px', lg: '48px' }} fontWeight='700' mb='8px'>
              Keep your favorite products close and ready.
            </Text>
            <Text color='#64748b' fontSize={{ base: '15px', md: '18px' }} mb='0'>
              Review saved items, check availability, and move them into your cart
              whenever you are ready.
            </Text>
          </Box>

          <Box className='startup-pill'>
            {wishListProducts.length} saved item{wishListProducts.length !== 1 ? 's' : ''}
          </Box>
        </Flex>
      </Box>

      {wishListProducts.length > 0 ? (
        <Box className='wishlist-card wishlist-table-shell' p={{ base: '12px', md: '20px' }}>
          <Table className='wishlist-table'>
            <Thead>
              <Tr borderBottom='1px solid' borderBottomColor='rgba(148, 163, 184, 0.22)'>
                <Th color='#64748b' fontSize='12px' textTransform='uppercase' letterSpacing='0.08em'>
                  Product
                </Th>
                <Th color='#64748b' fontSize='12px' textTransform='uppercase' letterSpacing='0.08em'>
                  Price
                </Th>
                <Th color='#64748b' fontSize='12px' textTransform='uppercase' letterSpacing='0.08em'>
                  Stock status
                </Th>
                <Th color='#64748b' fontSize='12px' textTransform='uppercase' letterSpacing='0.08em'>
                  Action
                </Th>
              </Tr>
            </Thead>

            <Tbody>
              {wishListProducts?.map((product, index) => (
                <WishListItem product={product} key={index} />
              ))}
            </Tbody>
          </Table>
        </Box>
      ) : (
        <Flex
          alignItems='center'
          justifyContent='center'
          mt='20px'
          flexDir='column'
          className='section-panel startup-empty'
          p='32px'
        >
          <Image src={noData} w={{ base: '240px', md: '300px' }} />
          <Text fontSize={{ base: '28px', md: '34px' }} mt='12px' color='#0f172a' fontWeight='700'>
            {userId ? 'Your wishlist is empty!' : 'Please login to view your wishlist!'}
          </Text>
          <Text color='#64748b' mb='0' textAlign='center'>
            {userId
              ? 'Save products you want to revisit and they will appear here.'
              : 'Sign in to save products and keep your favorites synced.'}
          </Text>
        </Flex>
      )}
    </Box>
  );
};

export default WishList;
