import React, { useContext, useEffect, useState } from 'react';
import bhimImage from '../assets/bhim.webp';
import phonepeImage from '../assets/PhonePe.png';
import gpayImage from '../assets/GPay.png';
import paytmImage from '../assets/paytm.webp';
import { useMediaQuery } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import { PaymentContext } from '../context/PaymentContext';

const upiApps = [
  {
    name: 'bhim',
    image: bhimImage,
    steps: [
      {
        id: 1,
        step: 'Log in to your account using your app password.',
      },
      {
        id: 2,
        step: 'Navigate to the main screen and select the “Profile” option from the drop-down menu. Here, you can access your UPI ID along with your QR Code.',
      },
    ],
  },
  {
    name: 'phonepe',
    image: phonepeImage,
    steps: [
      {
        id: 1,
        step: 'Open PhonePe app.',
      },
      {
        id: 2,
        step: 'Click on your profile picture in the top left corner.',
      },
      {
        id: 3,
        step: 'Click on the bank account associated with the UPI ID.',
      },
      {
        id: 4,
        step: `Your UPI ID will be displayed under 'UPI IDs'.`,
      },
    ],
  },
  {
    name: 'gpay',
    image: gpayImage,
    steps: [
      {
        id: 1,
        step: 'Open Google Pay app.',
      },
      {
        id: 2,
        step: 'Tap on your name on the top left.',
      },
      {
        id: 3,
        step: 'Your UPI ID is below your email.',
      },
    ],
  },
  {
    name: 'paytm',
    image: paytmImage,
    steps: [
      {
        id: 1,
        step: 'Open the Paytm app on your phone.',
      },
      {
        id: 2,
        step: 'Tap on the profile picture in the upper left corner of the main screen.',
      },
      {
        id: 3,
        step: 'Under your profile picture, your UPI ID and QR code for receiving payments will be displayed.',
      },
    ],
  },
];

const UPIMethod = () => {
  const [upiApp, setUpiApp] = useState(
    JSON.parse(localStorage.getItem('upi-app')) || ''
  );

  const { usersUpiId, setUsersUpiId, setIsSubmitted } =
    useContext(PaymentContext);

  const [isMobile] = useMediaQuery('(max-width : 425px)');

  const { showToast } = useContext(ProductContext);

  const handleUpiPayment = () => {
    const regex = /(@sbi|@icici|@axis|@hdfcbank|@ybl)/;
    const regexOfPaytm = /(@paytm)/;
    const regexOfGPay = /(@oksbi|@okicici|@okhdfcbank|@okaxis)/;

    if (upiApp.name === 'bhim' && regex.test(usersUpiId)) {
      localStorage.setItem('upi-id', usersUpiId);
      setIsSubmitted(true);
    } else if (upiApp.name === 'phonepe' && regex.test(usersUpiId)) {
      localStorage.setItem('upi-id', usersUpiId);
      setIsSubmitted(true);
    } else if (upiApp.name === 'paytm' && regexOfPaytm.test(usersUpiId)) {
      localStorage.setItem('upi-id', usersUpiId);
      setIsSubmitted(true);
    } else if (upiApp.name === 'gpay' && regexOfGPay.test(usersUpiId)) {
      localStorage.setItem('upi-id', usersUpiId);
      setIsSubmitted(true);
    } else {
      showToast('Please enter a valid UPI ID.', 'error');
    }
  };

  useEffect(() => {
    localStorage.setItem('upi-app', JSON.stringify(upiApp));
  }, [upiApp]);

  return (
    <div className='container-fluid p-4'>
      <span className='text-secondary fw-bold'>UPI/BHIM</span>

      <div className='d-flex flex-column gap-3 mt-3'>
        <span>Select your UPI app:</span>
        <div className=' d-flex align-md-items-center flex-row flex-wrap gap-2'>
          {upiApps.map((app, index) => (
            <div
              key={index}
              className={` ${
                upiApp.name === app.name ? 'active-method' : 'payment-method'
              } p-2 mt-4 fw-bold rounded payment-method-container d-flex justify-content-center`}
              type='radio'
              id={app.name}
              value={app.name}
              name='appName'
              onClick={() => setUpiApp(app)}
            >
              <img
                className='img-fluid app-image'
                src={app.image}
                alt={app.name}
              />
            </div>
          ))}
        </div>

        <div>
          <div className='d-flex flex-column justify-content-lg-between'>
            <span>Enter your UPI ID:</span>

            {upiApp && !isMobile && (
              <span
                data-bs-toggle='modal'
                data-bs-target='#upiidsteps'
                className='text-secondary text-upi text-end'
              >
                How to find UPI ID?
              </span>
            )}

            <div
              className='modal fade'
              id='upiidsteps'
              aria-labelledby='upiidstepsLabel'
              aria-hidden='true'
            >
              <div className='modal-dialog modal-dialog-centered'>
                <div className='modal-content'>
                  <div className='modal-header'>
                    <span className=' fs-5' id='upiidstepsLabel'>
                      Where can I find my UPI ID?
                    </span>
                    <button
                      type='button'
                      className='btn-close'
                      data-bs-dismiss='modal'
                      aria-label='Close'
                    ></button>
                  </div>

                  <div className='modal-body'>
                    <img
                      src={upiApp.image}
                      style={{ width: '100px' }}
                      alt={upiApp.name}
                    />

                    <ol className='lh-lg'>
                      {upiApp &&
                        upiApp.steps.map((app, index) => (
                          <li key={index}>{app.step}</li>
                        ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className='mb-3'>
            <input
              type='text'
              className='form-control'
              onChange={(e) => setUsersUpiId(e.target.value)}
            />
          </div>

          <div className='text-end'>
            {isMobile && upiApp && (
              <span
                data-bs-toggle='modal'
                data-bs-target='#upiidsteps'
                className='text-secondary text-upi text-end'
              >
                How to find UPI ID?
              </span>
            )}
          </div>
        </div>

        <div className='text-center'>
          <button className='btn btn-dark w-50' onClick={handleUpiPayment}>
            Submit
          </button>
        </div>

        <span className='text-center text-secondary text-upi'>
          <Link
            to='https://groww.in/blog/how-to-transfer-money-through-upi'
            target='_blank'
          >
            How to pay using UPI?
          </Link>
        </span>
      </div>
    </div>
  );
};
export default UPIMethod;
