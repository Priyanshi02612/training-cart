import React, { useContext } from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import { ProductContext } from '../context/ProductContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { SearchContext } from '../context/SearchContext';

const Header = () => {
  const { totalProducts } = useContext(ProductContext);
  const navigate = useNavigate();
  const location = useLocation();

  const { searchValue, setSearchValue, handleSearchClick } =
    useContext(SearchContext);

  const navigateToCarts = () => {
    navigate(`/cartpage`);
  };

  return (
    <nav className='navbar navbar-expand-sm header bg-secondary position-sticky top-0'>
      <div className='container-fluid px-4 py-2'>
        <span
          className='navbar-brand text-light app-logo'
          onClick={() => navigate('/')}
        >
          SwiftCart
        </span>

        {location.pathname === '/' && (
          <div className='d-flex gap-2 align-items-center'>
            <span className='d-flex gap-2'>
              <input
                className='form-control'
                type='text'
                placeholder='Search...'
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
              <button className='btn btn-dark' onClick={handleSearchClick}>
                Search
              </button>
            </span>

            <div className='position-relative'>
              <FaShoppingCart
                className='fs-2 text-light add-to-cart-icon '
                onClick={navigateToCarts}
              />
              <span className='position-absolute top-0 cart-badge translate-middle'>
                <span className='px-1 rounded rounded-circle text-dark bg-light text-center'>
                  {totalProducts}
                </span>
              </span>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;
