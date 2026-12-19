

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './container/Home/home';
import Loader from './component/Loader';
import loadingGif from './img/mortar.gif';
import About from './container/About/about';
import Header from './component/header';
import ProductDescription from './component/ProductDescription';
import Shop from './container/Shop/shop';
import Contact from './container/Contact/contact';
import Error from './container/Error/Error';
import Faqs from './container/FAQs/faqs';
import Blog from './container/Blogs/blog';
import HistoryAyurveda from './container/HistoryAyurveda/HistoryAyurveda';
import CategoryDescription from './component/CategoryDescription';
import { WishlistProvider } from './component/WishlistContext ';
import PrivacyPolicy from './container/PrivacyPolicy';
import TermsAndCondition from './container/TermsAndConditions';
import RefundPolicy from './container/RefundPolicy';
import BlogDetails from './component/BlogDetails';
import Wishlist from './component/Wishlist';
import ProductDetails from './component/ProductDetails';
import ComboDetails from './component/ComboDetails';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import SignUp from './component/SignUp';
import Footer from './component/footer';
import { CartProvider } from './component/CartContext ';
import CheckOut from './component/CheckOut';
import OrderConfirm from './component/OrderConfirm';
import AccountPage from './component/AccountPage';
import { AuthProvider } from './context/AuthContext';
import AccountDetails from './component/AccountDetails';
import OrderDetails from './component/OrderDetails';
import AccountSettings from './component/AccountSettings';
import ScrollToTop from './component/ScrollToTop';
import MedicineByDisease from './container/Shop/MedicineByDisease';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [isAssetsLoaded, setIsAssetsLoaded] = useState(false);

  useEffect(() => {
    const loaderShown = sessionStorage.getItem('loaderShown');

    if (!loaderShown) {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsAssetsLoaded(true);
        sessionStorage.setItem('loaderShown', 'true'); // mark loader as shown this session
      }, 16000);

      return () => clearTimeout(timer);
    } else {
      // Loader already shown this session, skip it
      setIsLoading(false);
    }
  }, []);

  const handleLoaderFinish = () => {
    setIsLoading(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    if (isAssetsLoaded) {
      handleLoaderFinish();
    }
  }, [isAssetsLoaded]);

  useEffect(() => {
    // Prevent browser from restoring scroll on refresh
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  return (
    <>
      {isLoading ? (
        <Loader
          gifSrc={loadingGif}
          size={200}
          loading={isLoading}
          onFinish={handleLoaderFinish}
        />
      ) : (
        <Router>
          <ScrollToTop />
          <div>
            <AuthProvider>
              <CartProvider>
                <WishlistProvider>
                  <Header />
                  <main className="main-content">
                    <ToastContainer />
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/product-description" element={<ProductDescription />} />
                      <Route path="/shop" element={<Shop />} />
                      <Route path="/medicine-by-disease" element={<MedicineByDisease />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/error" element={<Error />} />
                      <Route path="/faq" element={<Faqs />} />
                      <Route path="/blogs" element={<Blog />} />
                      <Route path="/history-ayurveda" element={<HistoryAyurveda />} />
                      <Route path="/categories/:slug" element={<CategoryDescription />} />
                      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                      <Route path="/terms-conditions" element={<TermsAndCondition />} />
                      <Route path="/refund-policy" element={<RefundPolicy />} />
                      <Route path="/blog-details/:slug" element={<BlogDetails />} />
                      <Route path="/wishlist" element={<Wishlist />} />
                      <Route path="/product-details/:slug" element={<ProductDetails />} />
                      <Route path="/combo-details/:slug" element={<ComboDetails />} />
                      <Route path="/sign-up" element={<SignUp />} />
                      <Route path="/checkout" element={<CheckOut />} />
                      <Route path="/order-confirm" element={<OrderConfirm />} />
                      <Route path="/account" element={<AccountPage />} />
                      <Route path="/account-details/:orderId" element={<AccountDetails />} />
                      <Route path="/order-details" element={<OrderDetails />} />
                      <Route path="/account-settings" element={<AccountSettings />} />
                    </Routes>
                  </main>
                  <Footer />
                </WishlistProvider>
              </CartProvider>
            </AuthProvider>
          </div>
        </Router>
      )}
    </>
  );
}

export default App;

