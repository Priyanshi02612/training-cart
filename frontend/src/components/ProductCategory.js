import React, { useContext } from "react";
import { SearchContext } from "../context/SearchContext";

const ProductCategory = ({ category }) => {
  const { selectedCategory, handleCategoryChange } = useContext(SearchContext);
  return (
    <li
      className={`list-group-item ${
        selectedCategory === category.slug ? "active-category" : ""
      }`}
      onClick={() => handleCategoryChange(category.slug)}
    >
      {category.name}
    </li>
  );
};

export default ProductCategory;
