import React, { useState } from 'react';
import { FiSearch } from 'react-icons/fi'; 

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center bg-white border border-gray-300 rounded-md w-[100%] px-3 py-1">
      <FiSearch className="text-mygrey mr-2 w-6" /> {/* Search icon */}
      <input
        type="text"
        value={searchTerm}
        onChange={handleChange}
        placeholder="Rechercher"
        className="w-full  border-none" // Take up remaining space and remove outline on focus
      />
    </form>
  );
}

export default SearchBar;
