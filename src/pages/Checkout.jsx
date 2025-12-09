import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineLocalLibrary } from "react-icons/md";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from 'react-router-dom';

const Checkout = () => {

  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate(); // <-- For navigation

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    zip: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setErrors({
      ...errors,
      [e.target.name]: ""
    });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.zip.trim()) newErrors.zip = "Zip code is required";
    else if (!/^\d{4,10}$/.test(formData.zip)) newErrors.zip = "Enter a valid zip code";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please correct the form errors!");
      return;
    }

    // Show toast
    toast.success(`Order Confirmed! 🎉 Total: ₹${cartTotal}`, { autoClose: 2000 });

    // Clear cart and navigate after a short delay so toast is visible
    setTimeout(() => {
      clearCart();
      // Navigate to OrderConfirmation page and pass formData via state
      navigate('/order-confirmation', { state: { formData } });

    }, 500); // 500ms is enough for toast animation
  };

  return (
    <div className="container w-11/12 mx-auto px-3 md:px-7 py-6 text-white">

      <h2 className="text-xl sm:text-2xl font-bold mb-4">Finalize Order</h2>

      <div className="flex flex-col lg:flex-row gap-5">

        {/* LEFT - FORM */}
        <div className="bg-gray-900 rounded-xl p-4 sm:p-6 w-full lg:w-7/12 shadow-lg">

          <h3 className="flex items-center gap-2 border-b border-gray-700 pb-3 mb-4">
            <IoLocationOutline className="text-2xl sm:text-3xl text-pink-400" />
            <span className="text-lg sm:text-xl font-bold text-pink-400">Shipping Information</span>
          </h3>

          <form className="space-y-3 sm:space-y-4" onSubmit={handleSubmit}>

            {/* Name */}
            <div>
              <label className="block mb-1 text-sm">Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full bg-gray-800 border p-2 text-sm rounded-md
                ${errors.name ? "border-red-500" : "border-gray-700"}`}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Address */}
            <div>
              <label className="block mb-1 text-sm">Address *</label>
              <input
                type="text"
                name="address"
                placeholder="Full Address"
                value={formData.address}
                onChange={handleChange}
                className={`w-full bg-gray-800 border p-2 text-sm rounded-md 
                ${errors.address ? "border-red-500" : "border-gray-700"}`}
              />
              {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
            </div>

            {/* City */}
            <div>
              <label className="block mb-1 text-sm">City *</label>
              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                className={`w-full bg-gray-800 border p-2 text-sm rounded-md 
                ${errors.city ? "border-red-500" : "border-gray-700"}`}
              />
              {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
            </div>

            {/* Zip */}
            <div>
              <label className="block mb-1 text-sm">Zip Code *</label>
              <input
                type="text"
                name="zip"
                placeholder="Zip Code"
                value={formData.zip}
                onChange={handleChange}
                className={`w-full bg-gray-800 border p-2 text-sm rounded-md 
                ${errors.zip ? "border-red-500" : "border-gray-700"}`}
              />
              {errors.zip && <p className="text-red-500 text-xs mt-1">{errors.zip}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-pink-500 hover:bg-pink-400 text-white py-2 sm:py-3 mt-4 rounded-lg text-sm sm:text-lg font-semibold transition-transform hover:scale-105"
            >
              Pay ₹{cartTotal}
            </button>

          </form>
        </div>

        {/* RIGHT - ORDER SUMMARY */}
        <div className="bg-gray-900 rounded-xl p-4 sm:p-6 w-full lg:w-4/12 shadow-lg h-fit">

          <div className="border-b border-gray-700 pb-2 mb-3 flex items-center gap-2">
            <MdOutlineLocalLibrary className="text-pink-500 text-xl sm:text-2xl" />
            <h2 className="text-lg sm:text-xl font-bold">Summary</h2>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-2 hide-scrollbar text-sm">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between border-b border-gray-700 pb-2">
                <span className="text-gray-300 text-xs sm:text-sm">
                  {item.name} (x{item.quantity})
                </span>
                <span className="text-pink-400 text-xs sm:text-sm">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400 text-xs sm:text-sm">Subtotal</span>
              <span className="font-semibold text-xs sm:text-sm">₹{cartTotal}</span>
            </div>

            <div className="flex justify-between border-b border-gray-700 pb-2">
              <span className="text-gray-400 text-xs sm:text-sm">Shipping</span>
              <span className="text-green-400 text-xs sm:text-sm">Free</span>
            </div>
          </div>

          <div className="flex justify-between items-center mt-3 text-pink-400 font-bold text-sm sm:text-lg">
            <p>Total Due:</p>
            <p>₹{cartTotal}</p>
          </div>

        </div>

        <ToastContainer position="top-right" theme="dark" />

      </div>
    </div>
  );
};

export default Checkout;
