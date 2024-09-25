import { createContext, useCallback, useEffect, useState } from 'react';
import { getAllProducts } from '../services/product.service';
import useFetchData from '../hook/useFetchData';

export const SearchContext = createContext();

const SearchProvider = ({ children }) => {
  const { data: products } = useFetchData(getAllProducts);
  const [filteredProducts, setFilteredProducts] = useState(
    JSON.parse(localStorage.getItem('filteredProducts')) || products
  );
  const [selectedCategory, setSelectedCategory] = useState(
    localStorage.getItem('selectedCategory') || 'All'
  );
  const [searchValue, setSearchValue] = useState('');

  // Function to filter products based on category and search value
  const updateFilteredProducts = useCallback(() => {
    let updatedProducts = products;

    // Filter by category
    if (selectedCategory !== 'All') {
      updatedProducts = updatedProducts.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Filter by search value
    if (searchValue) {
      updatedProducts = updatedProducts.filter((product) => {
        const title = product.title.toLowerCase();
        const search = searchValue.toLowerCase();
        return title.includes(search);
      });
    }

    setFilteredProducts(updatedProducts);
  }, [selectedCategory, searchValue, products]);

  useEffect(() => {
    updateFilteredProducts();
  }, [updateFilteredProducts]);

  useEffect(() => {
    localStorage.setItem('selectedCategory', selectedCategory);
    localStorage.setItem('searchValue', searchValue); // Store search value
    localStorage.setItem('filteredProducts', JSON.stringify(filteredProducts));
  }, [selectedCategory, searchValue, filteredProducts]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  return (
    <SearchContext.Provider
      value={{
        products,
        selectedCategory,
        handleCategoryChange,
        filteredProducts,
        searchValue,
        setSearchValue,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export default SearchProvider;
