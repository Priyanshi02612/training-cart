import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaMinus, FaShoppingCart, FaShoppingBag } from 'react-icons/fa';
import useCount from '../hook/useCount';
import noDataFound from '../assets/no-data-found.jpg';
import Rating from 'react-rating';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import {
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  Icon,
  Image,
  Text,
} from '@chakra-ui/react';

const Product = (productData) => {
  const navigate = useNavigate();
  const product = productData.product;
  const {
    incrementProductQuantity,
    decrementProductQuantity,
    addToCartHandler,
    handleBuyNow,
    isDisable,
    quantity,
    isDecrementDisable,
  } = useCount(product);

  const navigateToProductDetails = () => {
    navigate(`/products/:${product.title}`, {
      state: { product },
    });
  };

  return (
    <>
      <Card boxShadow='lg' w='18rem' onClick={() => navigateToProductDetails()}>
        <CardBody>
          <Image
            src={product.thumbnail ? product.thumbnail : noDataFound}
            alt='...'
          />

          <hr />

          <Text fontSize='20px' fontWeight='600' mb='0' noOfLines='1'>
            {product.title}
          </Text>

          <Flex justifyContent='space-between' alignItems='center'>
            <Text fontWeight='bold' color='green' fontSize='20px' mb='0'>
              ${product.price}
            </Text>

            {!isDisable && <Text mb='0'>{product.availabilityStatus}</Text>}

            {isDisable && (
              <Text color='red' fontSize='14px' mb='0'>
                Out of stock!
              </Text>
            )}
          </Flex>

          <Box fontSize='20px'>
            <Rating
              initialRating={product.rating}
              readonly
              emptySymbol={<Icon as={AiOutlineStar} color='transparent' />}
              fullSymbol={<Icon as={AiFillStar} color='#f3b90dde' />}
            />
          </Box>

          <Flex gap='24px' alignItems='center'>
            <Button
              flex='1'
              bg='#6c757d'
              color='whitesmoke'
              _hover={{ backgroundColor: '#6c757d' }}
              size='sm'
              onClick={decrementProductQuantity}
              isDisabled={isDecrementDisable}
            >
              <Icon as={FaMinus} />
            </Button>

            <Text mb='0' fontSize='20px'>
              {quantity}
            </Text>

            <Button
              flex='1'
              bg='#6c757d'
              color='whitesmoke'
              _hover={{ backgroundColor: '#6c757d' }}
              size='sm'
              onClick={incrementProductQuantity}
              isDisabled={isDisable}
            >
              <Icon as={FaPlus} />
            </Button>
          </Flex>

          <Flex gap='4px' alignItems='center' mt='8px'>
            <Button
              variant='outline'
              borderRadius='0'
              size='md'
              gap='4px'
              _hover={{ backgroundColor: 'black', color: 'whitesmoke' }}
              onClick={addToCartHandler}
              isDisabled={isDisable}
            >
              <Icon as={FaShoppingCart} />
              Add to cart
            </Button>

            <Button
              borderRadius='0'
              bg='black'
              size='md'
              color='whitesmoke'
              _hover={{ backgroundColor: '#463f3f' }}
              gap='4px'
              onClick={handleBuyNow}
              isDisabled={isDisable}
            >
              <Icon as={FaShoppingBag} />
              Buy Now
            </Button>
          </Flex>
        </CardBody>
      </Card>
    </>
  );
};

export default Product;
