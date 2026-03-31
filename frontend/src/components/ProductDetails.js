import React from 'react';
import {
  FaMinus,
  FaPlus,
  FaShippingFast,
  FaShoppingBag,
  FaShoppingCart,
} from 'react-icons/fa';
import { BsFillCaretLeftFill, BsFillCaretRightFill } from 'react-icons/bs';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import Rating from 'react-rating';
import { HiCheckBadge } from 'react-icons/hi2';
import { MdPolicy } from 'react-icons/md';
import {
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  Grid,
  GridItem,
  Icon,
  Image,
  Tag,
  Text,
} from '@chakra-ui/react';
import useCount from '../hook/useCount';

const ProductDetails = ({
  product,
  selectedImage,
  setSelectedImage,
  navigateLightbox,
}) => {
  const {
    incrementProductQuantity,
    decrementProductQuantity,
    addToCartHandler,
    handleBuyNow,
    isDisable,
    quantity,
    isDecrementDisable,
  } = useCount(product);

  return (
    <Grid
      mt='24px'
      gap='24px'
      templateColumns={{ base: '1fr', xl: '1.05fr 0.95fr' }}
      className='product-detail-grid'
    >
      <GridItem className='product-gallery-card' p={{ base: '18px', md: '24px' }}>
        <Flex flexDir='column' gap='18px' alignItems='center' justifyContent='center'>
          <Flex
            alignItems='center'
            justifyContent='center'
            gap='12px'
            position='relative'
            w='100%'
            minH={{ base: '320px', md: '520px' }}
            bg='linear-gradient(180deg, rgba(248,250,252,0.9), rgba(239,246,255,0.9))'
            borderRadius='22px'
            border='1px solid rgba(148, 163, 184, 0.18)'
            overflow='hidden'
          >
            {product.images.length > 1 && (
              <Button
                position='absolute'
                left={{ base: '10px', md: '18px' }}
                top='50%'
                transform='translateY(-50%)'
                borderRadius='999px'
                bg='rgba(255,255,255,0.92)'
                border='1px solid'
                borderColor='rgba(148, 163, 184, 0.22)'
                _hover={{ bg: '#ffffff' }}
                onClick={() => navigateLightbox(-1)}
                minW='42px'
                h='42px'
                p='0'
              >
                <Icon as={BsFillCaretLeftFill} color='#0f172a' />
              </Button>
            )}

            <Image
              src={selectedImage}
              alt='Product'
              w='100%'
              maxW='540px'
              h={{ base: '280px', md: '460px' }}
              objectFit='contain'
              p={{ base: '16px', md: '28px' }}
            />

            {product.images.length > 1 && (
              <Button
                position='absolute'
                right={{ base: '10px', md: '18px' }}
                top='50%'
                transform='translateY(-50%)'
                borderRadius='999px'
                bg='rgba(255,255,255,0.92)'
                border='1px solid'
                borderColor='rgba(148, 163, 184, 0.22)'
                _hover={{ bg: '#ffffff' }}
                onClick={() => navigateLightbox(1)}
                minW='42px'
                h='42px'
                p='0'
              >
                <Icon as={BsFillCaretRightFill} color='#0f172a' />
              </Button>
            )}
          </Flex>

          {product.images.length > 1 && (
            <Flex gap='12px' flexWrap='wrap' justifyContent='center'>
              {product.images.map((image, index) => (
                <Image
                  key={index}
                  src={image}
                  alt={`Product ${index + 1}`}
                  className={
                    selectedImage === image ? 'selected-image' : 'product-image-child'
                  }
                  onClick={() => setSelectedImage(image)}
                  cursor='pointer'
                  objectFit='cover'
                />
              ))}
            </Flex>
          )}
        </Flex>
      </GridItem>

      <GridItem className='product-info-card' p={{ base: '20px', md: '28px', xl: '32px' }}>
        <Flex flexDir='column' gap='18px'>
          <Flex justifyContent='space-between' alignItems='flex-start' gap='12px' wrap='wrap'>
            <Box>
              <Text
                fontSize='12px'
                fontWeight='800'
                color='#2563eb'
                textTransform='uppercase'
                letterSpacing='0.08em'
                mb='6px'
              >
                {product.brand}
              </Text>
              <Text fontSize={{ base: '30px', md: '40px' }} fontWeight='700' lineHeight='1.05' mb='10px'>
                {product.title}
              </Text>
              <Text fontSize={{ base: '16px', md: '18px' }} color='#5b6476' mb='0'>
                {product.description}
              </Text>
            </Box>

            {!isDisable ? (
              <Badge
                borderRadius='999px'
                px='12px'
                py='6px'
                bg='rgba(15, 159, 110, 0.12)'
                color='#0f9f6e'
                textTransform='none'
                fontSize='13px'
              >
                {product.availabilityStatus}
              </Badge>
            ) : (
              <Badge
                borderRadius='999px'
                px='12px'
                py='6px'
                bg='rgba(220, 38, 38, 0.12)'
                color='#dc2626'
                textTransform='none'
                fontSize='13px'
              >
                Out of stock
              </Badge>
            )}
          </Flex>

          <Flex alignItems='center' gap='12px' flexWrap='wrap'>
            <Text fontWeight='800' color='#0f9f6e' fontSize={{ base: '32px', md: '38px' }} mb='0'>
              ${product.price}
            </Text>
            <Badge
              borderRadius='999px'
              px='12px'
              py='6px'
              bg='rgba(37, 99, 235, 0.12)'
              color='#1d4ed8'
              textTransform='none'
              fontSize='13px'
            >
              {product.discountPercentage}% off
            </Badge>
          </Flex>

          <Flex alignItems='center' gap='10px' flexWrap='wrap'>
            <Flex gap='8px' fontSize='22px' alignItems='center'>
              <Text mb='0' fontWeight='700'>
                {product.rating}
              </Text>
              <Rating
                initialRating={product.rating}
                readonly
                emptySymbol={<Icon as={AiOutlineStar} color='transparent' />}
                fullSymbol={<Icon as={AiFillStar} color='#f3b90dde' />}
              />
            </Flex>
            <Text mb='0' color='#94a3b8'>
              {product.reviews?.length || 0} reviews
            </Text>
          </Flex>

          <Flex gap='10px' flexWrap='wrap'>
            {product.tags.map((tag, index) => (
              <Tag
                key={index}
                px='12px'
                py='8px'
                borderRadius='999px'
                bg='rgba(15, 23, 42, 0.06)'
                color='#334155'
                textTransform='uppercase'
                fontWeight='700'
              >
                {tag}
              </Tag>
            ))}
          </Flex>

          <Divider borderColor='rgba(148, 163, 184, 0.18)' />

          <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap='14px'>
            <Flex
              alignItems='center'
              gap='10px'
              p='16px'
              bg='rgba(248,250,252,0.9)'
              border='1px solid rgba(148, 163, 184, 0.18)'
              borderRadius='18px'
            >
              <Icon as={HiCheckBadge} color='#2563eb' />
              <Text mb='0'>{product.warrantyInformation}</Text>
            </Flex>

            <Flex
              alignItems='center'
              gap='10px'
              p='16px'
              bg='rgba(248,250,252,0.9)'
              border='1px solid rgba(148, 163, 184, 0.18)'
              borderRadius='18px'
            >
              <Icon as={FaShippingFast} color='#2563eb' />
              <Text mb='0'>{product.shippingInformation}</Text>
            </Flex>

            <Flex
              alignItems='center'
              gap='10px'
              p='16px'
              bg='rgba(248,250,252,0.9)'
              border='1px solid rgba(148, 163, 184, 0.18)'
              borderRadius='18px'
              gridColumn={{ base: 'auto', md: '1 / -1' }}
            >
              <Icon as={MdPolicy} color='#2563eb' />
              <Text mb='0'>{product.returnPolicy}</Text>
            </Flex>
          </Grid>

          <Flex
            alignItems='center'
            gap='10px'
            bg='rgba(241, 245, 249, 0.9)'
            border='1px solid rgba(148, 163, 184, 0.18)'
            borderRadius='18px'
            p='8px'
            w='fit-content'
          >
            <Button
              bg='white'
              color='#0f172a'
              _hover={{ backgroundColor: '#eff6ff' }}
              size='sm'
              onClick={decrementProductQuantity}
              isDisabled={isDecrementDisable}
              minW='40px'
              h='40px'
              borderRadius='12px'
            >
              <Icon as={FaMinus} />
            </Button>

            <Text mb='0' fontSize='20px' fontWeight='700' minW='24px' textAlign='center'>
              {quantity}
            </Text>

            <Button
              bg='#2563eb'
              color='white'
              _hover={{ backgroundColor: '#1d4ed8' }}
              size='sm'
              onClick={incrementProductQuantity}
              isDisabled={isDisable}
              minW='40px'
              h='40px'
              borderRadius='12px'
            >
              <Icon as={FaPlus} />
            </Button>
          </Flex>

          <Flex gap='12px' flexDir={{ base: 'column', sm: 'row' }}>
            <Button
              flex='1'
              variant='outline'
              borderRadius='18px'
              h='54px'
              borderColor='rgba(148, 163, 184, 0.26)'
              color='#0f172a'
              _hover={{ backgroundColor: '#eff6ff', borderColor: '#bfdbfe' }}
              gap='8px'
              onClick={addToCartHandler}
              isDisabled={isDisable}
            >
              <FaShoppingCart />
              Add to cart
            </Button>

            <Button
              flex='1'
              bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
              color='white'
              borderRadius='18px'
              h='54px'
              _hover={{ backgroundColor: '#1d4ed8' }}
              gap='8px'
              onClick={handleBuyNow}
              isDisabled={isDisable}
              boxShadow='0 18px 36px rgba(37, 99, 235, 0.24)'
            >
              <FaShoppingBag />
              Buy now
            </Button>
          </Flex>
        </Flex>
      </GridItem>
    </Grid>
  );
};

export default ProductDetails;
