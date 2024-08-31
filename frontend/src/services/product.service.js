// Get all product's categories
export const getAllProductsCategories = async () => {
  const responseCategories = await fetch(
    "https://dummyjson.com/products/categories"
  );
  const productsCategories = await responseCategories.json();
  return productsCategories;
};

//Get all products
export const getAllProducts = async () => {
  const responseProducts = await fetch(
    "https://dummyjson.com/products?limit=150"
  );
  const productsData = await responseProducts.json();
  return productsData.products;
};

//Search product based on query
export const getFilteredProductsByQuery = async (searchValue) => {
  const responseFilteredProducts = await fetch(
    `https://dummyjson.com/products/search?q=${searchValue}`
  );
  const searchedProducts = await responseFilteredProducts.json();
  return searchedProducts.products;
};
