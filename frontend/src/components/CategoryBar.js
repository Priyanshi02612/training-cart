import React, { useContext } from 'react';
import ProductCategory from './ProductCategory';
import useFetchData from '../hook/useFetchData';
import { getAllProductsCategories } from '../services/product.service';
import { SearchContext } from '../context/SearchContext';
import { Flex, Text } from '@chakra-ui/react';

const CategoryBar = () => {
  const { data: categories } = useFetchData(getAllProductsCategories);

  const { selectedCategory, handleCategoryChange } = useContext(SearchContext);

  return (
    <Flex
      flexDirection='column'
      alignItems='center'
      className='categories'
      border='1px solid'
      borderColor='lightgray'
      w='200px'
      bg='white'
      display={{ base: 'none', md: 'flex' }}
    >
      <Text
        textAlign='center'
        w='100%'
        cursor='pointer'
        p='8px 16px'
        mb='0'
        borderBottom='1px solid'
        borderBottomColor='lightgray'
        className={selectedCategory === 'All' ? 'active-category' : ''}
        onClick={() => handleCategoryChange('All')}
      >
        All
      </Text>
      {categories?.map((category, index) => (
        <ProductCategory key={index} category={category} />
      ))}
    </Flex>
  );
};

export default CategoryBar;
