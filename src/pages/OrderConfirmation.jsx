import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { AiOutlineCheckCircle } from 'react-icons/ai';

const OrderConfirmation = () => {
  const { state } = useLocation(); // Get data passed via navigate
  const { formData } = state || {}; // Destructure formData

  if (!formData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950 text-white">
        <div className="bg-gray-900 p-8 rounded-xl shadow-lg text-center">
          <h2 className="text-xl font-semibold mb-4">No order data found.</h2>
          <Link
            to="/"
            className="inline-block bg-pink-500 hover:bg-pink-400 text-white py-2 px-4 rounded transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950">
      <div className="bg-gray-900 p-8 sm:p-12 rounded-2xl shadow-2xl text-center max-w-md w-full">
        <AiOutlineCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
        <h1 className="text-2xl sm:text-3xl font-bold mb-2 text-white">Order Confirmed!</h1>
        <p className="text-gray-300 mb-6">Thank you, <span className="text-pink-400">{formData.name}</span>!</p>
        <div className="bg-gray-800 p-4 rounded-lg mb-6">
          <h2 className="font-semibold text-white mb-2">Shipping To:</h2>
          <p className="text-gray-300">{formData.address}</p>
          <p className="text-gray-300">{formData.city}, {formData.zip}</p>
        </div>
        <Link
          to="/"
          className="inline-block bg-pink-500 hover:bg-pink-400 text-white py-2 px-6 rounded-lg font-semibold transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default OrderConfirmation;
