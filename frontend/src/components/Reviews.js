import { Box, Flex, Icon, Text } from '@chakra-ui/react';
import moment from 'moment';
import React from 'react';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import Rating from 'react-rating';

const Reviews = ({ product }) => {
  return (
    <Box mt='48px' w='75%' mx='auto'>
      <Text fontSize='20px' fontWeight='bold'>
        Reviews:
      </Text>

      {product.reviews?.map((review, index) => (
        <Box
          key={index}
          border='1px solid'
          borderColor='#aaacae'
          borderRadius='4px'
          mt='20px'
          p='8px'
        >
          <Flex
            justifyContent='space-between'
            alignItems='center'
            fontSize='24px'
          >
            <Text mb='0'>{review.reviewerName}</Text>

            <Text fontSize='16px' mb='0'>
              {moment(review.date).startOf('hour').fromNow()}
            </Text>
          </Flex>

          <Text mb='0'>{review.comment}</Text>

          <Box fontSize='20px'>
            <Rating
              initialRating={review.rating}
              readonly
              emptySymbol={<Icon as={AiOutlineStar} color='transparent' />}
              fullSymbol={<Icon as={AiFillStar} color='#f3b90dde' />}
            />
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default Reviews;
