import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Button } from '@chakra-ui/react';
import ProductDetails from '../components/ProductDetails';
import Reviews from '../components/Reviews';

const SingleProduct = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { product } = location.state || {};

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
    <Box
      bg='whitesmoke'
      p='20px'
      overflow='scroll'
      className='products-details'
    >
      <Box textAlign='end'>
        <Button
          bg='black'
          color='whitesmoke'
          letterSpacing='2px'
          _hover={{ backgroundColor: '#463f3f' }}
          onClick={() => navigate(-1)}
        >
          Back to Home
        </Button>
      </Box>

      <ProductDetails
        product={product}
        selectedImage={selectedImage}
        setSelectedImage={setSelectedImage}
        navigateLightbox={navigateLightbox}
      />

      <Reviews product={product} />
    </Box>
  );
};

export default SingleProduct;
