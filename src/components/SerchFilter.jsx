import React from "react";
import { CiSearch } from "react-icons/ci";

const SearchFilter = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="m-5 p-5 bg-gray-900 rounded-2xl shadow-xl border border-gray-800">
      <div className="
        flex items-center 
        border border-gray-700 
        rounded-xl 
        overflow-hidden 
        bg-gray-800 
        transition duration-300
        focus-within:ring-2 
        focus-within:ring-orange-500/50
        focus-within:border-orange-500
      ">
        <CiSearch className="w-5 h-5 text-gray-400 ml-4 flex-shrink-0" />
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 bg-transparent text-gray-200 placeholder-gray-500 outline-none"
        />
      </div>
    </div>
  );
};

export default SearchFilter;
