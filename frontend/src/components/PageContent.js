import React, { useContext } from 'react';
import ProductCategory from './ProductCategory';
import Product from './Product';
import useFetchData from '../hook/useFetchData';
import { getAllProductsCategories } from '../services/product.service';
import { SearchContext } from '../context/SearchContext';
import noDataFound from '../assets/no-data-found.jpg';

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
    <div className='container-fluid p-4'>
      <select
        onChange={(e) => handleCategoryChange(e.target.value)}
        value={selectedCategory}
        className='form-select mb-3 d-inline-block d-md-none'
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
      </select>

      <div className='row position-relative g-md-2'>
        <div className='col-2 col-sm-0 col-md-5 col-lg-4 col-xl-2 container-fluid position-sticky categories d-none d-md-block'>
          <ul className='list-group text-center'>
            <li
              className={`list-group-item ${
                selectedCategory === 'All' ? 'active-category' : ''
              }`}
              onClick={() => handleCategoryChange('All')}
            >
              All
            </li>
            {categories?.map((category, index) => (
              <ProductCategory key={index} category={category} />
            ))}
          </ul>
        </div>
        {isLoading ? (
          <div className='container-fluid d-flex align-items-center justify-content-center vh-100'>
            <div className='text-center'>
              <span
                className='spinner-grow spinner-grow-sm mx-2'
                role='status'
                aria-hidden='true'
              ></span>
              <span
                className='spinner-grow spinner-grow-sm mx-2'
                role='status'
                aria-hidden='true'
              ></span>
              <span
                className='spinner-grow spinner-grow-sm mx-2'
                role='status'
                aria-hidden='true'
              ></span>
            </div>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className='col col-sm-12 col-md-7 col-lg-8 col-xl-10 container-fluid product-container d-flex flex-wrap  gap-3 position-sticky'>
            {filteredProducts?.map((product) => (
              <div key={product.id}>
                <Product product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className='col col-sm-12 col-md-7 col-lg-8 col-xl-10 container-fluid h2 text-center mt-5 p-5 text-secondary d-flex flex-column align-items-center justify-content-center'>
            <img
              className='img-fluid w-25 cart-empty'
              src={noDataFound}
              alt='no data found'
            />
            <span>No matched data...</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default PageContent;
