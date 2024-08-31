import React, { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import cartEmpty from '../assets/preview.png';
import { IoBagRemove } from 'react-icons/io5';

const Cart = () => {
  const navigate = useNavigate();
  const { cartProducts, handleRemoveProduct } = useContext(ProductContext);
  const productData = useLocation();
  const [addedCartProducts, setAddedCartProducts] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  const calculateTotalAmount = (products) => {
    return products.reduce(
      (total, product) =>
        total +
        (product.price -
          ((product.discountPercentage * product.price) / 100).toFixed(2)) *
          product.productCount,
      0
    );
  };

  const setCartData = (products, total) => {
    setTotalAmount(total);
    setAddedCartProducts(products);
  };

  useEffect(() => {
    if (productData.state) {
      const updatedProduct = productData.state.product;
      const updatedProductCount = productData.state.quantity;
      const totalAmount = updatedProduct.price * updatedProductCount;
      setCartData(
        [{ ...updatedProduct, productCount: updatedProductCount }],
        totalAmount
      );
    } else {
      const totalPriceOfAllProducts = calculateTotalAmount(cartProducts);
      setCartData(cartProducts, totalPriceOfAllProducts);
    }
  }, [productData.state, cartProducts]);

  const handleLoginForm = () => {
    navigate('/cartpage/userDetails', {
      state: { addedCartProducts, totalAmount },
    });
  };

  return (
    <div className='container-fluid mt-2'>
      <div className='d-flex flex-column justify-content-between p-3'>
        <div className='d-flex justify-content-between align-items-center'>
          <div className='fw-bold fs-1'>Cart</div>
          <button className='btn btn-dark' onClick={() => navigate(-1)}>
            Go Back
          </button>
        </div>
        {addedCartProducts.length > 0 ? (
          <>
            <div className='container-fluid bg-light rounded border border-light p-3 my-3 overflow-y-scroll cartproduct-container'>
              {addedCartProducts.map((product, index) => (
                <div
                  key={index}
                  className='container py-3 border-bottom rounded px-1 '
                >
                  <div className='d-flex justify-content-evenly flex-column flex-lg-row'>
                    <div className='d-flex flex-column flex-lg-row '>
                      <img
                        src={product.thumbnail}
                        className='img-fluid rounded cart-image'
                        alt='...'
                      />

                      <div className='p-3 d-flex flex-column gap-3 text-center text-lg-start'>
                        <span className='fs-3 fw-bold product-title'>
                          {product.title}
                        </span>

                        <span className='fs-5 product-description'>
                          {product.description}
                        </span>

                        <div className='d-flex gap-3 align-items-center'>
                          <span className='fs-4 text-decoration-line-through text-secondary'>
                            ${product.price}
                          </span>

                          <span className='fs-3'>
                            $
                            {(
                              product.price -
                              (
                                (product.discountPercentage * product.price) /
                                100
                              ).toFixed(2)
                            ).toFixed(2)}
                          </span>

                          <span className='text-success'>
                            {product.discountPercentage}% off
                          </span>
                        </div>

                        <span
                          className='remove-product d-flex gap-2 align-items-center'
                          onClick={() =>
                            handleRemoveProduct(product, product.productCount)
                          }
                        >
                          <IoBagRemove />

                          <span>Remove product</span>
                        </span>
                      </div>
                    </div>

                    <div
                      className='card p-4 justify-content-center'
                      style={{ width: '18rem' }}
                    >
                      <div className='row'>
                        <div className='col'>Price Details</div>
                      </div>
                      <hr />
                      <div className='row'>
                        <div className='col'>Quantity</div>

                        <div className='col text-end'>
                          {product.productCount}
                        </div>
                      </div>
                      <div className='row'>
                        <div className='col'>Price</div>

                        <div className='col text-end'>
                          ${(product.price * product.productCount).toFixed(2)}
                        </div>
                      </div>
                      <div className='row'>
                        <div className='col'>Discount</div>

                        <div className='col text-end text-success'>
                          - $
                          {(
                            (
                              (product.discountPercentage * product.price) /
                              100
                            ).toFixed(2) * product.productCount
                          ).toFixed(2)}
                        </div>
                      </div>
                      <hr />
                      <div className='row'>
                        <div className='col'>Total Amount</div>

                        <div className='col text-end'>
                          $
                          {(
                            (product.price -
                              (
                                (product.discountPercentage * product.price) /
                                100
                              ).toFixed(2)) *
                            product.productCount
                          ).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className='text-end fs-3 me-0 pe-0'>
              Total: <span>${totalAmount.toFixed(2)}</span>
            </div>
            <div className='text-end mt-3 me-0 pe-0'>
              <button className='btn btn-dark ' onClick={handleLoginForm}>
                Checkout
              </button>
            </div>
          </>
        ) : (
          <div className='h2 text-center mt-5 p-5 text-secondary d-flex flex-column align-items-center justify-content-center'>
            <img
              className='img-fluid w-25 cart-empty'
              src={cartEmpty}
              alt='empty cart'
            />
            <span>Your cart is empty.</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
