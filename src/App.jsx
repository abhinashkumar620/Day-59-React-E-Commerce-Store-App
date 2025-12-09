import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ProductList from './pages/ProductList'
import Navbar from './components/Navbar'
import ProductDetail from './pages/ProductDetail'
import Card from './pages/Card'
import Checkout from './pages/Checkout'
import Footer from './components/Footer'
import OrderConfirmation from './pages/OrderConfirmation'



const App = () => {
  return (
    <>
      <div>
        <Router>
          <div className='min-h-screen bg-slate-950 text-white'>
            <Navbar />

            <Routes>
              <Route path='/' element={<ProductList />} />
              <Route path='/product/:id' element={<ProductDetail />} />
              <Route path='/card' element={<Card />} />
              <Route path='/checkout' element={<Checkout />} />
              <Route path='/checkout' element={<Checkout />} />
              <Route path='/order-confirmation' element={<OrderConfirmation />} />
            </Routes>
            <Footer />
          </div>
        </Router>


      </div>
    </>
  )
}

export default App
