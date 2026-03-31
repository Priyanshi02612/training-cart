import { Box, Flex, Icon, Text } from '@chakra-ui/react';
import moment from 'moment';
import React from 'react';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import Rating from 'react-rating';

const Reviews = ({ product }) => {
  return (
    <Box mt='24px'>
      <Box className='section-panel' p={{ base: '20px', md: '28px' }}>
        <Text
          fontSize='12px'
          textTransform='uppercase'
          letterSpacing='0.08em'
          color='#2563eb'
          fontWeight='800'
          mb='8px'
        >
          Customer voice
        </Text>
        <Text fontSize={{ base: '26px', md: '32px' }} fontWeight='700' mb='8px'>
          Reviews
        </Text>
        <Text color='#64748b' mb='0'>
          See what customers are saying before you add this product to your cart.
        </Text>

        <Box mt='22px'>
          {product.reviews?.map((review, index) => (
            <Box
              key={index}
              className='review-card'
              mt={index === 0 ? '0' : '16px'}
              p='18px'
            >
              <Flex
                justifyContent='space-between'
                alignItems={{ base: 'flex-start', md: 'center' }}
                gap='8px'
                flexDir={{ base: 'column', md: 'row' }}
              >
                <Text mb='0' fontWeight='700' fontSize='18px'>
                  {review.reviewerName}
                </Text>

                <Text fontSize='14px' mb='0' color='#94a3b8'>
                  {moment(review.date).startOf('hour').fromNow()}
                </Text>
              </Flex>

              <Box fontSize='18px' mt='8px' mb='10px'>
                <Rating
                  initialRating={review.rating}
                  readonly
                  emptySymbol={<Icon as={AiOutlineStar} color='transparent' />}
                  fullSymbol={<Icon as={AiFillStar} color='#f3b90dde' />}
                />
              </Box>

              <Text mb='0' color='#475569'>
                {review.comment}
              </Text>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Reviews;
