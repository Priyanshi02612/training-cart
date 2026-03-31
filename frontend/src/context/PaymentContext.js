import { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductContext } from './ProductContext';

export const PaymentContext = createContext();

const PaymentProvider = ({ children }) => {
  const navigate = useNavigate();
  const [isChecked, setIsChecked] = useState(false);
  const { showToast } = useContext(ProductContext);

  const [isSubmitted, setIsSubmitted] = useState(false);

  const [usersUpiId, setUsersUpiId] = useState(
    localStorage.getItem('upi-id') || ''
  );

  const handlePayment = (
    userDetails,
    paymentMethod,
    totalAmount,
    addedCartProducts
  ) => {
    const result = validateUser(userDetails);

    if (result?.error) {
      showToast(result.error, 'error');
    } else if (!isChecked) {
      showToast('Please agree to our T&C.', 'warning');
    } else if (!paymentMethod) {
      showToast('Please select a valid payment method.', 'warning');
    } else if (paymentMethod === 'upi' && (!isSubmitted || !usersUpiId)) {
      showToast('Please enter payment details.', 'error');
    } else if (paymentMethod === 'card' && !isSubmitted) {
      showToast('Please enter payment details.', 'error');
    } else {
      showToast('Your details were saved successfully.', 'success');
      navigate('/checkout/payment', {
        state: {
          userDetails,
          totalAmount,
          addedCartProducts,
          paymentMethod,
        },
      });
    }

    localStorage.setItem('user-details', JSON.stringify(userDetails));
  };

  const validateUser = (userDetails) => {
    const requiredFields = [
      'firstname',
      'lastname',
      'address1',
      'address2',
      'city',
      'state',
      'country',
      'pincode',
    ];

    for (const field of requiredFields) {
      if (userDetails[field] === '') {
        return {
          error: `${
            field.charAt(0).toUpperCase() + field.slice(1)
          } is required`,
        };
      }
    }
  };

  return (
    <PaymentContext.Provider
      value={{
        setIsSubmitted,
        handlePayment,
        setIsChecked,
        usersUpiId,
        setUsersUpiId,
      }}
    >
      {children}
    </PaymentContext.Provider>
  );
};

export default PaymentProvider;
