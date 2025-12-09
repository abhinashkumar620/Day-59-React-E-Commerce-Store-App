import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10  mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-0">
          
          {/* Logo & Brand */}
          <div className="flex flex-col items-start">
            <h1 className="text-2xl font-bold mb-2">SHOP<span className="text-pink-500">STORE</span></h1>
            <p className="text-gray-400 text-sm">
              Your one-stop shop for quality gear and accessories.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col sm:flex-row gap-6">
            <div>
              <h3 className="font-semibold mb-2">Shop</h3>
              <ul className="text-gray-400 text-sm space-y-1">
                <li><Link to="/products" className="hover:text-orange-400">Products</Link></li>
                <li><Link to="/about" className="hover:text-orange-400">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-orange-400">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Support</h3>
              <ul className="text-gray-400 text-sm space-y-1">
                <li><Link to="/faq" className="hover:text-orange-400">FAQ</Link></li>
                <li><Link to="/shipping" className="hover:text-orange-400">Shipping</Link></li>
                <li><Link to="/returns" className="hover:text-orange-400">Returns</Link></li>
              </ul>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="p-2 rounded-full hover:bg-orange-500/20 transition-colors">
              <FaFacebookF />
            </a>
            <a href="#" className="p-2 rounded-full hover:bg-orange-500/20 transition-colors">
              <FaTwitter />
            </a>
            <a href="#" className="p-2 rounded-full hover:bg-orange-500/20 transition-colors">
              <FaInstagram />
            </a>
            <a href="#" className="p-2 rounded-full hover:bg-orange-500/20 transition-colors">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-8"></div>

        {/* Bottom Section */}
        <div className="mt-4 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} SHOPstore. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
