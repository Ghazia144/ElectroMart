import { useState, useEffect, useRef } from "react";
import { Zap, Search, ShoppingCart, UserPen, ChevronDown}
from "lucide-react";
import { Link } from 'react-router-dom';
import { useCart } from "../context/CartContext";
const Navbar = ({setIsDropdownOpen, isDropdownOpen, dropdownRef}) => {

  const [isMobile, setIsMobile] = useState(false);

useEffect(() => {
  const handleResize = () => setIsMobile(window.innerWidth < 640);
  handleResize();
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);


const { cart } = useCart();
const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
      <>
      <nav className="flex items-center justify-between h-16 px-4 md:px-10 bg-white shadow-sm sticky top-0 z-20">
        {/* Logo */}
        <Link to='/'>
        <div className="flex items-center text-2xl font-semibold italic cursor-pointer focus:outline-none max-md:text-xl max-sm:text-sm">
          <Zap className="inline mr-1 text-yellow-500 max-sm:w-4" fill="yellow" stroke="yellow" />
          Electro<span className="text-blue-800">Mart</span>
        </div>
        </Link>

        {/* Category Dropdown */}
        <div className="relative block" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className=" py-2 text-xl max-md:text-sm flex items-center focus:outline-none"
          >
            <span className="max-sm:hidden">Category</span> <ChevronDown className="ml-1 max-sm:w-4" size={18} />
          </button>
          {isDropdownOpen && (
            <div className="absolute left-0 mt-2 w-40 bg-white shadow-lg rounded">
                <Link onClick={() => setIsDropdownOpen(!isDropdownOpen)} to="/category/smartphones" className="block px-4 py-2 hover:bg-gray-100">Smartphones</Link>
                <Link onClick={() => setIsDropdownOpen(!isDropdownOpen)} to="/category/laptops" className="block px-4 py-2 hover:bg-gray-100">Laptops</Link>
                <Link onClick={() => setIsDropdownOpen(!isDropdownOpen)} to="/category/accessories" className="block px-4 py-2 hover:bg-gray-100">Accessories</Link>
    </div>
          )}
        </div>

        {/* Search Bar */}
<div className="flex items-center justify-between max-w-xs w-1/3 h-10 border border-gray-300 rounded-full px-3 overflow-hidden">
  <input
    className="flex-grow px-2 py-1 text-sm focus:outline-none min-w-0"
    type="text"
    placeholder={isMobile ? "" : "Search Product"}
  />
  <Search className="text-gray-500 flex-shrink-0 w-5 h-5 md:w-6 md:h-6" />
</div>




        {/* Icons */}
        <div className="flex items-center space-x-6">
          <Link to={'/cart/:id'}>
      <div className="relative cursor-pointer flex items-center text-lg max-md:text-sm">
        <ShoppingCart size={24} className="mr-1 max-sm:w-4" />
        <span className="max-sm:hidden">Cart</span>
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
            {cartCount}
          </span>
        )}
      </div></Link>

          <Link to={'/signup'}><div className="cursor-pointer flex items-center text-lg max-md:text-sm max-sm:text-xs">
            <UserPen size={24} className="mr-1 max-sm:w-4" /> <span className="max-sm:hidden">Signup</span>
          </div></Link>
        </div>
      </nav>
      <div className="w-full bg-gray-300 h-px"></div>
      </>
      
    
  );
};

export default Navbar;
