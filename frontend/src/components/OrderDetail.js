import React from 'react';

const OrderDetail = ({product}) => {
  return (
    <div className='card p-4 justify-content-center' style={{ width: '20rem' }}>
      <div className='row'>
        <div className='col'>Product title</div>

        <div className='col text-end'>{product.title}</div>
      </div>

      <hr />

      <div className='row'>
        <div className='col'>Quantity</div>

        <div className='col text-end'>{product.productCount}</div>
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
            ((product.discountPercentage * product.price) / 100).toFixed(2) *
            product.productCount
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
              ((product.discountPercentage * product.price) / 100).toFixed(2)) *
            product.productCount
          ).toFixed(2)}
        </div>
      </div>
    </div>
  );
};
export default OrderDetail;
