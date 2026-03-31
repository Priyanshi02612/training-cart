import React, { useContext } from "react";
import { SearchContext } from "../context/SearchContext";
import { Text } from '@chakra-ui/react';

const ProductCategory = ({ category }) => {
  const { selectedCategory, handleCategoryChange } = useContext(SearchContext);
  return (
    <Text
      w='100%'
      textAlign='left'
      p='12px 16px'
      cursor='pointer'
      mb='0'
      borderRadius='18px'
      color='#475569'
      fontWeight='600'
      className={`list-group-item ${
        selectedCategory === category.slug ? 'active-category' : ''
      }`}
      onClick={() => handleCategoryChange(category.slug)}
    >
      {category.name}
    </Text>
  );
};

export default ProductCategory;
