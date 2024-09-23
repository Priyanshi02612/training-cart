import React, { useContext } from 'react';
import Product from '../components/Product';
import useFetchData from '../hook/useFetchData';
import { getAllProductsCategories } from '../services/product.service';
import { SearchContext } from '../context/SearchContext';
import noDataFound from '../assets/no-data-found.jpg';
import {
  Box,
  Flex,
  Image,
  Input,
  Select,
  SimpleGrid,
  Spinner,
  Text,
  useToast,
} from '@chakra-ui/react';
import CategoryBar from '../components/CategoryBar';

const PageContent = () => {
  const {
    isLoading,
    data: categories,
    error,
  } = useFetchData(getAllProductsCategories);

  const {
    filteredProducts,
    selectedCategory,
    handleCategoryChange,
    searchValue,
    setSearchValue,
  } = useContext(SearchContext);

  const toast = useToast();

  if (error) {
    toast({
      title: 'Error',
      status: 'error',
      isClosable: true,
      duration: 2000,
    });
  }

  return (
    <Box p='20px'>
      <Input
        type='text'
        placeholder='Search Products...'
        bg='white'
        display={{ base: 'block', md: 'none' }}
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />

      <Select
        display={{ base: 'block', md: 'none' }}
        my='12px'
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

      <Flex gap='20px' justifyContent={{ base: 'center', md: 'normal' }}>
        <CategoryBar />

        {isLoading ? (
          <Flex alignItems='center' justifyContent='center' w='100%' h='80vh'>
            <Spinner size='lg' />
          </Flex>
        ) : filteredProducts.length === 0 ? (
          <Flex
            alignItems='center'
            justifyContent='center'
            w='100%'
            flexDir='column'
            gap='20px'
          >
            <Image
              w='25%'
              className='cart-empty'
              src={noDataFound}
              alt='no data found'
            />

            <Text fontSize='32px'>No data found!</Text>
          </Flex>
        ) : (
          <Box position='sticky' flex='1'>
            <SimpleGrid
              columns={{ base: '1', lg: '3', xl: '4', '2xl': '5' }}
              spacing='2'
              position='sticky'
              className='product-container'
            >
              {filteredProducts?.map((product) => (
                <Product product={product} key={product.id} />
              ))}
            </SimpleGrid>
          </Box>
        )}
      </Flex>
    </Box>
  );
};

export default PageContent;
