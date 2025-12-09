import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { initialProducts } from '../data/product';
import { FiChevronLeft } from "react-icons/fi";
import { FaShoppingCart } from "react-icons/fa";
import { FaTag } from "react-icons/fa6";
import { HiOutlineBadgeCheck } from "react-icons/hi";
import { useCart } from '../context/CartContext'

const ProductDetail = () => {
  const { addToCart } = useCart()
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    setProduct(initialProducts.find(data => String(data.id) === id));
  }, [id]);

  if (!product) {
    return (
      <div className="text-center text-white mt-10 px-4">
        <p className="text-xl sm:text-2xl">Product Not Found</p>
        <Link to="/" className="text-pink -400 underline mt-4 block">
          Go Back
        </Link>

      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 bg-gray-800 min-h-screen w-full sm:w-11/12 md:w-10/12 rounded-2xl shadow-xl my-7 border border-gray-700">

      {/* Back Button */}
      <Link to="/">
        <button className="flex items-center gap-2 text-pink-400 hover:text-pink-300 transition text-sm sm:text-base">
          <FiChevronLeft className="text-lg sm:text-xl font-bold" />
          <span>Back to All Products</span>
        </button>
      </Link>

      {/* Main Layout */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 p-2 sm:p-4 md:p-6">

        {/* Product Image */}
        <div className="w-full">
          <div className="w-full bg-white flex justify-center items-center h-64 sm:h-72 md:h-96 rounded-lg overflow-hidden shadow-lg">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="text-gray-200 space-y-4 sm:space-y-5">

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">{product.name}</h1>

          {/* Price */}
          <p className="text-2xl sm:text-3xl text-pink-400 font-semibold">
            ₹{product.price}
          </p>

          {/* Section Header */}
          <div className="flex items-center gap-2 sm:gap-3 pb-1 sm:pb-2 border-b border-gray-700">
            <FaTag className="text-pink-400 text-base sm:text-lg" />
            <h3 className="text-sm sm:text-lg font-semibold">Product Overview</h3>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm md:text-base opacity-90 leading-relaxed">
            {product.description}
          </p>

          {/* Highlights */}
          <div className="bg-gray-900 px-3 sm:px-4 py-4 sm:py-5 rounded-md space-y-2 sm:space-y-3 border border-gray-700">

            {[
              "High-quality professional grade materials",
              "Comprehensive 1-year manufacturer warranty",
              "Immediate shipping for in-stock items",
            ].map((highlight, index) => (
              <div key={index} className="flex items-center gap-1 sm:gap-2">
                <HiOutlineBadgeCheck className="text-pink-400 text-base sm:text-xl" />
                <p className="text-xs sm:text-sm md:text-base">{highlight}</p>
              </div>
            ))}

          </div>

          {/* Buttons */}
          <button onClick={() => addToCart(product)} className="mt-3 sm:mt-4 bg-pink-500 active:scale-95 duration-300 flex justify-center items-center gap-2 sm:gap-3 hover:bg-pink-600 text-white w-full py-2 sm:py-3 rounded-lg transition text-sm sm:text-base">
            <FaShoppingCart />
            Add to Cart
          </button>

          <Link to="/">
            <button className="mt-2 sm:mt-3 border-2 border-pink-400 hover:bg-pink-600 hover:border-pink-600 text-white w-full py-2 sm:py-3 rounded-lg transition duration-300 text-sm sm:text-base">
              KEEP SHOPPING
            </button>
          </Link>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
