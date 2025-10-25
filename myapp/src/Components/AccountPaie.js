import React from 'react'
import image1 from "../assets/img/icons/coin.svg";
import image from "../images/Avatar.svg";
//import icons 
// import { BiBed , BiBath , BiArea} from 'react-icons/bi';

export const AccountPaie = ({ account,Photo_profile }) => {
  const { Photo_profil, full_name, email, grade_nom } = account || {};

  return (

    <div className='flex flex-col items-center bg-[white] shadow-1 p-10 rounded-[10px] w-full max-w-[346px] mx-auto cursor-pointer hover:shadow-2xl transition '>


      <div className='main flex flex-col items-center gap-[25px]'>
        <div className='up flex flex-col items-center '>
          <img
           
            src={Photo_profil || image}
            alt=''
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
        <div className='down flex items-center gap-[70px]'>
          <div className='grade flex flex-col items-center'>
            <span
              className='text-[#858585] text-[16px] font-medium'
              style={{ fontFamily: 'Avenir LT Pro' }}
            >
              Grade
            </span>
            <span
              className='text-[#1F4BF9] text-[16px] font-medium'
              style={{ fontFamily: 'Avenir LT Pro' }}
            >
              {grade_nom}
            </span>
          </div>

          {/* <div className='revenu flex flex-col items-center'>
            <span
              className='text-[#858585] text-[16px] font-medium'
              style={{ fontFamily: 'Avenir LT Pro' }}
            >
              Revenu
            </span>
            <div className='hsab flex items-center gap-[5px]'>
            <img
              src={image1}
               alt='Coin'
              className='w-[21px] h-[21px]' 
              style={{ color: '#22C55E' }}
            />
              
              <span
                className='text-[#22C55E] text-[16px] font-medium'
                style={{ fontFamily: 'Avenir LT Pro' }}
              >
                {revenu}
              </span>
            </div>
          </div> */}
        </div>
      </div>
    </div>


  );


};

export default AccountPaie;
