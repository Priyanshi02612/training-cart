import { useContext, useEffect, useState } from 'react';
import { UserContext } from '../context/UserContext';
import { SearchContext } from '../context/SearchContext';
import { addToWishList, removeFromWishList } from '../services/product.service';
import { ProductContext } from '../context/ProductContext';

const useWishList = () => {
  const { userId } = useContext(UserContext);
  const { products } = useContext(SearchContext);
  const [wishListProducts, setWishListProducts] = useState([]);
  const { showToast, wishList, setWishList } = useContext(ProductContext);
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState(false);

  useEffect(() => {
    if (userId) {
      const productsData = products.filter((product) => {
        const productInWishList = wishList?.find(
          (item) => item === product._id
        );
        if (productInWishList) {
          return products.find((product) => product._id === productInWishList);
        }
        return productInWishList;
      });

      setWishListProducts(productsData);
    }
  }, [products, wishList, userId]);

  const addToWishlist = async (productId) => {
    if (!userId) return showToast('You are not logged in!', 'error');

    try {
      setAdding(true);

      const response = await addToWishList(productId, userId);
      setWishList(response.data.wishList);
      showToast(response.message, 'success');
    } catch (error) {
      showToast(error.response.data.error, 'error');
    } finally {
      setAdding(false);
    }
  };

  const removeFromWishlist = async (productId) => {
    if (!userId) return showToast('You are not logged in!', 'error');

    try {
      setRemoving(true);

      const response = await removeFromWishList(productId, userId);
      setWishList(response.data.wishList);
      showToast(response.message, 'success');
    } catch (error) {
      showToast(error.response.data.error, 'error');
    } finally {
      setRemoving(false);
    }
  };

  return {
    wishList,
    setWishList,
    wishListProducts,
    addToWishlist,
    removeFromWishlist,
    adding,
    removing,
  };
};

export default useWishList;
