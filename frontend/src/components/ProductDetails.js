import React, { useEffect, useState } from 'react';
import {
  FaPlus,
  FaMinus,
  FaShoppingCart,
  FaShoppingBag,
  FaShippingFast,
} from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom';
import useCount from '../hook/useCount';
import { BsFillCaretRightFill, BsFillCaretLeftFill } from 'react-icons/bs';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import Rating from 'react-rating';
import moment from 'moment/moment';
import { HiCheckBadge } from 'react-icons/hi2';
import { MdPolicy } from 'react-icons/md';

const ProductDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { product } = location.state || {};
  const {
    incrementProductQuantity,
    decrementProductQuantity,
    addToCartHandler,
    handleBuyNow,
    isDisable,
    quantity,
    isDecrementDisable,
  } = useCount(product);

  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const navigateLightbox = (direction) => {
    let newIndex = lightboxIndex + direction;
    if (newIndex < 0) {
      newIndex = product.images.length - 1;
    } else if (newIndex >= product.images.length) {
      newIndex = 0;
    }
    setLightboxIndex(newIndex);
  };

  useEffect(() => {
    setSelectedImage(product.images[lightboxIndex]);
  }, [lightboxIndex, product.images]);

  return (
    <div className='container-fluid bg-light products-details p-4 px-lg-5 overflow-scroll '>
      <div className='text-end'>
        <button className='btn btn-dark' onClick={() => navigate(-1)}>
          Back to Home
        </button>
      </div>

      <div className='container mt-5 d-flex gap-5 h-75 flex-column flex-xl-row align-items-center '>
        <div></div>
        <div className='d-flex flex-column gap-3 align-items-center justify-content-center w-75'>
          <div className='d-flex align-items-center justify-content-center gap-2 position-relative'>
            {product.images.length > 1 && (
              <span
                className='lightbox-prev text-dark'
                onClick={() => navigateLightbox(-1)}
              >
                <BsFillCaretLeftFill />
              </span>
            )}

            <img
              src={selectedImage}
              alt='Product'
              className='product-image img-fluid'
            />

            {product.images.length > 1 && (
              <span
                className='lightbox-next text-dark'
                onClick={() => navigateLightbox(1)}
              >
                <BsFillCaretRightFill />
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className='d-flex gap-2'>
              {product.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Product ${index + 1}`}
                  className={
                    selectedImage === image
                      ? 'selected-image'
                      : 'product-image-child'
                  }
                  onClick={() => setSelectedImage(image)}
                />
              ))}
            </div>
          )}
        </div>

        <div className=' p-2 p-lg-5 d-flex flex-column align-items-center align-items-xl-start justify-content-between'>
          <div className='d-flex flex-column align-items-center align-items-xl-start'>
            <span className='h3'>{product.title}</span>

            <span className='fs-5 text-center text-xl-start'>
              {product.description}
            </span>
          </div>

          <div>
            <div className='d-flex align-items-center gap-3 my-3'>
              <span className='fs-3'>Price:</span>
              <div className='fw-bolder text-success fs-3 text-center text-xl-start'>
                ${product.price}
              </div>
              <div className='fw-semibold p-2 rounded-circle bg-secondary-subtle'>
                {product.discountPercentage}% off
              </div>
            </div>

            {isDisable && <span className='text-danger h6'>Out of stock!</span>}

            <div className='fs-5 d-flex gap-2 mb-3'>
              <span>{product.rating}</span>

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

            <div>
              {product.tags.map((tag, index) => (
                <span
                  key={index}
                  className='bg-secondary text-white rounded me-2 p-2 text-uppercase '
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className='d-flex align-items-center gap-1 mt-3'>
              <HiCheckBadge />
              <span>{product.warrantyInformation}</span>
            </div>

            <div className='d-flex align-items-center gap-1'>
              <FaShippingFast />
              <span>{product.shippingInformation}</span>
            </div>

            <div className='d-flex align-items-center gap-1'>
              <MdPolicy />
              <span>{product.returnPolicy}</span>
            </div>

            <div className='d-flex gap-2 gap-lg-5 flex-column flex-lg-row flex-wrap mt-3 align-items-center justify-content-center'>
              <div className='d-flex gap-4 align-items-center'>
                <button
                  className='btn btn-secondary btn-sm text-center'
                  onClick={decrementProductQuantity}
                  disabled={isDecrementDisable}
                >
                  <FaMinus />
                </button>

                <div className='bg-light'>{quantity}</div>

                <button
                  className='btn btn-secondary btn-sm text-center'
                  onClick={incrementProductQuantity}
                  disabled={isDisable}
                >
                  <FaPlus />
                </button>
              </div>

              <div className='d-flex gap-4 align-items-center'>
                <button
                  className=' btn btn-dark d-flex gap-2 align-items-center btn-md py-md-2 px-md-5'
                  onClick={addToCartHandler}
                  disabled={isDisable}
                >
                  <FaShoppingCart />
                  Add to cart
                </button>

                <button
                  className=' btn btn-dark d-flex gap-2 align-items-center btn-md py-md-2 px-md-5'
                  onClick={handleBuyNow}
                  disabled={isDisable}
                >
                  <FaShoppingBag />
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='container mt-5 w-50 '>
        <span className='fs-3 fw-bold'>Reviews:</span>

        {product.reviews.map((review, index) => (
          <div className='card p-2 my-3' key={index}>
            <div className='fs-5 d-flex justify-content-between align-items-center'>
              <span>{review.reviewerName}</span>

              <span className='fs-6'>
                {moment(review.date).startOf('hour').fromNow()}
              </span>
            </div>

            <div>{review.comment}</div>

            <div className='fs-5'>
              <Rating
                initialRating={review.rating}
                readonly
                emptySymbol={
                  <span style={{ color: 'gray', fontSize: '20px' }}>
                    <AiOutlineStar />
                  </span>
                }
                fullSymbol={
                  <span style={{ color: '#495057', fontSize: '20px' }}>
                    <AiFillStar />
                  </span>
                }
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductDetails;
