import React from 'react';
import { Box, Flex, Table, Tbody, Text, Th, Thead, Tr } from '@chakra-ui/react';
import useWishList from '../hook/useWishList';
import WishListItem from '../components/WishListItem';

const WishList = () => {
  const { wishListProducts } = useWishList();

  return (
    <Box bg='#f3f3f3' p='40px'>
      <Text fontSize='32px'>My WishList</Text>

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
    </Box>
  );
};

export default WishList;
