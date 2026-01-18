import React from 'react'
import { Link } from 'react-router-dom';
import { Facebook , Instagram} from "lucide-react";

const Footer = () => {
  return (
    <div>
      <footer className="bg-gray-900 text-gray-200 py-6">
            <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
              <div>
                <Link to="/" className="text-2xl font-bold text-white">
                  Electro<span className="text-blue-800 italic">Mart</span>
                </Link>
                <p className="mt-2 text-sm text-gray-400">
                  Your one-stop shop for the latest electronics.
                </p>
              </div>
      
              <div>
                <h4 className="text-white font-semibold mb-2">Quick Links</h4>
                <ul className="space-y-1 text-sm">
                  <li><Link to="/" className="hover:text-white">Home</Link></li>
                  <li><Link to="/category/smartphones" className="hover:text-white">Smartphones</Link></li>
                  <li><Link to="/category/laptops" className="hover:text-white">Laptops</Link></li>
                  <li><Link to="/category/accessories" className="hover:text-white">Accessories</Link></li>
                </ul>
              </div>
      
              <div className='flex flex-col justify-center items-center max-md:items-start'>
                <h4 className=" text-white font-semibold mb-2">Social Media Links</h4>
                <ul className="space-y-1 text-sm">
                   <li><a href="https://www.facebook.com/ghazia.sheikh" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    <Facebook size={20} />
                  </a></li>
                  <li><a href="https://instagram.com/ghazia.sheikh.79" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    <Instagram size={20} />
                  </a></li>
                </ul>
              </div>
      
              <div>
                <h4 className="text-white font-semibold mb-2">Contact</h4>
                <p className="text-sm text-gray-400">support@electromart.com</p>
                <a href="mailto:ghaziasheikh749@gmail.com" className="text-sm hover:text-gray-400">
          ghaziasheikh749@gmail.com
        </a>
              </div>
            </div>
      
            <div className="text-center text-xs text-gray-500 mt-6 border-t border-gray-800 pt-4">
              © {new Date().getFullYear()} ElectroMart. All rights reserved.
            </div>
          </footer>
    </div>
  )
}

export default Footer
