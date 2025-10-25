


import React, { useState } from 'react';
// import HiDotsVertical from '../assets/img/icons/threeDots.svg';
// import emailIcon from "../assets/img/icons/email.svg";
// import phoneIcon from "../assets/img/icons/phone.svg";
// import iconDone from '../assets/img/icons/copied.svg';
import image1 from "../images/Avatar.svg";
import { Link } from 'react-router-dom';

export const AccountEmploi = ({ account, onSupprimerClick }) => {
  const { Photo_profil, full_name, email } = account||{};
  //   const [isEmailCopied, setIsEmailCopied] = useState(false);
  //   const [isPhoneCopied, setIsPhoneCopied] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false); // State to manage the dropdown

  //   const handleSupprimerClick = () => {
  //     if (onSupprimerClick) {
  //       onSupprimerClick(account.id); // Pass the account to be deleted
  //       setShowDropdown(false); 
  //     }
  //   };

  return (
    <div className='flex flex-col items-center bg-white shadow-1 px-10 pb-10 rounded-[10px] w-full max-w-[346px] mx-auto cursor-pointer hover:shadow-2xl transition relative pt-10 mb-5 '>
      <div className='main flex flex-col items-center gap-[25px] relative'>







        <div className='up flex flex-col items-center gap-[5px]'>
          <img
            src={Photo_profil || image1}
            alt='Profile'
            className='w-[75px] h-[75px] rounded-full'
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


        {/* <div className='down flex items-center gap-[70px] '>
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

        <div className='btns flex items-center border-2 outline-none border-[#E2E2E2] bg-white rounded-md text-[#8C8CA1] text-[16px] hover:border-purple-900 '>
          <Link to={`/admin/consulterEmploi/${account.id}`} style={{ fontFamily: 'Avenir LT Pro' }} className=' hover:text-purple-900 text-[16px] flex justify-center items-center  w-[200px] h-[37px] rounded-md '>Consulter emploi du temps</Link>


        </div>
      </div>
    </div>
  );
};

export default AccountEmploi;
