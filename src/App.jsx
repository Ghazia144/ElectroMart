import { useState, useRef, useEffect } from 'react';
import { createBrowserRouter, RouterProvider, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';  
import Smartphones from './components/Smartphones';
import Laptops from './components/Laptops';
import Accessories from './components/Accessories';
import Product from './components/Product';
import Footer from './components/Footer';
import CartPage from './components/CartPage';
import Signup from './components/Signup';
import Login from './components/Login';
import './App.css';
import './index.css';

// ✅ ScrollToTop component
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' }); // or 'smooth' for animation
  }, [pathname]);
  return null;
}

// ✅ Layout wrapper to reuse Navbar + Footer
function Layout({ children, setIsDropdownOpen, isDropdownOpen, dropdownRef }) {
  return (
    <>
      <Navbar
        setIsDropdownOpen={setIsDropdownOpen}
        isDropdownOpen={isDropdownOpen}
        dropdownRef={dropdownRef}
      />
      <ScrollToTop /> {/* 👈 this makes each route scroll to top */}
      {children}
      <Footer />
    </>
  );
}

function App() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <Layout setIsDropdownOpen={setIsDropdownOpen} isDropdownOpen={isDropdownOpen} dropdownRef={dropdownRef}>
          <Home />
        </Layout>
      ),
    },
    {
      path: '/category/smartphones',
      element: (
        <Layout setIsDropdownOpen={setIsDropdownOpen} isDropdownOpen={isDropdownOpen} dropdownRef={dropdownRef}>
          <Smartphones />
        </Layout>
      ),
    },
    {
      path: '/category/laptops',
      element: (
        <Layout setIsDropdownOpen={setIsDropdownOpen} isDropdownOpen={isDropdownOpen} dropdownRef={dropdownRef}>
          <Laptops />
        </Layout>
      ),
    },
    {
      path: '/category/accessories',
      element: (
        <Layout setIsDropdownOpen={setIsDropdownOpen} isDropdownOpen={isDropdownOpen} dropdownRef={dropdownRef}>
          <Accessories />
        </Layout>
      ),
    },
    {
      path: '/cart/:id',
      element: (
        <Layout setIsDropdownOpen={setIsDropdownOpen} isDropdownOpen={isDropdownOpen} dropdownRef={dropdownRef}>
          <CartPage />
        </Layout>
      ),
    },
    {
      path: '/signup',
      element: (
        <Layout setIsDropdownOpen={setIsDropdownOpen} isDropdownOpen={isDropdownOpen} dropdownRef={dropdownRef}>
          <Signup />
        </Layout>
      ),
    },
    {
      path: '/login',
      element: (
        <Layout setIsDropdownOpen={setIsDropdownOpen} isDropdownOpen={isDropdownOpen} dropdownRef={dropdownRef}>
          <Login />
        </Layout>
      ),
    },
    {
      path: '/product/:id',
      element: (
        <Layout setIsDropdownOpen={setIsDropdownOpen} isDropdownOpen={isDropdownOpen} dropdownRef={dropdownRef}>
          <Product />
        </Layout>
      ),
    },
    {
      path: '*',
      element: <Navigate to="/" replace />,
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
