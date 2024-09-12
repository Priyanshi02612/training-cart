import React, { useContext } from 'react';
import Product from './Product';
import useFetchData from '../hook/useFetchData';
import { getAllProductsCategories } from '../services/product.service';
import { SearchContext } from '../context/SearchContext';
import noDataFound from '../assets/no-data-found.jpg';
import {
  Box,
  Flex,
  Image,
  Select,
  SimpleGrid,
  Spinner,
  Text,
} from '@chakra-ui/react';
import CategoryBar from './CategoryBar';

const PageContent = () => {
  const {
    isLoading,
    error,
    data: categories,
  } = useFetchData(getAllProductsCategories);

  const { filteredProducts, selectedCategory, handleCategoryChange } =
    useContext(SearchContext);

  if (error) {
    return (
      <div className='container-fluid h2 text-center mt-5 p-5 text-secondary d-flex flex-column align-items-center justify-content-center'>
        <img
          className='img-fluid w-25 cart-empty'
          src={noDataFound}
          alt='no data found'
        />
        <span>Error while fetching details....</span>
      </div>
    );
  }

  return (
    <Box p='20px'>
      <Select
        display={{ base: 'block', md: 'none' }}
        mb='12px'
        onChange={(e) => handleCategoryChange(e.target.value)}
        value={selectedCategory}
      >
        <option
          value={'All'}
          className={`${selectedCategory === 'All' ? 'active-category' : ''}`}
        >
          All
        </option>

        {categories?.map((category) => (
          <option
            value={category.slug}
            key={category.name}
            className={`${
              selectedCategory === category.slug ? 'active-category' : ''
            }`}
          >
            {category.name}
          </option>
        ))}
      </Select>

      <Flex gap='20px' px='20px'>
        <CategoryBar />

        {isLoading ? (
          <Flex>
            <Spinner size='lg' />
          </Flex>
        ) : filteredProducts.length > 0 ? (
          <Box position='sticky'>
            <SimpleGrid
              columns={{ base: '1', lg: '2', xl: '3', '2xl': '5' }}
              spacing='7'
              position='sticky'
              className='product-container'
            >
              {filteredProducts?.map((product) => (
                <Box key={product.id}>
                  <Product product={product} />
                </Box>
              ))}
            </SimpleGrid>
          </Box>
        ) : (
          <Flex alignItems='center' justifyContent='center'>
            <Image
              w='25%'
              className='cart-empty'
              src={noDataFound}
              alt='no data found'
            />
            <Text>No matched data...</Text>
          </Flex>
        )}
      </Flex>
    </Box>
  );
};

export default PageContent;
