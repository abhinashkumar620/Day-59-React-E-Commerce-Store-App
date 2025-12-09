import React from 'react'
import { Link } from 'react-router-dom'
import { FaShoppingCart } from "react-icons/fa";

import { useCart } from '../context/CartContext'
const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  return (
    <div className="bg-gray-900 mt-6 rounded-xl shadow-md overflow-hidden flex flex-col transition duration-300 transform border border-gray-800 hover:scale-105 hover:shadow-pink-900/40">

      {/* Image */}
      <Link to={`/product/${product.id}`} className="relative cursor-pointer group">
        <div className="w-full aspect-[4/3] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>


        {/* Category Badge */}
        <span className="absolute top-2 left-2 bg-pink-600 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-full shadow-lg">
          {product.category}
        </span>
      </Link>

      {/* Content */}
      <div className="p-2 sm:p-4 flex flex-col flex-grow">

        {/* Name */}
        <Link to={`/product/${product.id}`}>

          <h3 className="text-sm sm:text-lg font-semibold text-white line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-[10px] sm:text-sm text-gray-400 line-clamp-2 mt-1">
          {product.description}
        </p>

        {/* Bottom row */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-pink-400 font-bold text-sm sm:text-xl">
            ₹{product.price}
          </span>

          <button

           onClick={()=>addToCart(product)}
            className="px-2 py-1 sm:px-4 sm:py-2 bg-pink-600 text-white text-[10px] sm:text-sm rounded-lg hover:bg-pink-700 transition flex justify-center items-center gap-1"
          >
            <FaShoppingCart />
            Add To Card
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
