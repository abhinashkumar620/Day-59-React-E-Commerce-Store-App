import React from 'react'
import { HiHome } from 'react-icons/hi'
import { PiShoppingBagOpen } from 'react-icons/pi'
import { Link } from 'react-router-dom'
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const { cartCount } = useCart()
  return (
    <>
      <header className=' sticky top-0 bg-gray-950 backdrop-blur-md text-white shadow-2xl
      shadow-gray-950/70 border-b z-50'>
        <div className='container w-12/12 mx-auto px-4 py-4 flex justify-between items-center'>
          <Link to='/' className='flex items-center space-x-2 sm:space-x-3'>
          <HiHome className='w-7 h-7 sm:w-8 sm:h-8 text-pink-400 drop-shadow-lg' />
          <h1 className='text-xl sm:text-3xl font-extralight uppercase'>
            SHOP<span className='text-pink-400 font-semibold'>store</span>
          </h1>
        </Link>
          <nav className='flex items-center space-x-2 sm:space-x-3 md:space-x-6'>
            <Link
              to={'/card'}
                          className='relative p-3 bg-pink-500/10 rounded-xl hover:bg-pink-500/20 transition-all duration-300 border border-pink-400/50 shadow-lg'

            >
              <FaShoppingCart className='w-6 h-6 text-pink-400' />
              {cartCount > 0 && (
                <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5 flex items-center justify-center'>
                {cartCount}
              </span>
              )}
            </Link>
          </nav>



        </div>

      </header>
    </>
  )
}

export default Navbar
