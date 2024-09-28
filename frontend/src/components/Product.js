import React, { useContext, useEffect, useState } from 'react';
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
import { UserContext } from '../context/UserContext';
import LoginModal from './LoginModal';
import { FcLikePlaceholder, FcLike } from 'react-icons/fc';
import useWishList from '../hook/useWishList';
import { ProductContext } from '../context/ProductContext';

const Product = ({ product }) => {
  const navigate = useNavigate();
  const {
    incrementProductQuantity,
    decrementProductQuantity,
    addToCartHandler,
    handleBuyNow,
    isDisable,
    quantity,
    isDecrementDisable,
  } = useCount(product);
  const { addToWishlist, removeFromWishlist, wishList } = useWishList();
  const { addingToCart, setAddingToCart } = useContext(ProductContext);
  const { userId } = useContext(UserContext);
  const [loginModal, setLoginModal] = useState(false);
  const [productId, setProductId] = useState('');

  const [addedToWishlist, setAddedToWishlist] = useState(false);

  useEffect(() => {
    setAddedToWishlist(wishList?.includes(product._id));
  }, [wishList, product._id]);

  const handleAddToWishList = () => {
    if (!userId) {
      setLoginModal(true);
      return;
    }

    if (addedToWishlist) {
      removeFromWishlist(product._id);
      setAddedToWishlist(false);
    } else {
      addToWishlist(product._id);
      setAddedToWishlist(true);
    }
  };

  const handleAddToCartClick = () => {
    if (!userId) {
      setLoginModal(true);
      return;
    } else {
      addToCartHandler();
    }
  };

  const navigateToProductDetails = () => {
    navigate(`/products/:${product.title}`, {
      state: { product },
    });
  };

  return (
    <>
      <Card
        boxShadow='lg'
        w={{ base: '346px', md: '538px', lg: '270px', xl: '320px' }}
      >
        <CardBody>
          <Flex flexDir={{ base: 'row', lg: 'column' }}>
            <Image
              src={product.thumbnail ? product.thumbnail : noDataFound}
              alt='...'
              w={{ base: '40%', md: '35%', lg: '100%' }}
              h={{ base: '40%', md: 'auto' }}
              position='relative'
              onClick={() => navigateToProductDetails()}
            />

            <Icon
              as={addedToWishlist ? FcLike : FcLikePlaceholder}
              position='absolute'
              w='24px'
              h='24px'
              cursor='pointer'
              onClick={handleAddToWishList}
            />

            <Flex flexDir='column' justifyContent='center'>
              <Text
                fontSize='20px'
                fontWeight='600'
                mb='0'
                noOfLines={{ base: '2', lg: '1' }}
              >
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
                  flex={{ base: 'none', lg: '1' }}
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
                  flex={{ base: 'none', lg: '1' }}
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
            </Flex>
          </Flex>

          <Flex gap='4px' alignItems='center' mt='8px'>
            <Button
              flex='1'
              variant='outline'
              borderRadius='0'
              size='md'
              gap='4px'
              _hover={{ backgroundColor: 'black', color: 'whitesmoke' }}
              isLoading={productId === product._id && addingToCart}
              onClick={() => {
                setProductId(product._id);
                handleAddToCartClick();
              }}
              isDisabled={isDisable}
            >
              <Icon as={FaShoppingCart} />
              Add to cart
            </Button>

            <Button
              flex='1'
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

      <LoginModal
        loginModal={loginModal}
        setLoginModal={setLoginModal}
        setAdding={setAddingToCart}
      />
    </>
  );
};

export default Product;
