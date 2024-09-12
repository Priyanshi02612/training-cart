import React, { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import cartEmpty from '../assets/preview.png';
import { IoBagRemove } from 'react-icons/io5';
import { Box, Button, Flex, Icon, Image, Text } from '@chakra-ui/react';
import { SearchContext } from '../context/SearchContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cartProducts, handleRemoveProduct } = useContext(ProductContext);
  const productData = useLocation();
  const [addedCartProducts, setAddedCartProducts] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const { searchValue } = useContext(SearchContext);

  useEffect(() => {
    if (searchValue) {
      const filteredProducts = cartProducts.filter((product) =>
        product.title.toLowerCase().includes(searchValue.toLowerCase())
      );
      setAddedCartProducts(filteredProducts);
    } else {
      setAddedCartProducts(cartProducts);
    }
  }, [searchValue, cartProducts]);

  const calculateTotalAmount = (products) => {
    return products.reduce(
      (total, product) =>
        total +
        (product.price -
          ((product.discountPercentage * product.price) / 100).toFixed(2)) *
          product.productCount,
      0
    );
  };

  const setCartData = (products, total) => {
    setTotalAmount(total);
    setAddedCartProducts(products);
  };

  useEffect(() => {
    if (productData.state) {
      const updatedProduct = productData.state.product;
      const updatedProductCount = productData.state.quantity;
      const totalAmount = updatedProduct.price * updatedProductCount;
      setCartData(
        [{ ...updatedProduct, productCount: updatedProductCount }],
        totalAmount
      );
    } else {
      const totalPriceOfAllProducts = calculateTotalAmount(cartProducts);
      setCartData(cartProducts, totalPriceOfAllProducts);
    }
  }, [productData.state, cartProducts]);

  return (
    <Box mt='40px' overflow='hidden'>
      <Flex
        flexDir='column'
        justifyContent='space-between'
        p='24px'
        pb='0'
        h={`calc(${window.innerHeight}px - 130px)`}
      >
        <Flex justifyContent='space-between' alignItems='center'>
          <Text fontWeight='bold' fontSize='32px'>
            Your Cart
          </Text>

          <Button
            bg='black'
            color='whitesmoke'
            letterSpacing='2px'
            _hover={{ backgroundColor: '#463f3f' }}
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </Button>
        </Flex>

        {addedCartProducts.length > 0 ? (
          <Flex
            gap='40px'
            flexDir='column'
            bg='whitesmoke'
            borderRadius='12px'
            p='24px'
            my='24px'
            mx='auto'
            w={{ base: '100%', lg: '75%' }}
            h='100%'
            overflow='auto'
            style={{ scrollbarWidth: 'none' }}
          >
            {addedCartProducts.map((product, index) => (
              <Box key={index}>
                <Flex
                  gap='40px'
                  alignItems={{ base: 'normal', md: 'center' }}
                  flexDir={{ base: 'column', md: 'row' }}
                >
                  <Flex flexDir='row' alignItems='center' gap='20px' flex='1'>
                    <Image
                      src={product.thumbnail}
                      alt='...'
                      w={{ base: '120px', xl: '180px' }}
                    />

                    <Flex
                      flex='1'
                      flexWrap='wrap'
                      flexDir={{ base: 'row', md: 'column' }}
                      justifyContent={{
                        base: 'space-between',
                        md: 'normal',
                      }}
                      gap='12px'
                    >
                      <Text
                        fontSize={{ base: '16px', md: '20px' }}
                        mb='0'
                        cursor='pointer'
                        onClick={() =>
                          navigate(`/products/:${product.title}`, {
                            state: { product },
                          })
                        }
                      >
                        {product.title}
                      </Text>

                      <Flex flexWrap='wrap' alignItems='center' gap='8px'>
                        <Text
                          display={{ base: 'none', md: 'block' }}
                          textDecoration='line-through'
                          color='grey'
                          mb='0'
                        >
                          ${product.price}
                        </Text>

                        <Text fontWeight='700' fontSize='20px' mb='0'>
                          $
                          {(
                            product.price -
                            (
                              (product.discountPercentage * product.price) /
                              100
                            ).toFixed(2)
                          ).toFixed(2)}
                        </Text>

                        <Text
                          display={{ base: 'none', md: 'block' }}
                          color='green'
                          fontWeight='500'
                          mb='0'
                        >
                          {product.discountPercentage}% off
                        </Text>
                      </Flex>

                      <Flex
                        alignItems='center'
                        gap='4px'
                        onClick={() =>
                          handleRemoveProduct(product, product.productCount)
                        }
                      >
                        <Icon
                          as={IoBagRemove}
                          w={{ base: '24px', md: '20px' }}
                          h={{ base: '24px', md: '20px' }}
                        />

                        <Text
                          display={{ base: 'none', md: 'block' }}
                          mb='0'
                          lineHeight='normal'
                        >
                          Remove product
                        </Text>
                      </Flex>
                    </Flex>
                  </Flex>

                  <Box flex='1'>
                    <Text>Price Details</Text>

                    <hr />

                    <Flex justifyContent='space-between'>
                      <Text mb='0'>Quantity</Text>

                      <Text mb='0'>{product.productCount}</Text>
                    </Flex>

                    <Flex justifyContent='space-between'>
                      <Text mb='0'>Price</Text>

                      <Text mb='0'>
                        ${(product.price * product.productCount).toFixed(2)}
                      </Text>
                    </Flex>

                    <Flex justifyContent='space-between'>
                      <Text mb='0'>Discount</Text>

                      <Text mb='0' color='green'>
                        - $
                        {(
                          (
                            (product.discountPercentage * product.price) /
                            100
                          ).toFixed(2) * product.productCount
                        ).toFixed(2)}
                      </Text>
                    </Flex>

                    <hr />

                    <Flex justifyContent='space-between'>
                      <Text mb='0'>Total Amount</Text>

                      <Text mb='0'>
                        $
                        {(
                          (product.price -
                            (
                              (product.discountPercentage * product.price) /
                              100
                            ).toFixed(2)) *
                          product.productCount
                        ).toFixed(2)}
                      </Text>
                    </Flex>
                  </Box>
                </Flex>
              </Box>
            ))}

            <Box textAlign='end'>
              <Text fontSize='24px'>Total: ${totalAmount.toFixed(2)}</Text>

              <Button
                bg='black'
                color='whitesmoke'
                fontSize='20px'
                letterSpacing='2px'
                _hover={{ backgroundColor: '#463f3f' }}
              >
                Checkout
              </Button>
            </Box>
          </Flex>
        ) : (
          <Flex
            alignItems='center'
            justifyContent='center'
            flexDir='column'
            h='100%'
          >
            <Image w='25%' src={cartEmpty} alt='empty cart' />

            <Text fontSize='32px' color='grey'>
              Your cart is empty.
            </Text>
          </Flex>
        )}
      </Flex>
    </Box>
  );
};

export default Cart;
