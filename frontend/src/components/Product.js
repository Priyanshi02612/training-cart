import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaMinus, FaShoppingCart, FaShoppingBag } from 'react-icons/fa';
import useCount from '../hook/useCount';
import noDataFound from '../assets/no-data-found.jpg';
import Rating from 'react-rating';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';

const Product = (productData) => {
  const navigate = useNavigate();
  const product = productData.product;
  const {
    incrementProductQuantity,
    decrementProductQuantity,
    addToCartHandler,
    handleBuyNow,
    isDisable,
    quantity,
    isDecrementDisable,
  } = useCount(product);

  const navigateToProductDetails = () => {
    navigate(`/products/:${product.title}`, {
      state: { product },
    });
  };

  return (
    <>
      <div
        className='card product-card p-2'
        onClick={() => navigateToProductDetails()}
      >
        <img
          src={product.thumbnail ? product.thumbnail : noDataFound}
          className='card-img-top align-self-center'
          alt='...'
        />
        <hr className='mt-2' />
        <div className='card-body'>
          <h4 className='card-title product-title'>{product.title}</h4>

          <div className='d-flex justify-content-between align-items-center'>
            <span className='card-title fw-bolder text-success h4'>
              ${product.price}
            </span>

            {!isDisable && <span>{product.availabilityStatus}</span>}

            {isDisable && <span className='text-danger h6'>Out of stock!</span>}
          </div>

          <div className='fs-5'>
            <Rating
              initialRating={product.rating}
              readonly
              emptySymbol={
                <span style={{ color: 'gray', fontSize: '28px' }}>
                  <AiOutlineStar />
                </span>
              }
              fullSymbol={
                <span style={{ color: '#495057', fontSize: '28px' }}>
                  <AiFillStar />
                </span>
              }
            />
          </div>

          <div className='row text-center align-items-center gap-2'>
            <button
              className='col btn btn-secondary btn-sm d-flex justify-content-center'
              onClick={decrementProductQuantity}
              disabled={isDecrementDisable}
            >
              <FaMinus />
            </button>

            <div className='col fs-4'>{quantity}</div>

            <button
              className='col btn btn-secondary btn-sm d-flex justify-content-center'
              onClick={incrementProductQuantity}
              disabled={isDisable}
            >
              <FaPlus />
            </button>
          </div>

          <div className='row gap-3 mt-2'>
            <button
              className='col btn btn-dark text-center d-flex gap-1 align-items-center justify-content-center px-0'
              onClick={addToCartHandler}
              disabled={isDisable}
            >
              <FaShoppingCart />
              Add to cart
            </button>

            <button
              className='col btn btn-dark text-center d-flex gap-1 align-items-center justify-content-center px-0'
              onClick={handleBuyNow}
              disabled={isDisable}
            >
              <FaShoppingBag />
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;
