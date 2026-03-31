import React, { useContext } from 'react';
import Product from '../components/Product';
import useFetchData from '../hook/useFetchData';
import { getAllProductsCategories } from '../services/product.service';
import { SearchContext } from '../context/SearchContext';
import noDataFound from '../assets/no-data-found.jpg';
import {
  Badge,
  Box,
  Flex,
  Icon,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  SimpleGrid,
  Spinner,
  Text,
} from '@chakra-ui/react';
import CategoryBar from '../components/CategoryBar';
import { ProductContext } from '../context/ProductContext';
import { IoSearchOutline } from 'react-icons/io5';

const PageContent = () => {
  const {
    isLoading,
    data: categories,
    error,
  } = useFetchData(getAllProductsCategories);

  const {
    filteredProducts,
    selectedCategory,
    handleCategoryChange,
    searchValue,
    setSearchValue,
  } = useContext(SearchContext);
  const { showToast } = useContext(ProductContext);

  if (error) {
    return showToast('Error', 'error');
  }

  return (
    <Box className='startup-page startup-fade'>
      <Box className='hero-panel' p={{ base: '24px', md: '32px', xl: '40px' }} mb='24px'>
        <Flex
          justifyContent='space-between'
          alignItems={{ base: 'flex-start', lg: 'center' }}
          flexDir={{ base: 'column', lg: 'row' }}
          gap='20px'
        >
          <Box maxW='720px'>
            <Badge
              colorScheme='blue'
              bg='rgba(37, 99, 235, 0.12)'
              color='#1d4ed8'
              borderRadius='999px'
              px='12px'
              py='6px'
              mb='14px'
              textTransform='none'
              fontSize='12px'
            >
              Startup-ready shopping dashboard
            </Badge>
            <Text
              as='h1'
              fontSize={{ base: '32px', md: '44px', xl: '56px' }}
              lineHeight={{ base: '1.1', md: '1.04' }}
              fontWeight='700'
              mb='12px'
            >
              Discover standout products in a cleaner, faster storefront.
            </Text>
            <Text fontSize={{ base: '15px', md: '18px' }} color='#5b6476' mb='0'>
              Browse curated categories, find the right item quickly, and move
              from exploration to checkout with less friction.
            </Text>
          </Box>

          <Flex gap='12px' flexWrap='wrap'>
            <Box className='startup-pill'>{filteredProducts.length} products live</Box>
            <Box className='startup-pill'>Smart category browsing</Box>
            <Box className='startup-pill'>Responsive cart flow</Box>
          </Flex>
        </Flex>

        <Flex
          mt='24px'
          gap='12px'
          alignItems='center'
          flexDir={{ base: 'column', md: 'row' }}
        >
          <InputGroup
            bg='white'
            display={{ base: 'block', md: 'none' }}
            flex='1'
          >
            <Input
              type='text'
              placeholder='Search Products...'
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              bg='rgba(255,255,255,0.9)'
              border='1px solid'
              borderColor='rgba(148, 163, 184, 0.24)'
              borderRadius='18px'
              h='54px'
              pl='44px'
              _placeholder={{ color: '#94a3b8' }}
            />

            <InputLeftElement h='54px'>
              <Icon as={IoSearchOutline} w='22px' h='22px' color='#64748b' />
            </InputLeftElement>
          </InputGroup>

          <Select
            display={{ base: 'block', md: 'none' }}
            bg='rgba(255,255,255,0.9)'
            onChange={(e) => handleCategoryChange(e.target.value)}
            value={selectedCategory}
            border='1px solid'
            borderColor='rgba(148, 163, 184, 0.24)'
            borderRadius='18px'
            h='54px'
          >
            <option
              value={'All'}
              className={`${selectedCategory === 'All' ? 'active-category' : ''}`}
            >
              All
            </option>

            {categories?.map((category) => (
              <option
                value={category.slug}
                key={category.name}
                className={`${
                  selectedCategory === category.slug ? 'active-category' : ''
                }`}
              >
                {category.name}
              </option>
            ))}
          </Select>
        </Flex>
      </Box>

      <Flex gap='24px' justifyContent={{ base: 'center', md: 'normal' }} className='catalog-layout'>
        <CategoryBar />

        {isLoading ? (
          <Flex alignItems='center' justifyContent='center' w='100%' h='80vh' className='section-panel'>
            <Spinner size='lg' />
          </Flex>
        ) : filteredProducts.length === 0 ? (
          <Flex
            alignItems='center'
            justifyContent='center'
            w='100%'
            flexDir='column'
            gap='20px'
            className='section-panel startup-empty'
            p='32px'
          >
            <Image
              w={{ base: '220px', md: '280px' }}
              className='cart-empty'
              src={noDataFound}
              alt='no data found'
            />

            <Text fontSize={{ base: '26px', md: '32px' }} fontWeight='700'>
              No products match this search yet.
            </Text>
            <Text color='#64748b' mb='0'>
              Try another keyword or switch categories to explore more results.
            </Text>
          </Flex>
        ) : (
          <Box flex='1' className='section-panel' p={{ base: '16px', md: '22px' }}>
            <Flex
              justifyContent='space-between'
              alignItems={{ base: 'flex-start', md: 'center' }}
              flexDir={{ base: 'column', md: 'row' }}
              gap='12px'
              mb='18px'
            >
              <Box>
                <Text fontSize={{ base: '24px', md: '30px' }} fontWeight='700' mb='4px'>
                  Featured catalog
                </Text>
                <Text color='#64748b' mb='0'>
                  Explore products with clearer pricing, ratings, and purchase actions.
                </Text>
              </Box>
              <Box className='startup-pill'>Category: {selectedCategory}</Box>
            </Flex>
            <SimpleGrid
              columns={{ base: '1', lg: '3', xl: '4', '2xl': '5' }}
              spacing='5'
              className='product-container catalog-grid'
            >
              {filteredProducts?.map((product) => (
                <Product product={product} key={product.id} />
              ))}
            </SimpleGrid>
          </Box>
        )}
      </Flex>
    </Box>
  );
};

export default PageContent;
