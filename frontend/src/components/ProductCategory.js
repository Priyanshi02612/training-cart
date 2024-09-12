import React, { useContext } from "react";
import { SearchContext } from "../context/SearchContext";
import { Text } from '@chakra-ui/react';

const ProductCategory = ({ category }) => {
  const { selectedCategory, handleCategoryChange } = useContext(SearchContext);
  return (
    <Text
      w='100%'
      textAlign='center'
      p='8px 16px'
      cursor='pointer'
      mb='0'
      borderBottom='1px solid'
      borderBottomColor='lightgray'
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
