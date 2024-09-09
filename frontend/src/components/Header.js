import React, { useContext } from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import { HiShoppingBag } from 'react-icons/hi2';
import { ProductContext } from '../context/ProductContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { SearchContext } from '../context/SearchContext';

const Header = () => {
  const { totalProducts } = useContext(ProductContext);
  const navigate = useNavigate();
  const location = useLocation();

  const { searchValue, setSearchValue } = useContext(SearchContext);

  const navigateToCarts = () => {
    navigate(`/cartpage`);
  };

  const navigateToOrders = () => {
    navigate(`/orders`);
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
          <div className='d-flex gap-3 align-items-center'>
            <span className='d-flex gap-2'>
              <input
                className='form-control'
                type='text'
                placeholder='Search Products...'
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </span>

            <div>
              <HiShoppingBag
                className='fs-2 text-light add-to-cart-icon '
                onClick={navigateToOrders}
              />
            </div>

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
