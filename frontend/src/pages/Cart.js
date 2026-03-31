import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import cartEmpty from "../assets/preview.png";
import {
  Badge,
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
import { UserContext } from "../context/UserContext";

const Cart = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const { handleRemoveProduct, cart } =
    useContext(ProductContext);
  const { searchValue, products } = useContext(SearchContext);
  const { user } = useContext(UserContext);

  const [addedCartProducts, setAddedCartProducts] = useState([]);
  const [totalAmount, setTotalAmount] = useState(
    localStorage.getItem("totalAmount") || 0
  );
  const [showModal, setShowModal] = useState(false);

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
      return;
    }

    if (!user.address.length) {
      setShowModal(true);
      return;
    }

    navigate("/checkout/details", {
      state: {
        totalAmount: Number(totalAmount),
        addedCartProducts,
      },
    });
  };

  return (
    <>
      <Box className="cart-shell startup-fade">
        <Flex flexDir="column" justifyContent="space-between" pb="0">
          <Box className="hero-panel" p={{ base: "24px", md: "32px", xl: "40px" }}>
            <Flex
              justifyContent="space-between"
              alignItems={{ base: "flex-start", md: "center" }}
              flexDir={{ base: "column", md: "row" }}
              gap="18px"
            >
              <Box>
                <Badge
                  bg="rgba(37, 99, 235, 0.12)"
                  color="#1d4ed8"
                  borderRadius="999px"
                  px="12px"
                  py="6px"
                  textTransform="none"
                  mb="14px"
                >
                  Checkout workspace
                </Badge>
                <Text as="h1" fontWeight="700" fontSize={{ base: "32px", lg: "48px" }} mb="8px">
                  Your cart, organized for a faster finish.
                </Text>
                <Text color="#64748b" fontSize={{ base: "15px", md: "18px" }} mb="0">
                  Review products, validate pricing, and move to checkout with a
                  clearer summary panel.
                </Text>
              </Box>

              <Button
                bg="white"
                color="#0f172a"
                alignItems="center"
                gap="8px"
                border="1px solid"
                borderColor="rgba(148, 163, 184, 0.22)"
                borderRadius="18px"
                px="20px"
                h="50px"
                _hover={{ backgroundColor: "#f8fafc" }}
                onClick={() => navigate(-1)}
              >
                <Icon as={LuArrowLeftToLine} w="20px" h="20px" />
                <Text mb="0">Continue shopping</Text>
              </Button>
            </Flex>
          </Box>

          <Flex
            justifyContent="space-between"
            alignItems={{ base: "flex-start", md: "center" }}
            flexDir={{ base: "column", md: "row" }}
            gap="12px"
            mt="24px"
            mb="18px"
          >
            <Box>
              <Text fontWeight="700" fontSize={{ base: "24px", lg: "30px" }} mb="4px">
                Cart overview
              </Text>
              <Text color="#64748b" mb="0">
                {addedCartProducts.length} item{addedCartProducts.length !== 1 ? "s" : ""} ready for checkout
              </Text>
            </Box>

            <Box className="startup-pill">Total payable: ${Number(totalAmount).toFixed(2)}</Box>
          </Flex>

          <Flex
            gap="24px"
            flexDir={{ base: "column", xl: "row" }}
            className="cart-grid"
          >
            {addedCartProducts.length > 0 ? (
              <>
                <Flex
                  gap="18px"
                  flexDir="column"
                  flex="1"
                >
                  {addedCartProducts.map((product, index) => (
                    <Box key={index}>
                      <CartProductDetails
                        product={product}
                        handleRemoveProduct={handleRemoveProduct}
                      />
                    </Box>
                  ))}
                </Flex>

                <Box w={{ base: "100%", xl: "360px" }} className="cart-summary-card" p="24px">
                  <Text fontSize="12px" textTransform="uppercase" letterSpacing="0.08em" color="#2563eb" fontWeight="800" mb="8px">
                    Payment summary
                  </Text>
                  <Text fontSize="30px" fontWeight="700" mb="6px">
                    ${totalAmount.toFixed(2)}
                  </Text>
                  <Text color="#64748b" mb="20px">
                    Includes all selected items and applied discounts.
                  </Text>

                  <Flex justifyContent="space-between" mb="10px">
                    <Text color="#64748b" mb="0">Items</Text>
                    <Text mb="0" fontWeight="700">{addedCartProducts.length}</Text>
                  </Flex>

                  <Flex justifyContent="space-between" mb="10px">
                    <Text color="#64748b" mb="0">Customer</Text>
                    <Text mb="0" fontWeight="700">{user?.firstname || "Guest"}</Text>
                  </Flex>

                  <Flex justifyContent="space-between" mb="18px">
                    <Text color="#64748b" mb="0">Delivery details</Text>
                    <Text mb="0" fontWeight="700">
                      {user?.address?.length ? "Ready" : "Needed"}
                    </Text>
                  </Flex>

                  <Button
                    bg="linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)"
                    color="white"
                    fontSize="18px"
                    borderRadius="18px"
                    _hover={{ backgroundColor: "#1d4ed8" }}
                    onClick={handleCheckout}
                    h="54px"
                    w="100%"
                    boxShadow="0 18px 36px rgba(37, 99, 235, 0.24)"
                  >
                    Checkout
                  </Button>
                </Box>
              </>
            ) : (
              <Flex
                alignItems="center"
                justifyContent="center"
                flexDir="column"
                className="section-panel startup-empty"
                p="32px"
                w="100%"
              >
                <Image w={{ base: "240px", md: "300px" }} src={cartEmpty} alt="empty cart" />

                <Text fontSize={{ base: "28px", md: "34px" }} color="#0f172a" fontWeight="700">
                  Your cart is empty.
                </Text>
                <Text color="#64748b" mb="0">
                  Add a few products to see your startup-style checkout flow come to life.
                </Text>
              </Flex>
            )}
          </Flex>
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
              onClick={() => navigate("/profile", { state: true })}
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
