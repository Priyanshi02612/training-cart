import {
  Button,
  Flex,
  Icon,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
} from '@chakra-ui/react';
import React, { useContext } from 'react';
import { IoMdArrowDropright } from 'react-icons/io';
import OrderPage from '../components/OrderPage';
import Profile from '../components/Profile';
import Addresses from '../components/Addresses';
import Passwords from '../components/Passwords';
import { UserContext } from '../context/UserContext';

const AccountTabs = ({
  pages,
  selectedTab,
  handleTabChange,
  handleLogOutUser,
}) => {
  const { user } = useContext(UserContext);
  return (
    <Tabs
      variant='enclosed'
      index={selectedTab}
      onChange={handleTabChange}
      display={{ base: 'none', lg: 'block' }}
    >
      <Flex gap='20px' mx='auto' flexDirection={{ base: 'column', md: 'row' }}>
        <TabList>
          <Flex
            flexDir='column'
            p='20px'
            bg='white'
            gap='12px'
            width={{ base: '100%', md: '210px', lg: '300px' }}
          >
            <Text>Welcome, {user?.firstname}!</Text>

            {pages.map((page, index) => (
              <Tab
                key={index}
                _selected={{
                  color: 'black',
                  fontWeight: 'bold',
                  backgroundColor: '#dddddd',
                }}
                _focus={{ boxShadow: 'none' }}
                justifyContent='space-between'
              >
                <Flex alignItems='center' gap='8px'>
                  <Icon as={page.icon} w='24px' h='24px' />

                  <Text mb='0'>{page.title}</Text>
                </Flex>

                <Icon as={IoMdArrowDropright} />
              </Tab>
            ))}

            <Button
              bg='black'
              color='whitesmoke'
              borderRadius='0'
              letterSpacing='2px'
              _hover={{ backgroundColor: '#463f3f' }}
              onClick={handleLogOutUser}
            >
              Log Out
            </Button>
          </Flex>
        </TabList>

        <TabPanels bg='white' p='20px' flex='1'>
          <TabPanel>
            <Profile />
          </TabPanel>

          <TabPanel>
            <OrderPage />
          </TabPanel>

          <TabPanel>
            <Addresses />
          </TabPanel>

          <TabPanel>
            <Passwords />
          </TabPanel>
        </TabPanels>
      </Flex>
    </Tabs>
  );
};

export default AccountTabs;
