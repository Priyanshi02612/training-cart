import { Badge, Box, Button, Flex, Icon, Text } from '@chakra-ui/react';
import React, { useContext } from 'react';
import { IoMdArrowDropright } from 'react-icons/io';
import { LuLogOut } from 'react-icons/lu';
import { UserContext } from '../context/UserContext';
import { Outlet } from 'react-router';

const AccountTabs = ({
  pages,
  selectedTab,
  handleTabChange,
  handleLogOutUser,
}) => {
  const { user } = useContext(UserContext);

  return (
    <Flex gap='24px' mx='auto' flexDirection={{ base: 'column', lg: 'row' }} className='account-grid'>
      <Flex
        flexDir='column'
        p='20px'
        className='account-sidebar'
        gap='12px'
        width={{ base: '100%', lg: '320px' }}
      >
        <Box
          p='16px'
          borderRadius='20px'
          bg='linear-gradient(135deg, rgba(37,99,235,0.08), rgba(56,189,248,0.12))'
          border='1px solid rgba(191, 219, 254, 0.8)'
        >
          <Text fontSize='12px' textTransform='uppercase' letterSpacing='0.08em' color='#2563eb' fontWeight='800' mb='6px'>
            Welcome back
          </Text>
          <Text fontSize='24px' fontWeight='700' mb='4px'>
            {user?.firstname || 'SwiftCart user'}
          </Text>
          <Text color='#64748b' mb='0'>
            Keep your account details accurate for faster checkout and smoother delivery.
          </Text>
        </Box>

        {pages.map((page, index) => (
          <Button
            key={index}
            padding='14px 16px'
            h='auto'
            alignItems='center'
            justifyContent='space-between'
            color={selectedTab === index ? 'white' : '#0f172a'}
            backgroundColor={selectedTab === index ? '#2563eb' : 'rgba(255,255,255,0.76)'}
            border='1px solid'
            borderColor={selectedTab === index ? 'transparent' : 'rgba(148, 163, 184, 0.18)'}
            borderRadius='18px'
            _hover={{ bgColor: selectedTab === index ? '#1d4ed8' : '#f8fafc' }}
            onClick={() => handleTabChange(index, page)}
            boxShadow={selectedTab === index ? '0 18px 36px rgba(37, 99, 235, 0.2)' : 'none'}
          >
            <Flex alignItems='center' gap='12px'>
              <Icon as={page.icon} w='20px' h='20px' />
              <Text mb='0' fontWeight='700'>
                {page.title}
              </Text>
            </Flex>

            <Icon as={IoMdArrowDropright} />
          </Button>
        ))}

        <Flex justifyContent='space-between' alignItems='center' gap='12px' mt='8px'>
          <Badge
            bg='rgba(15, 23, 42, 0.06)'
            color='#475569'
            borderRadius='999px'
            px='10px'
            py='6px'
            textTransform='none'
          >
            {user?.email || 'Account connected'}
          </Badge>

          <Button
            bg='white'
            color='#0f172a'
            border='1px solid'
            borderColor='rgba(248, 113, 113, 0.28)'
            borderRadius='16px'
            display={{ base: 'none', lg: 'flex' }}
            _hover={{ backgroundColor: '#fff1f2' }}
            onClick={handleLogOutUser}
            leftIcon={<LuLogOut />}
          >
            Log out
          </Button>
        </Flex>
      </Flex>

      <Box className='account-content' padding={{ base: '18px', md: '24px', xl: '28px' }} width='100%' minH='560px'>
        <Outlet />
      </Box>
    </Flex>
  );
};

export default AccountTabs;
