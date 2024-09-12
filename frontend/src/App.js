import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import PageContent from './components/PageContent';
import SingleProduct from './components/SingleProduct';
import Cart from './components/Cart';
import ProductProvider from './context/ProductContext';
import SearchProvider from './context/SearchContext';
import PaymentProvider from './context/PaymentContext';
import axios from 'axios';
import { API_BASE_URL } from './config';
import OrderPage from './components/OrderPage';

axios.defaults.baseURL = API_BASE_URL;

function App() {
  return (
    <div className='App position-relative vh-100 overflow-y-scroll'>
      <ProductProvider>
        <SearchProvider>
          <BrowserRouter>
            <Header />
            <PaymentProvider>
              <Routes>
                <Route path='/' element={<PageContent />} />
                <Route
                  path='/products/:productTitle'
                  element={<SingleProduct />}
                />
                <Route path='/cartpage' element={<Cart />} />
                <Route path='/orders' element={<OrderPage />} />
                <Route path='/wishlist' element={<OrderPage />} />
              </Routes>
            </PaymentProvider>
          </BrowserRouter>
        </SearchProvider>
      </ProductProvider>
    </div>
  );
}

export default App;
