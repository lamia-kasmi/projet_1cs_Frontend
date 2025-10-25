import React, { useState } from 'react';
import iconfilter from "../images/filter icon.svg";

function FilterBar({ onFilter }) {
  const [filterTerm, setFilterTerm] = useState('');

  const handleChange = (event) => {
    setFilterTerm(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onFilter(filterTerm);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center bg-white border border-gray-300 rounded-md px-3 py-1">
      <img src={iconfilter} className="text-gray-500 mr-2" /> {/* Filter icon */}
      <input
        type="text"
        value={filterTerm}
        onChange={handleChange}
        placeholder="Filtrer"
        className="w-full  border-none" // Take up remaining space and remove outline on focus
      />
    </form>
  );
}

export default FilterBar;
