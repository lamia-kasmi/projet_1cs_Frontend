


import React, { useState } from 'react';
import HiDotsVertical from '../assets/img/icons/threeDots.svg';
import avt from '../images/avatar1.png'
import { Link } from 'react-router-dom';
import './Animation.css'
export const AccountAdmin = ({ account , onSupprimerClick, Photo_profile }) => {
  const { Photo_profil, full_name, email, num_admin  } = account ||{};
 
  const [showDropdown, setShowDropdown] = useState(false); // State to manage the dropdown
  const [isHovered, setIsHovered] = useState(false);

  // const handleSupprimerClick = () => {
  //   if (onSupprimerClick) {
  //     onSupprimerClick(account); // Pass the account to be deleted
  //     setShowDropdown(false); 
  //   }
  // };
  
  const handleSupprimerClick = () => {
    if (onSupprimerClick) {
      console.log( 'id supprimer',account.id);
      console.log(onSupprimerClick)
      onSupprimerClick(account.id); // Pass the account to be deleted
      setShowDropdown(false); 
     
    }
  };

  return (
    <div className='flex flex-col items-center bg-white shadow-1 px-10 pb-10 rounded-[10px] w-full max-w-[346px] mx-auto cursor-pointer hover:shadow-2xl transition relative '>
      <div className='main flex flex-col items-center gap-[25px] relative'>

        {/* "ThreePoints" div with the three dots icon */}
        <div
          className='self-end cursor-pointer'
          onClick={() => setShowDropdown(!showDropdown)} // Toggle dropdown on click
        >
          <img
            src={HiDotsVertical}
            alt='Three dots icon'
            className='w-[24px] h-[24px] text-gray-500'
          />
        </div>

        {/* Dropdown with "Modifier" and "Supprimer" */}
        {showDropdown && (
          <div className='dropdown flex flex-col absolute bg-[#ECF1F4] border border-[#E2E2E2] rounded-[5px] mt-[5px] mr-[5px] top-[5%] right-0 z-10'>
            <Link to={`/admin/enseignants/comptes/admin/update/${account.id}`}
              className='py-2 px-4 text-center text-[#41414B] hover:bg-[#E7EEFF] w-full'
              style={{ fontFamily: 'Avenir LT Pro', fontWeight: '500', fontSize: '14px' }}
            >
              Modifier
            </Link>
            <button
              onClick={handleSupprimerClick}
              className='py-2 px-4 text-center text-[#41414B] hover:bg-[#E7EEFF] w-full'
              style={{ fontFamily: 'Avenir LT Pro', fontWeight: '500', fontSize: '14px' }}
            >
              Supprimer
            </button>
          </div>
        )}

        <div className='up flex flex-col items-center gap-[10px]'>
          {/* <img
            src={ Photo_profil|| avt}
            alt='Profile'
            className='w-[100px] h-[100px] rounded-full border-2 border-purple-900'
          /> */}
      <img
      src={Photo_profil|| avt}
      alt='Profile'
      className={`w-[100px] h-[100px] rounded-full border-2 ${
        isHovered ? 'border-animation' : 'border-purple-900'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    />
     
   

          <span
            className='text-[#41414B] text-[20px] font-bold'
            style={{ fontFamily: 'Avenir LT Pro' }}
          >
            {full_name}
          </span> 

          <span
            className='text-[#8C8CA1] text-[16px]'
            style={{ fontFamily: 'Avenir LT Pro' }}
          >
            {email}
          </span>
        </div>

       {/* 
        <div className='down flex items-center gap-[70px] '>
          <div className='grade flex flex-col items-center'>
            <span
              className='text-[#858585] text-[16px] font-medium'
              style={{ fontFamily: 'Avenir LT Pro' }}
            >
              Grade
            </span>
            <span
              className='text-[#1F4BF9] text-[16px]'
              style={{ fontFamily: 'Avenir LT Pro' }}
            >
              {grade_nom}
            </span>
          </div>

        </div> */}
         
        <div className='down flex items-center gap-[70px] '>
          <div className='grade flex flex-col items-center'>
            {/* <span
              className='text-[#858585] text-[16px] font-medium'
              style={{ fontFamily: 'Avenir LT Pro' }}
            >
              Grade
            </span> */}
            <span
              className='text-[#1F4BF9] text-[16px]'
              style={{ fontFamily: 'Avenir LT Pro' }}
            >
              {num_admin}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AccountAdmin;
