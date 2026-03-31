import React, { useContext } from 'react';
import ProductCategory from './ProductCategory';
import useFetchData from '../hook/useFetchData';
import { getAllProductsCategories } from '../services/product.service';
import { SearchContext } from '../context/SearchContext';
import { Flex, Spinner, Text } from '@chakra-ui/react';

const CategoryBar = () => {
  const { data: categories, isLoading } = useFetchData(
    getAllProductsCategories
  );

  const { selectedCategory, handleCategoryChange } = useContext(SearchContext);

  return (
    <Flex
      flexDirection='column'
      alignItems='stretch'
      className='categories'
      border='1px solid'
      borderColor='rgba(148, 163, 184, 0.18)'
      borderRadius='24px'
      w={{ base: '140px', xl: '240px' }}
      bg='rgba(255,255,255,0.82)'
      boxShadow='0 20px 55px rgba(15, 23, 42, 0.08)'
      overflow='hidden'
      display={{ base: 'none', md: 'flex' }}
      p='8px'
      gap='4px'
      maxH='calc(100vh - 172px)'
    >
      {isLoading ? (
        <Flex alignItems='center' justifyContent='center' w='100%' h='80vh'>
          <Spinner size='lg' />
        </Flex>
      ) : (
        <>
          <Text
            textAlign='left'
            w='100%'
            cursor='pointer'
            p='12px 16px'
            mb='0'
            borderRadius='18px'
            fontWeight='700'
            color='#334155'
            className={selectedCategory === 'All' ? 'active-category' : ''}
            onClick={() => handleCategoryChange('All')}
          >
            All
          </Text>

          {categories?.map((category, index) => (
            <ProductCategory key={index} category={category} />
          ))}
        </>
      )}
    </Flex>
  );
};

export default CategoryBar;
