import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Badge, Box, Button, Flex, Icon, Text } from '@chakra-ui/react';
import { LuArrowLeftToLine } from 'react-icons/lu';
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
    <Box className='product-detail-shell startup-fade'>
      <Box className='hero-panel' p={{ base: '24px', md: '32px', xl: '40px' }} mb='24px'>
        <Flex
          justifyContent='space-between'
          alignItems={{ base: 'flex-start', md: 'center' }}
          flexDir={{ base: 'column', md: 'row' }}
          gap='16px'
        >
          <Box maxW='760px'>
            <Badge
              bg='rgba(37, 99, 235, 0.12)'
              color='#1d4ed8'
              borderRadius='999px'
              px='12px'
              py='6px'
              textTransform='none'
              mb='14px'
            >
              Product workspace
            </Badge>
            <Text as='h1' fontSize={{ base: '32px', lg: '48px' }} fontWeight='700' mb='8px'>
              Explore product details with clearer buying context.
            </Text>
            <Text color='#64748b' fontSize={{ base: '15px', md: '18px' }} mb='0'>
              Review imagery, pricing, shipping, and reviews in one cleaner
              decision-making flow.
            </Text>
          </Box>

          <Button
            bg='white'
            color='#0f172a'
            alignItems='center'
            gap='8px'
            border='1px solid'
            borderColor='rgba(148, 163, 184, 0.22)'
            borderRadius='18px'
            px='20px'
            h='50px'
            _hover={{ backgroundColor: '#f8fafc' }}
            onClick={() => navigate(-1)}
          >
            <Icon as={LuArrowLeftToLine} w='20px' h='20px' />
            <Text mb='0'>Back to catalog</Text>
          </Button>
        </Flex>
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
