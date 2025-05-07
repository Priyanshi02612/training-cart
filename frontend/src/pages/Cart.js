import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import cartEmpty from "../assets/preview.png";
import {
  Box,
  Button,
  Flex,
  Icon,
  Image,
  Modal,
  ModalBody,
  ModalContent,
  ModalOverlay,
  Text,
} from "@chakra-ui/react";
import { SearchContext } from "../context/SearchContext";
import CartProductDetails from "../components/CartProductDetails";
import { LuArrowLeftToLine } from "react-icons/lu";
import { sendPayment } from "../services/payment.service";
import { PUBLIC_KEY } from "../config";
import { loadStripe } from "@stripe/stripe-js";
import { UserContext } from "../context/UserContext";
import { placeOrder } from "../services/order.service";

const Cart = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const { handleRemoveProduct, cart, setCart, setOrderData, showToast } =
    useContext(ProductContext);
  const { searchValue, products } = useContext(SearchContext);
  const { user } = useContext(UserContext);

  const [addedCartProducts, setAddedCartProducts] = useState([]);
  const [totalAmount, setTotalAmount] = useState(
    localStorage.getItem("totalAmount") || 0
  );
  const [showModal, setShowModal] = useState(false);

  const addingAddress = true;

  const userId = localStorage.getItem("userId");

  const calculateTotalAmount = (products) => {
    return products.reduce(
      (total, product) =>
        total +
        (product.price - (product.discountPercentage / 100) * product.price) *
          product.productCount,
      0
    );
  };

  useEffect(() => {
    const updatedCartProducts = state
      ? [{ ...state.product, productCount: state.quantity }]
      : products
          .filter((product) => {
            const productInCart = cart.find(
              (item) => item.productId === product._id
            );
            return (
              productInCart &&
              product.title.toLowerCase().includes(searchValue.toLowerCase())
            );
          })
          .map((product) => ({
            ...product,
            productCount: cart.find((item) => item.productId === product._id)
              .quantity,
          }));

    setAddedCartProducts(updatedCartProducts);
    setTotalAmount(calculateTotalAmount(updatedCartProducts));
  }, [searchValue, products, cart, state]);

  const handleCheckout = async () => {
    if (!user.contact) {
      setShowModal(true);
    }

    if (!user.address.length) {
      setShowModal(true);
    }

    handlePlaceOrder();

    try {
      const stripe = await loadStripe(PUBLIC_KEY);
      const session = await sendPayment(addedCartProducts, totalAmount);

      setOrderData(session.data);

      localStorage.setItem("orderData", JSON.stringify(session.data));
      localStorage.setItem("totalAmount", totalAmount);

      const result = await stripe.redirectToCheckout({
        sessionId: session.id,
      });

      if (result.error) {
        console.error(result.error);
        return;
      }

      setCart([]);
    } catch (error) {
      console.error(error);
    }
  };

  const handlePlaceOrder = async () => {
    const orderDetails = {
      products: addedCartProducts,
      totalAmount,
    };

    try {
      const response = await placeOrder(orderDetails, userId);
      showToast(response.message, "success");
    } catch (error) {
      showToast(error.response.error, "error");
    }
  };

  return (
    <>
      <Box mt="40px" overflow="hidden">
        <Flex
          flexDir="column"
          justifyContent="space-between"
          p="24px"
          pb="0"
          h={`calc(${window.innerHeight}px - 130px)`}
        >
          <Flex
            justifyContent="space-between"
            alignItems={{ base: "normal", md: "center" }}
            flexDir={{ base: "column", md: "row" }}
          >
            <Text fontWeight="500" fontSize={{ base: "24px", lg: "32px" }}>
              Your Cart
            </Text>

            <Button
              bg="black"
              color="whitesmoke"
              letterSpacing="2px"
              alignItems="center"
              gap="4px"
              _hover={{ backgroundColor: "#463f3f" }}
              borderRadius="0"
              onClick={() => navigate(-1)}
            >
              <Icon as={LuArrowLeftToLine} w="20px" h="20px" />

              <Text mb="0">Continue Shopping</Text>
            </Button>
          </Flex>

          {addedCartProducts.length > 0 ? (
            <Flex
              gap="40px"
              flexDir="column"
              bg="whitesmoke"
              borderRadius="12px"
              p="24px"
              my="24px"
              mx="auto"
              w={{ base: "100%", lg: "75%" }}
              h="100%"
              overflow="auto"
              style={{ scrollbarWidth: "none" }}
            >
              {addedCartProducts.map((product, index) => (
                <Box key={index}>
                  <CartProductDetails
                    product={product}
                    handleRemoveProduct={handleRemoveProduct}
                  />
                </Box>
              ))}

              <Box textAlign="end">
                <Text fontSize="24px">Total: ${totalAmount.toFixed(2)}</Text>

                <Button
                  bg="black"
                  color="whitesmoke"
                  fontSize="20px"
                  letterSpacing="2px"
                  borderRadius="0"
                  _hover={{ backgroundColor: "#463f3f" }}
                  onClick={handleCheckout}
                >
                  Checkout
                </Button>
              </Box>
            </Flex>
          ) : (
            <Flex
              alignItems="center"
              justifyContent="center"
              flexDir="column"
              h="100%"
            >
              <Image w="25%" src={cartEmpty} alt="empty cart" />

              <Text fontSize="32px" color="grey">
                Your cart is empty.
              </Text>
            </Flex>
          )}
        </Flex>
      </Box>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} isCentered>
        <ModalOverlay
          bg="blackAlpha.300"
          backdropFilter="blur(4px) hue-rotate(0deg)"
        />
        <ModalContent>
          <ModalBody
            className="arsenal-sc"
            display="flex"
            alignItems="center"
            justifyContent="center"
            flexDir="column"
            gap="4px"
            p="32px 20px !important"
            bg="#f3f3f3"
            borderRadius="20px"
            boxShadow="lg"
          >
            <Text fontSize="20px" fontWeight="600" textAlign="center">
              {!user.contact
                ? "Please complete your profile to proceed with checkout."
                : !user.address.length
                ? "Please enter your shipping address to proceed with checkout."
                : null}
            </Text>

            <Flex gap="20px">
              <Button
                flex="1"
                border="none"
                bg="black"
                color="whitesmoke"
                letterSpacing="2px"
                borderRadius="0"
                _hover={{ backgroundColor: "#463f3f" }}
                onClick={() => setShowModal(false)}
              >
                Cancle
              </Button>

              <Button
                flex="1"
                border="none"
                bg="black"
                color="whitesmoke"
                letterSpacing="2px"
                borderRadius="0"
                _hover={{ backgroundColor: "#463f3f" }}
                onClick={() => navigate("/profile", { state: addingAddress })}
              >
                Ok
              </Button>
            </Flex>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default Cart;
