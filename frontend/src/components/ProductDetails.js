import React from 'react';
import {
  FaPlus,
  FaMinus,
  FaShoppingCart,
  FaShoppingBag,
  FaShippingFast,
} from 'react-icons/fa';
import { BsFillCaretRightFill, BsFillCaretLeftFill } from 'react-icons/bs';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import Rating from 'react-rating';
import { HiCheckBadge } from 'react-icons/hi2';
import { MdPolicy } from 'react-icons/md';
import { Button, Flex, Icon, Image, Tag, Text } from '@chakra-ui/react';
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
    <Flex
      mt='24px'
      gap='24px'
      h='75%'
      flexDir={{ base: 'column', xl: 'row' }}
      alignItems='center'
    >
      <Flex
        flexDir='column'
        gap='20px'
        alignItems='center'
        justifyContent='center'
        w='75%'
      >
        <Flex
          alignItems='center'
          justifyContent='center'
          gap='12px'
          position='relative'
        >
          {product.images.length > 1 && (
            <Icon
              as={BsFillCaretLeftFill}
              position='absolute'
              top={{ base: '140px', md: '212px' }}
              left='-55px'
              transform='translateY(-50%)'
              fontSize='30px'
              color='black'
              textDecoration='none'
              cursor='pointer'
              onClick={() => navigateLightbox(-1)}
            />
          )}

          <Image src={selectedImage} alt='Product' w='500px' h='500px' />

          {product.images.length > 1 && (
            <Icon
              as={BsFillCaretRightFill}
              position='absolute'
              top={{ base: '140px', md: '212px' }}
              right='-55px'
              transform='translateY(-50%)'
              fontSize='30px'
              color='black'
              textDecoration='none'
              cursor='pointer'
              onClick={() => navigateLightbox(1)}
            />
          )}
        </Flex>

        {product.images.length > 1 && (
          <Flex gap='12px'>
            {product.images.map((image, index) => (
              <Image
                key={index}
                src={image}
                alt={`Product ${index + 1}`}
                className={
                  selectedImage === image
                    ? 'selected-image'
                    : 'product-image-child'
                }
                onClick={() => setSelectedImage(image)}
              />
            ))}
          </Flex>
        )}
      </Flex>

      <Flex
        p={{ base: '8px', lg: '48px' }}
        flexDir='column'
        gap='16px'
        alignItems={{ base: 'center', xl: 'start' }}
        justifyContent='space-between'
      >
        <Flex flexDir='column' alignItems={{ base: 'center', xl: 'start' }}>
          <Text fontSize='28px' fontWeight='bold'>
            {product.title}
          </Text>

          <Text fontSize='20px' textAlign={{ base: 'center', xl: 'start' }}>
            {product.description}
          </Text>
        </Flex>

        <Flex alignItems='center' gap='12px'>
          <Text fontSize='24px'>Price:</Text>

          <Text
            fontWeight='bold'
            color='green'
            fontSize='24px'
            textAlign={{ base: 'center', xl: 'start' }}
          >
            ${product.price}
          </Text>

          <Text fontWeight='500' p='4px' borderRadius='10%' bg='lightgrey'>
            {product.discountPercentage}% off
          </Text>
        </Flex>

        <Flex gap='8px' fontSize='24px'>
          <Text>{product.rating}</Text>

          <Rating
            initialRating={product.rating}
            readonly
            emptySymbol={<Icon as={AiOutlineStar} color='transparent' />}
            fullSymbol={<Icon as={AiFillStar} color='#f3b90dde' />}
          />
        </Flex>

        <Flex gap='8px'>
          {product.tags.map((tag, index) => (
            <Tag
              key={index}
              p='8px'
              bg='#6c757d'
              color='whitesmoke'
              textTransform='uppercase'
            >
              {tag}
            </Tag>
          ))}
        </Flex>

        <Flex alignItems='center' gap='4px'>
          <Icon as={HiCheckBadge} />
          <Text mb='0'>{product.warrantyInformation}</Text>
        </Flex>

        <Flex alignItems='center' gap='4px'>
          <Icon as={FaShippingFast} />
          <Text mb='0'>{product.shippingInformation}</Text>
        </Flex>

        <Flex alignItems='center' gap='4px'>
          <Icon as={MdPolicy} />
          <Text mb='0'>{product.returnPolicy}</Text>
        </Flex>

        {isDisable && (
          <Text color='red' mb='0'>
            Out of stock!
          </Text>
        )}

        <Flex
          gap={{ base: '8px', lg: '24px' }}
          flexDir={{ base: 'column', lg: 'row' }}
          flexWrap='wrap'
          mt='16px'
          alignItems='center'
          justifyContent='center'
        >
          <Flex gap='24px' alignItems='center'>
            <Button
              bg='#6c757d'
              color='whitesmoke'
              _hover={{ backgroundColor: '#6c757d' }}
              size='xs'
              onClick={decrementProductQuantity}
              isDisabled={isDecrementDisable}
            >
              <Icon as={FaMinus} />
            </Button>

            <Text mb='0' fontSize='20px'>
              {quantity}
            </Text>

            <Button
              bg='#6c757d'
              color='whitesmoke'
              _hover={{ backgroundColor: '#6c757d' }}
              size='xs'
              onClick={incrementProductQuantity}
              isDisabled={isDisable}
            >
              <Icon as={FaPlus} />
            </Button>
          </Flex>

          <Flex gap='24px' alignItems='center'>
            <Button
              bg='black'
              color='whitesmoke'
              _hover={{ backgroundColor: '#463f3f' }}
              gap='4px'
              onClick={addToCartHandler}
              isDisabled={isDisable}
            >
              <FaShoppingCart />
              Add to cart
            </Button>

            <Button
              bg='black'
              color='whitesmoke'
              _hover={{ backgroundColor: '#463f3f' }}
              gap='4px'
              onClick={handleBuyNow}
              isDisabled={isDisable}
            >
              <FaShoppingBag />
              Buy Now
            </Button>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default ProductDetails;
