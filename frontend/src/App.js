import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PageContent from './components/PageContent';
import SingleProduct from './components/SingleProduct';
import Cart from './components/Cart';
import axios from 'axios';
import { API_BASE_URL } from './config';
import OrderPage from './components/OrderPage';
import AppLayout from './components/AppLayout';

axios.defaults.baseURL = API_BASE_URL;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path='/' element={<PageContent />} />
          <Route path='/products/:productTitle' element={<SingleProduct />} />
          <Route path='/cartpage' element={<Cart />} />
          <Route path='/orders' element={<OrderPage />} />
          <Route path='/wishlist' element={<OrderPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
