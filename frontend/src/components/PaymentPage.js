import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import OrderDetail from './OrderDetail';

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalAmount, addedCartProducts } = location.state || {};

  return (
    <div className='container-fluid pb-3'>
      <div className='container-fluid row ps-5 mt-2 gap-3 rounded'>
        <div className='text-end'>
          <button className='btn btn-dark' onClick={() => navigate(-1)}>
            Back
          </button>
        </div>

        <div className='col-lg col-md-12'>
          <div className='cartproduct-container p-2 rounded bg-light overflow-y-scroll overflow-x-hidden'>
            {addedCartProducts &&
              addedCartProducts.map((product, index) => (
                <div
                  key={index}
                  className='row py-3 gap-2 rounded px-1 align-items-center flex-md-row flex-column'
                >
                  <OrderDetail product={product} />
                </div>
              ))}
          </div>
        </div>

        <div className='text-end fs-2'>
          Total: <span>${totalAmount.toFixed(2)}</span>
        </div>

        <div className='text-end'>
          <button type='button' className='btn btn-dark'>
            Pay now
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
