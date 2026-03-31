import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaMinus, FaShoppingCart, FaShoppingBag } from 'react-icons/fa';
import useCount from '../hook/useCount';
import noDataFound from '../assets/no-data-found.jpg';
import Rating from 'react-rating';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import {
  Badge,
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
        className='catalog-card'
        w='100%'
      >
        <CardBody p='18px'>
          <Flex flexDir='column' h='100%' gap='16px'>
            <Box position='relative'>
              <Image
                src={product.thumbnail ? product.thumbnail : noDataFound}
                alt={product.title}
                w='100%'
                h={{ base: '220px', md: '260px', lg: '220px', xl: '240px' }}
                className='catalog-card-image'
                position='relative'
                onClick={() => navigateToProductDetails()}
                cursor='pointer'
              />

              <Icon
                as={addedToWishlist ? FcLike : FcLikePlaceholder}
                position='absolute'
                top='12px'
                right='12px'
                w='32px'
                h='32px'
                cursor='pointer'
                onClick={handleAddToWishList}
                bg='rgba(255,255,255,0.88)'
                borderRadius='999px'
                p='4px'
                boxShadow='0 12px 24px rgba(15, 23, 42, 0.12)'
              />

              <Badge
                position='absolute'
                left='12px'
                bottom='12px'
                borderRadius='999px'
                px='10px'
                py='6px'
                bg='rgba(15, 23, 42, 0.82)'
                color='white'
                textTransform='none'
              >
                {product.category}
              </Badge>
            </Box>

            <Flex flexDir='column' justifyContent='space-between' flex='1' gap='14px'>
              <Box>
                <Text
                  fontSize='12px'
                  fontWeight='700'
                  color='#2563eb'
                  textTransform='uppercase'
                  letterSpacing='0.08em'
                  mb='6px'
                >
                  {product.brand}
                </Text>
                <Text
                  fontSize='20px'
                  fontWeight='700'
                  mb='8px'
                  noOfLines={{ base: '2', lg: '2' }}
                  color='#0f172a'
                >
                  {product.title}
                </Text>
                <Text color='#64748b' noOfLines={2} mb='0' fontSize='14px'>
                  {product.description}
                </Text>
              </Box>

              <Flex justifyContent='space-between' alignItems='center' gap='12px' wrap='wrap'>
                <Flex alignItems='baseline' gap='8px'>
                  <Text fontWeight='800' color='#0f9f6e' fontSize='28px' mb='0'>
                    ${product.price}
                  </Text>
                  <Text color='#94a3b8' mb='0' fontSize='14px'>
                    / unit
                  </Text>
                </Flex>

                {!isDisable ? (
                  <Badge
                    borderRadius='999px'
                    px='10px'
                    py='6px'
                    bg='rgba(15, 159, 110, 0.12)'
                    color='#0f9f6e'
                    textTransform='none'
                  >
                    {product.availabilityStatus}
                  </Badge>
                ) : (
                  <Badge
                    borderRadius='999px'
                    px='10px'
                    py='6px'
                    bg='rgba(220, 38, 38, 0.12)'
                    color='#dc2626'
                    textTransform='none'
                  >
                    Out of stock
                  </Badge>
                )}
              </Flex>

              <Flex justifyContent='space-between' alignItems='center' gap='12px' wrap='wrap'>
                <Box fontSize='18px'>
                  <Rating
                    initialRating={product.rating}
                    readonly
                    emptySymbol={<Icon as={AiOutlineStar} color='transparent' />}
                    fullSymbol={<Icon as={AiFillStar} color='#f3b90dde' />}
                  />
                </Box>

                <Flex
                  alignItems='center'
                  gap='10px'
                  bg='rgba(241, 245, 249, 0.85)'
                  border='1px solid rgba(148, 163, 184, 0.18)'
                  borderRadius='16px'
                  p='6px'
                >
                  <Button
                    bg='white'
                    color='#0f172a'
                    _hover={{ backgroundColor: '#eff6ff' }}
                    size='sm'
                    onClick={decrementProductQuantity}
                    isDisabled={isDecrementDisable}
                    minW='36px'
                    h='36px'
                    borderRadius='12px'
                  >
                    <Icon as={FaMinus} />
                  </Button>

                  <Text mb='0' fontSize='18px' fontWeight='700' minW='20px' textAlign='center'>
                    {quantity}
                  </Text>

                  <Button
                    bg='#2563eb'
                    color='white'
                    _hover={{ backgroundColor: '#1d4ed8' }}
                    size='sm'
                    onClick={incrementProductQuantity}
                    isDisabled={isDisable}
                    minW='36px'
                    h='36px'
                    borderRadius='12px'
                  >
                    <Icon as={FaPlus} />
                  </Button>
                </Flex>
              </Flex>
            </Flex>

            <Flex gap='10px' alignItems='center' mt='auto'>
              <Button
                flex='1'
                variant='outline'
                borderRadius='16px'
                size='md'
                gap='8px'
                h='48px'
                borderColor='rgba(148, 163, 184, 0.26)'
                color='#0f172a'
                _hover={{ backgroundColor: '#eff6ff', borderColor: '#bfdbfe' }}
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
                borderRadius='16px'
                bg='linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
                size='md'
                color='white'
                h='48px'
                _hover={{ backgroundColor: '#1d4ed8' }}
                gap='8px'
                onClick={handleBuyNow}
                isDisabled={isDisable}
                boxShadow='0 16px 28px rgba(37, 99, 235, 0.24)'
              >
                <Icon as={FaShoppingBag} />
                Buy now
              </Button>
            </Flex>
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
