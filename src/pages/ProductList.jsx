import React, { useState } from 'react';

import CategoryFilter from '../components/CategoryFilter';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import img from '../image/img.jpg';

const ProductList = () => {
  const { products } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Filter products based on category and search term
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className='container mx-auto px-4 md:px-8 pt-8'>

      <CategoryFilter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <div className='py-5 rounded-md h-[280px]'>
        <img src={img} alt="Featured" className="w-full h-[280px] rounded-md" />
      </div>
      <h2 className='text-2xl mt-5 font-extrabold mx-auto px-4 md:px-7 pt-7'>
        Featured Gear ({filteredProducts.length})
      </h2>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 justify-center items-center z-50'>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
