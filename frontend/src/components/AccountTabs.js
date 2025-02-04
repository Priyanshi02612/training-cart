import { Box, Button, Flex, Icon, Text } from "@chakra-ui/react";
import React, { useContext } from "react";
import { IoMdArrowDropright } from "react-icons/io";
import { UserContext } from "../context/UserContext";
import { Outlet } from "react-router";

const AccountTabs = ({
  pages,
  selectedTab,
  handleTabChange,
  handleLogOutUser,
}) => {
  const { user } = useContext(UserContext);
  return (
    <Flex gap="20px" mx="auto" flexDirection={{ base: "column", md: "row" }}>
      <Flex
        flexDir="column"
        p="20px"
        bg="white"
        gap="12px"
        width={{ base: "100%", md: "210px", lg: "300px" }}
      >
        <Text>Welcome, {user?.firstname}!</Text>

        {pages.map((page, index) => (
          <Button
            key={index}
            padding="12px"
            alignItems="center"
            justifyContent="space-between"
            color="black"
            backgroundColor={selectedTab === index ? "#dddddd" : "white"}
            borderRadius="4px"
            _hover={{ bgColor: "#dddddd" }}
            onClick={() => handleTabChange(index, page)}
          >
            <Flex alignItems="center" gap="8px">
              <Icon as={page.icon} w="24px" h="24px" />

              <Text mb="0">{page.title}</Text>
            </Flex>

            <Icon as={IoMdArrowDropright} />
          </Button>
        ))}

        <Button
          bg="black"
          color="whitesmoke"
          borderRadius="0"
          letterSpacing="2px"
          display={{ base: 'none', lg: 'flex' }}
          _hover={{ backgroundColor: "#463f3f" }}
          onClick={handleLogOutUser}
        >
          Log Out
        </Button>
      </Flex>

      <Box bgColor="white" padding="24px" width="100%" height="560px">
        <Outlet />
      </Box>
    </Flex>
  );
};

export default AccountTabs;
