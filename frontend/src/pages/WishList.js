import React, { useContext } from 'react';
import {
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
    <Box bg='#f3f3f3' p='40px'>
      <Text fontSize='32px'>My WishList</Text>

      {wishListProducts.length > 0 ? (
        <Flex justifyContent='center'>
          <Table w={{ base: '100%', xl: '75%' }} className='wishlist-table'>
            <Thead>
              <Tr
                borderTop='2px'
                borderBottom='2px'
                borderStyle='solid'
                borderColor='lightgrey'
              >
                <Th>Product</Th>
                <Th>Price</Th>
                <Th>Stock Status</Th>
                <Th>Action</Th>
              </Tr>
            </Thead>

            <Tbody>
              {wishListProducts?.map((product, index) => (
                <WishListItem product={product} key={index} />
              ))}
            </Tbody>
          </Table>
        </Flex>
      ) : (
        <Flex
          alignItems='center'
          justifyContent='center'
          mt='20px'
          flexDir='column'
        >
          <Image src={noData} />
          <Text fontSize='24px' mt='20px' color='grey'>
            {userId
              ? 'Your wishlist is empty!'
              : 'Please login to view your wishlist!'}
          </Text>
        </Flex>
      )}
    </Box>
  );
};

export default WishList;
