import React from 'react';
import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
} from '@chakra-ui/react';
import OrderPage from '../components/OrderPage';
import Profile from '../components/Profile';
import Addresses from '../components/Addresses';
import Passwords from '../components/Passwords';

const AccordionItemComponent = ({ title, children }) => (
  <AccordionItem>
    <AccordionButton>
      <Box as='span' flex='1' textAlign='left' fontSize='20px' fontWeight='500'>
        {title}
      </Box>

      <AccordionIcon />
    </AccordionButton>

    <AccordionPanel pb={4}>{children}</AccordionPanel>
  </AccordionItem>
);

const AccountAccordion = () => (
  <Accordion
    defaultIndex={[0]}
    allowToggle
    display={{ base: 'block', lg: 'none' }}
  >
    <AccordionItemComponent title='Profile'>
      <Profile />
    </AccordionItemComponent>

    <AccordionItemComponent title='Orders'>
      <OrderPage />
    </AccordionItemComponent>

    <AccordionItemComponent title='Addresses'>
      <Addresses />
    </AccordionItemComponent>

    <AccordionItemComponent title='Passwords'>
      <Passwords />
    </AccordionItemComponent>
  </Accordion>
);

export default AccountAccordion;
