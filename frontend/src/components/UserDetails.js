import React, { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import upiImage from '../assets/upi-icon.webp';
import masterCard from '../assets/mastercard.svg';
import netBanking from '../assets/netbanking.svg';
import cashOn from '../assets/cod.svg';
import OrderDetail from './OrderDetail';
import { Image, Tab, TabList, TabPanels, Tabs } from '@chakra-ui/react';
import UPIMethod from './UPIMethod';
import CardMethod from './CardMethod';
import { PaymentContext } from '../context/PaymentContext';

const paymentMethods = [
  { type: 'upi', image: upiImage },
  { type: 'card', image: masterCard },
  { type: 'net-banking', image: netBanking },
  { type: 'cash-on delivery', image: cashOn },
];

const UserDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalAmount, addedCartProducts } = location.state;

  const [userDetails, setUserDetails] = useState(
    JSON.parse(localStorage.getItem('user-details')) || {
      firstname: '',
      lastname: '',
      address1: '',
      address2: '',
      city: '',
      state: '',
      country: '',
      pincode: '',
    }
  );

  const { handlePayment, setIsChecked } = useContext(PaymentContext);

  const [paymentMethod, setPaymentMethod] = useState(
    localStorage.getItem('payment-method') || ''
  );

  useEffect(() => {
    localStorage.setItem('payment-method', paymentMethod);
  }, [paymentMethod]);

  return (
    <div className='container-fluid p-4'>
      <div className='text-end'>
        <button className='btn btn-dark' onClick={() => navigate(-1)}>
          Back
        </button>
      </div>

      <hr />

      <div className='fs-2 container-fluid'>Enter details:</div>

      <div className='bg-light rounded d-flex p-2 justify-content-evenly flex-column flex-md-row'>
        <div className='py-3 user-details-container'>
          <div className='row flex-column flex-lg-row gap-3 gap-lg-0'>
            <span className='col d-flex flex-column flex-xl-row gap-2'>
              <label className='form-label w-50' htmlFor='firstnameInput'>
                First Name
              </label>

              <input
                className='form-control'
                id='firstnameInput'
                value={userDetails.firstname}
                onChange={(e) =>
                  setUserDetails({
                    ...userDetails,
                    firstname: e.target.value,
                  })
                }
              />
            </span>

            <span className='col d-flex flex-column align-items-xl-center flex-xl-row gap-2'>
              <label className='form-label w-50' htmlFor='lastnameInput'>
                Last Name
              </label>

              <input
                className='form-control'
                id='lastnameInput'
                value={userDetails.lastname}
                onChange={(e) =>
                  setUserDetails({ ...userDetails, lastname: e.target.value })
                }
              />
            </span>
          </div>

          <div className='row flex-column flex-lg-row gap-3 gap-lg-0 mt-3'>
            <span className='col d-flex flex-column align-items-xl-center flex-xl-row gap-2'>
              <label className='form-label w-50' htmlFor='address1Input'>
                Address Line 1
              </label>

              <input
                className='form-control'
                id='address1Input'
                value={userDetails.address1}
                onChange={(e) =>
                  setUserDetails({ ...userDetails, address1: e.target.value })
                }
              />
            </span>

            <span className='col d-flex flex-column align-items-xl-center flex-xl-row gap-2'>
              <label className='form-label w-50' htmlFor='address2Input'>
                Address Line 2
              </label>

              <input
                className='form-control'
                id='address2Input'
                value={userDetails.address2}
                onChange={(e) =>
                  setUserDetails({ ...userDetails, address2: e.target.value })
                }
              />
            </span>
          </div>

          <div className='row flex-column flex-lg-row gap-3 gap-lg-0 mt-3'>
            <span className='col d-flex flex-column align-items-xl-center flex-xl-row gap-2'>
              <label className='form-label w-50' htmlFor='cityInput'>
                City
              </label>

              <input
                className='form-control'
                id='cityInput'
                value={userDetails.city}
                onChange={(e) =>
                  setUserDetails({ ...userDetails, city: e.target.value })
                }
              />
            </span>

            <span className='col d-flex flex-column align-items-xl-center flex-xl-row gap-2'>
              <label className='form-label w-50' htmlFor='stateInput'>
                State
              </label>

              <input
                className='form-control'
                id='stateInput'
                value={userDetails.state}
                onChange={(e) =>
                  setUserDetails({ ...userDetails, state: e.target.value })
                }
              />
            </span>
          </div>

          <div className='row flex-column flex-lg-row gap-3 gap-lg-0 mt-3'>
            <span className='col d-flex flex-column align-items-xl-center flex-xl-row gap-2'>
              <label className='form-label w-50' htmlFor='countryInput'>
                Country
              </label>

              <input
                className='form-control'
                id='countryInput'
                value={userDetails.country}
                onChange={(e) =>
                  setUserDetails({ ...userDetails, country: e.target.value })
                }
              />
            </span>

            <span className='col d-flex flex-column align-items-xl-center flex-xl-row gap-2'>
              <label className='form-label w-50' htmlFor='pincodeInput'>
                Pincode
              </label>

              <input
                className='form-control'
                type='number'
                id='pincodeInput'
                value={userDetails.pincode}
                onChange={(e) =>
                  setUserDetails({ ...userDetails, pincode: e.target.value })
                }
              />
            </span>
          </div>

          <div className='mt-3'>
            <span>Select payment method: </span>

            <div className='d-flex gap-4 align-items-center justify-content-lg-start flex-wrap mb-4'>
              <Tabs isFitted className='methods-tab'>
                <TabList className='d-flex'>
                  {paymentMethods.map((method, index) => (
                    <Tab
                      key={index}
                      onClick={() => setPaymentMethod(method.type)}
                      _selected={{ borderBottomColor: '#808080' }}
                    >
                      <Image src={method.image} w='100px' />
                    </Tab>
                  ))}
                </TabList>

                <TabPanels>
                  {paymentMethod === 'upi' ? (
                    <UPIMethod />
                  ) : paymentMethod === 'card' ? (
                    <CardMethod />
                  ) : null}
                </TabPanels>
              </Tabs>
            </div>
          </div>
        </div>

        <div className='cartproduct-container overflow-y-scroll p-2'>
          <span className='col fs-3'>Order Details</span>

          {addedCartProducts &&
            addedCartProducts.map((product, index) => (
              <div
                key={index}
                className='row py-3 gap-2 rounded px-1 align-items-center justify-content-center flex-md-row flex-column'
              >
                <OrderDetail product={product} />
              </div>
            ))}
        </div>
      </div>

      <hr />

      <div className='row px-0 px-md-5'>
        <span className='col'>Amount to pay </span>

        <span className='col fs-4 fw-bold text-end'>
          ${totalAmount.toFixed(2)}
        </span>
      </div>

      <div className='d-flex align-items-center justify-content-center justify-content-md-end gap-2 mt-3'>
        <input
          className='form-check-checkbox'
          type='checkbox'
          id='terms'
          onClick={(e) => setIsChecked(e.target.checked)}
        />

        <span className='terms-and-condition-text'>
          I agree all the terms & conditions.
        </span>
      </div>

      <div className='text-center text-md-end'>
        <button
          className='btn btn-dark px-5 mt-3'
          onClick={() =>
            handlePayment(
              userDetails,
              totalAmount,
              addedCartProducts,
              paymentMethod
            )
          }
        >
          Save & Place Order
        </button>
      </div>
    </div>
  );
};

export default UserDetails;
