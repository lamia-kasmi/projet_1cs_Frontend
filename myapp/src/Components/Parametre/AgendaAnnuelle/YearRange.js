

import React, { useState } from 'react';

const YearRange = ({ onModification }) => {
  const [inputValue, setInputValue] = useState('');

  // Function to handle input change
  const handleChange = (e) => {
    let value = e.target.value;

    // Only allow digits and slash ("/") in the input
    value = value.replace(/[^\d/]/g, '');

    // If the length of the input is greater than 4, insert a slash at index 4
    if (value.length === 4) {
      value = value.slice(0, 4) + '/' + value.slice(4);
    }

    // Update the input value  vqlue = inputvqlue.split('/')
    setInputValue(value);
    onModification();
  };

  return (
    <div className='flex items-center'>
      <p className="text-[16px] mr-[30px] font-['Avenir LT Pro']  text-[#41414B]"
        style={{ fontWeight: 600 }}>
        Année académique
      </p>

      <input
        className='my-[50px] bg-[#F6F9FF] w-[20%] h-[45px] border border-[#DBDBDB] px-[10px] rounded-[10px] focus:border-[#7D64FF] outline-none'
        type="text"
        value={inputValue}
        placeholder="YYYY/YYYY"
        maxLength="9"
        onChange={handleChange}
      />
    </div>


  );
};



export default YearRange