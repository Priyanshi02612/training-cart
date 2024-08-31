import React, { useContext, useState } from 'react';
import visaImage from '../assets/visa.png';
import cvvImage from '../assets/cvv.png';
import { ProductContext } from '../context/ProductContext';
import { PaymentContext } from '../context/PaymentContext';
import { useCreditCardValidator } from 'react-creditcard-validator';

const CardMethod = () => {
  const [cardDetails, setCardDetails] = useState({
    cardHolderName: '',
    cardNumber: 0,
    cardExpiredOn: '00/00',
    cardCvv: 0,
  });

  const { showToast } = useContext(ProductContext);

  const { setIsSubmitted } = useContext(PaymentContext);

  function expDateValidate(month, year) {
    if (year > 2035) {
      return 'Expiry Date Year cannot be greater than 2035';
    }
    return;
  }

  const {
    getCardNumberProps,
    getCVCProps,
    getExpiryDateProps,
    meta: { erroredInputs },
  } = useCreditCardValidator({ expiryDateValidator: expDateValidate });

  const handleCardPayment = () => {
    if (cardDetails.cardHolderName === '') {
      showToast(`Card holder name is required`, 'error');
      setIsSubmitted(false);
    } else if (cardDetails.cardNumber === 0) {
      showToast(`Card number is required.`, 'error');
      setIsSubmitted(false);
    } else if (erroredInputs.cardNumber && erroredInputs.cardNumber) {
      showToast(`Card number is invalid.`, 'error');
      setIsSubmitted(false);
    } else {
      console.log('first');
    }
  };

  return (
    <div className='container-fluid p-4'>
      <span className='text-secondary fw-bold'>CREDIT/DEBIT</span>

      <div className='my-3'>
        <span>Enter card holder name</span>

        <input
          type='text'
          className='form-control'
          placeholder='Name on Card'
          onChange={(e) =>
            setCardDetails({ ...cardDetails, cardHolderName: e.target.value })
          }
        />
      </div>

      <div className='mb-3'>
        <span>Enter card information</span>

        <div className='input-group mb-3'>
          <input
            {...getCardNumberProps()}
            type='text'
            className='form-control'
            placeholder='1234 1234 1234 1234'
            onChange={(e) =>
              setCardDetails({ ...cardDetails, cardNumber: e.target.value })
            }
          />

          <img
            className='input-group-text p-0'
            src={visaImage}
            alt='visa card'
            style={{ width: '58px', height: '44px' }}
          />
        </div>

        <div className='mb-3'>
          <input
            {...getExpiryDateProps()}
            type='text'
            className='form-control'
            placeholder='MM/YY'
            onChange={(e) =>
              setCardDetails({ ...cardDetails, cardExpiredOn: e.target.value })
            }
          />
        </div>

        <div className='input-group mb-3'>
          <input
            {...getCVCProps()}
            type='text'
            className='form-control'
            placeholder='CVV'
            onChange={(e) =>
              setCardDetails({ ...cardDetails, cardCvv: e.target.value })
            }
          />

          <img
            className='input-group-text p-0'
            src={cvvImage}
            alt='cvv card'
            style={{ width: '58px', height: '44px' }}
          />
        </div>
      </div>

      <div className='text-center'>
        <button className='btn btn-dark w-50' onClick={handleCardPayment}>
          Submit
        </button>
      </div>
    </div>
  );
};

export default CardMethod;
