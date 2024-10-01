import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PageContent from './pages/PageContent';
import Cart from './pages/Cart';
import axios from 'axios';
import { API_BASE_URL } from './config';
import AppLayout from './components/AppLayout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import WishList from './pages/WishList';
import SingleProduct from './pages/SingleProduct';
import MyAccount from './pages/MyAccount';
import ResetPassword from './pages/ResetPassword';
import CheckoutSuccess from './pages/CheckoutSuccess';

axios.defaults.baseURL = API_BASE_URL;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path='/' element={<PageContent />} />
          <Route path='/products/:productTitle' element={<SingleProduct />} />
          <Route path='/cartpage' element={<Cart />} />
          <Route path='/wishlist' element={<WishList />} />
          <Route path='/profile' element={<MyAccount />} />
          <Route path='/checkout' element={<CheckoutSuccess />} />
        </Route>
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<RegisterPage />} />
        <Route
          path='/reset-password/:userId/:token'
          element={<ResetPassword />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
