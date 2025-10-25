


import React, { useState } from 'react';
import HiDotsVertical from '../assets/img/icons/threeDots.svg';
import emailIcon from "../assets/img/icons/email.svg";
import phoneIcon from "../assets/img/icons/phone.svg";
import iconDone from '../assets/img/icons/copied.svg';
import image1 from "../images/Avatar.svg";
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export const AccountUsers = ({ account , onSupprimerClick, Photo_profile }) => {
  
  const { Photo_profil, full_name, email, grade_nom } = account || {};

  //console.log('Photo profile in AccountUsers:', Photo_profile);
  const [isEmailCopied, setIsEmailCopied] = useState(false);
  const [isPhoneCopied, setIsPhoneCopied] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false); // State to manage the dropdown

 
 


  const handleSupprimerClick = () => {
    if (onSupprimerClick) {
      console.log( 'id supprimer',account.id);
      console.log(onSupprimerClick)
      onSupprimerClick(account.id); // Pass the account to be deleted
      setShowDropdown(false); 
     
    }
  };
  

  return (
    <div className='flex flex-col items-center bg-white shadow-1   pb-5 rounded-[10px] w-full max-w-[320px] mx-auto cursor-pointer hover:shadow-2xl transition relative '>
      <div className='main flex flex-col items-center gap-[25px] relative '>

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
            <Link to={`/admin/enseignants/comptes/update/${account.id}`}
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

        <div className='up flex flex-col items-center gap-[10px] '>
          <img
          
            src={Photo_profil|| Photo_profile}
            alt='Profile'
            className='w-[100px] h-[100px] rounded-full mt-[-1rem] border-2 border-purple-900'
          />

          <span
            className='text-[#41414B] text-[20px] font-bold '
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


        <div className='down flex items-center gap-[70px] '>
          <div className='grade flex flex-col items-center'>
            <span
              className='text-[#858585] text-[16px] font-medium mt-[-1.5rem] '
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

        </div>

        <div className='btns flex items-center gap-[17px] mt-[-1rem]'>
          <button
            className={`flex justify-center items-center gap-[5px] w-[125px] h-[37px] rounded-[10px] transition-colors ${isEmailCopied ? 'bg-[#E7EEFF] text-[#7D64FF]' : 'bg-white hover:bg-[#E7EEFF] text-[#858585]'}`}
            style={{ fontFamily: 'Avenir LT Pro' }}
            onClick={() => {
              setIsEmailCopied(true);
              setTimeout(() => setIsEmailCopied(false), 2000); // Reset after 2 seconds
            }}
          >
            <img
              src={isEmailCopied ? iconDone : emailIcon}
              alt=''
              className='w-[24px]'
            />
            {isEmailCopied ? 'Copied' : 'Email'}
          </button>

          <div className='h-[37px] w-[2px] bg-[#E2E2E2]' /> {/* Vertical separator */}

          <button
            class={`flex justify-center items-center gap-[5px] w-[125px] h-[37px] rounded-[10px] transition-colors ${isPhoneCopied ? 'bg-[#E7EEFF] text-[#7D64FF]' : 'bg-white hover:bg-[#E7EEFF] text-[#858585]'}`}
            style={{ fontFamily: 'Avenir LT Pro' }}
            onClick={() => {
              setIsPhoneCopied(true);
              setTimeout(() => setIsPhoneCopied(false), 2000); // Reset after 2 seconds
            }}
          >
            <img
              src={isPhoneCopied ? iconDone : phoneIcon}
              alt=''
              className='w-[24px]'
            />
            {isPhoneCopied ? 'Copied' : 'Call'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountUsers;
