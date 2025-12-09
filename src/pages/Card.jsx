import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { GoPlus, GoDash, GoX } from "react-icons/go";
import { FiChevronLeft } from "react-icons/fi";

const Card = () => {
  const { cart, cartTotal, cartCount, addToCart, removeFromCart } = useCart();

  return (
    <div className="container w-11/12 mx-auto px-4 md:px-7 py-6">

      {/* Back Button */}
      <div className="flex items-center mb-6">
        <Link to="/" className="flex items-center gap-2 text-pink-400  hover:text-pink-300 text-sm sm:text-base">
          <FiChevronLeft className="text-lg sm:text-xl" />
          <span>Back to All Products</span>
        </Link>
      </div>

      {/* Heading */}
      <h2 className="text-2xl font-bold mb-6 tracking-tight text-white">
        Shopping Cart ({cartCount})
      </h2>

      {/* Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* CART ITEMS */}
        <div id='cart' className="lg:col-span-2 space-y-4 max-h-[500px] overflow-y-auto hide-scrollbar">

          {cart.length === 0 ? (
            <p className="text-gray-400 text-center py-10">Your cart is empty.</p>
          ) : (
            cart.map(item => (
              <div
                key={item.id}
                className="bg-gray-800 p-4 rounded-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
              >
                
                {/* LEFT: Image + Details */}
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-md"
                  />
                  <div>
                    <h2 className="font-semibold text-white text-sm sm:text-base">{item.name}</h2>
                    <p className="text-pink-500 text-sm">₹{item.price}</p>
                  </div>
                </div>

                {/* RIGHT: Quantity + Remove */}
                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">

                  {/* Quantity Controls */}
                  <div className="bg-gray-700 flex items-center gap-3 rounded-full px-4 py-1">
                    <GoDash
                      onClick={() => removeFromCart(item.id)}
                      className="cursor-pointer text-white text-lg"
                    />
                    <p className="text-white">{item.quantity}</p>
                    <GoPlus
                      onClick={() => addToCart(item)}
                      className="cursor-pointer text-white text-lg"
                    />
                  </div>

                  {/* Price + Remove */}
                  <div className="flex items-center gap-3">
                    <p className="text-pink-500 font-semibold text-sm sm:text-base">
                      ₹{item.price * item.quantity}
                    </p>
                    <GoX
                      onClick={() => removeFromCart(item.id, true)}
                      className="text-red-500 cursor-pointer text-lg"
                    />
                  </div>

                </div>
              </div>
            ))
          )}

        </div>

        {/* SUMMARY BOX */}
        <div className="lg:col-span-1 bg-gray-900 p-6 rounded-2xl shadow-lg h-fit sticky top-24">

          <h3 className="text-lg font-semibold text-white mb-4">
            <span className="text-pink-400 text-xl">₹</span> {cartTotal} Order Total
          </h3>

          <div className="flex justify-between mb-3">
            <span className="text-gray-400">Subtotal ({cartCount})</span>
            <span className="text-gray-100">₹{cartTotal}</span>
          </div>

          <div className="flex justify-between mt-5">
            <span className="text-gray-400">Shipping (Express)</span>
            <span className="text-green-500">Free</span>
          </div>

          <div className="border-t border-gray-700 my-4" />

          <div className="flex justify-between font-bold text-white mb-4">
            <span>Total</span>
            <span className="text-pink -500">₹{cartTotal}</span>
          </div>

          <Link to="/checkout">
            <button className="w-full bg-pink-500 hover:bg-pink-400 text-white py-2 rounded-md transition font-semibold">
              Checkout
            </button>
          </Link>

          <p className="text-gray-500 mt-4 text-center text-xs">
            All transactions are encrypted and secure
          </p>

        </div>

      </div>
    </div>
  );
};

export default Card;
