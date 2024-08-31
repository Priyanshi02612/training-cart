import { createContext, useCallback, useEffect, useState } from "react";
import {
  getAllProducts,
  getFilteredProductsByQuery,
} from "../services/product.service";
import useFetchData from "../hook/useFetchData";

export const SearchContext = createContext();

const SearchProvider = ({ children }) => {
  const { data: products } = useFetchData(getAllProducts);
  const [filteredProducts, setFilteredProducts] = useState(
    JSON.parse(localStorage.getItem('filteredProducts')) || []
  );
  const [selectedCategory, setSelectedCategory] = useState(
    localStorage.getItem('selectedCategory') || 'All'
  );
  const [searchValue, setSearchValue] = useState('');
  const { data: searchedProducts } = useFetchData(
    getFilteredProductsByQuery,
    searchValue
  );

  const handleSearchClick = () => {
    setFilteredProducts(searchedProducts);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const updateFilteredProducts = useCallback(() => {
    const filteredProductsByCategory =
      selectedCategory === 'All'
        ? products
        : products.filter((product) => product.category === selectedCategory);

    setFilteredProducts(filteredProductsByCategory);
  }, [selectedCategory, products]);

  useEffect(() => {
    updateFilteredProducts();
  }, [updateFilteredProducts]);

  useEffect(() => {
    localStorage.setItem('selectedCategory', selectedCategory);
    localStorage.setItem('filteredProducts', JSON.stringify(filteredProducts));
  }, [selectedCategory, filteredProducts]);

  return (
    <SearchContext.Provider
      value={{
        selectedCategory,
        handleCategoryChange,
        filteredProducts,
        searchValue,
        setSearchValue,
        handleSearchClick,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export default SearchProvider;
