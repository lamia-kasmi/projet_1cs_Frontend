import React from 'react';

import EditPencil from '../../../assets/img/icons/editPencil.svg';
import { Link } from 'react-router-dom';
import logo from '../../../images/image 35.svg'
import { useState,useEffect } from 'react';


function MainAA() {
  const [userName, setUserName] = useState('');
  const [profilePhoto, setProfilePhoto] = useState('');
  const [role,setrole]=useState('');

  useEffect(() => {
    const name = localStorage.getItem('user_name');
    const photo = localStorage.getItem('profile_photo');
    const role = localStorage.getItem('role');
    if (name) setUserName(name);
    if (photo) setProfilePhoto(photo);
    if(role) setrole(role);
  }, []);
  return (
    <div className="flex h-full w-full">
      {/* <Sidebar /> Sidebar on the left */}
      <div className="flex flex-col w-full">
        {/* <Header /> Header on top */}

        <div className="flex flex-col bg-[#ECF1F4] h-full">
          {/* Top section - 'etablissement' */}
          {/* <div className="bg-[#E7EEFF] h-[334px] w-full flex items-center justify-center">
            <h2>Etablissement</h2>
          </div> */}
            <div className=' header h-[10%] w-[82%] bg-white flex items-center justify-between fixed'>
            <div className='ml-10 font-medium'> Vos Paramétre</div>
            <div className='flex justify-between items-center  '>
              
              <div>
                <img src={profilePhoto} alt="Profile" className="h-[60px] w-[60px] rounded-full mr-2" />
              </div>
              <div className='mr-10 flex flex-col'>
              <div className='font-bold'>{userName}</div>
              <p className='text-purple-700 text-center font-medium'>{role}</p>
               
              </div>
            </div>
          </div>



          <div className='bg-[#E7EEFF] h-[200px] w-full  flex items-center justify-center mt-[6%]'>
            <div className='bg-white w-[95%] h-[80%] flex flex-col justify-center rounded-md '>
              <div className='ml-4'>
                <h1>Etablisement</h1> </div>
              <div className='flex text-center items-center '>
                <div className='mx-5'>
                  <img
                    className=" h-20 w-auto "
                    src={logo }
                    alt="Your logo"
                  />
                </div>
                <div>
                  École supérieure en informatique 08 Mai 1945 - Sidi Bel Abbès -
                 
                </div>
              </div>

            </div>
          </div>

          {/* Bottom section */}
          <div className="flex-grow bg-white mt-4 px-12 mx-6">

            <p className="text-[#41414B] text-xl mt-10 font-bold">Agenda annuelle</p>

            <div className="dep-choice mt-2 flex items-center mb-[20px]">

              <p className="text-[#41414B] text-base font-medium mr-4">Gérer les jours occupés de cette année.</p>
 
            </div>

            <div className='mb-[50px] flex flex-col'>
              <Link to="/admin/parametres/agenda annuelle/semestre"
                className="flex items-center w-full h-[50px] px-6 bg-white border-t border-r border-l border-[#8aabff] text-[#41414B] text-[18px] font-[400] hover:bg-[#F1F5FF]"
              >
                <img src={EditPencil} alt="edit" className="mr-3 h-[30px] w-[30px]" />
                Les semestres
              </Link>
              <Link to="/admin/parametres/agenda annuelle/exam" 
                className="flex items-center w-full h-[50px] px-6 bg-white border-t border-r border-l border-[#8aabff] text-[#41414B] text-[18px] font-[400] hover:bg-[#F1F5FF]"
              >
                <img src={EditPencil} alt="edit" className="mr-3 h-[30px] w-[30px]" />
                Périodes d’examens
              </Link>
              <Link to="/admin/parametres/agenda annuelle/stg"
                className="flex items-center w-full h-[50px] px-6 bg-white border-t border-r border-l border-[#8aabff] text-[#41414B] text-[18px] font-[400] hover:bg-[#F1F5FF]"
              >
                <img src={EditPencil} alt="edit" className="mr-3 h-[30px] w-[30px]" />
                Période de stages 
              </Link>

              <Link to="/admin/parametres/agenda annuelle/vac" 
                className="flex items-center w-full h-[50px] px-6 bg-white border-t border-r border-l border-[#8aabff] text-[#41414B] text-[18px] font-[400] hover:bg-[#F1F5FF]"
              >
                <img src={EditPencil} alt="edit" className="mr-3 h-[30px] w-[30px]" />
                Les vacances 
              </Link>

              <Link to="/admin/parametres/agenda annuelle/fer"
                className="flex items-center w-full h-[50px] px-6 bg-white border border-[#8aabff] text-[#41414B] text-[18px] font-[400] hover:bg-[#F1F5FF]"
              >
                <img src={EditPencil} alt="edit" className="mr-3 h-[30px] w-[30px]" />
                Les jours fériés  
              </Link>

         </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainAA