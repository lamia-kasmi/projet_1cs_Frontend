import React from 'react';
import FaPlus from '../assets/img/icons/addicon.svg';
import FaSearch from '../assets/img/icons/searchicon.svg';
import FaFilter from '../assets/img/icons/filtericon.svg';
import { useState } from 'react';
import axiosInstance from '../axios';
import { AccountContext } from '../Components/AccountContext';
import { useContext } from 'react';
import Register from './registration/Register';
import { useEffect } from 'react';

// Import relevant icons

const UsersCardsHeader = ({ totalUsers}) => {
  console.log('totaluser'+ totalUsers);

  const [modalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { accounts, setAccounts } = useContext(AccountContext);

  const handleInputChange = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.trim() === '') {
      // If search query is empty, fetch all users
      fetchAllUsers();
    } else {
      // Otherwise, perform search
      searchUsers(query);
    }
  };

  const fetchAllUsers = async () => {
    try {
      const response = await axiosInstance.get('users/');
      setAccounts(response.data);
      console.log('acount is '+response.data)
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const searchUsers = async (query) => {
    try {
      const response = await axiosInstance.get(`users/autocomplete/?q=${query}`);
      setAccounts(response.data);
    } catch (error) {
      console.error('Error searching users:', error);
    }
  };

  // const handleOpenModal = () => {
  //   setModalOpen(true);
  // };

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
    <div className='flex flex-col'>
  <div className='header h-[10%] w-[82%] bg-white flex items-center justify-between fixed '>
                <div className='ml-10 font-medium'> Vos enseignants</div>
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
<div className="main  flex justify-between items-center py-4 px-6 mt-[5rem] ">
      {/* Left side: All users and count */}
    

      <div className="flex items-center gap-2">
        <span
          className="text-[#41414B] text-[28px] font-extrabold"
          style={{ fontFamily: 'Avenir LT Pro' }}
        >
          All users
        </span>
        <span
          className="text-[#41414B] text-[28px] font-heavy"
          style={{ fontFamily: 'Avenir LT Pro' }}
        >
          <span className='text-[20px] text-[#8C8CA1]  font-medium '
           style={{ fontFamily: 'Avenir LT Pro' }}
           >
          {totalUsers}
          </span>
          
        </span>
      </div>




      {/* Right side: Button, search bar, filter button */}

      <div className="usersHeaderBTN flex items-center gap-4"> 
        {/* Add button */}
        
        <button 
        //  onClick={handleOpenModal}
        onClick={() => setModalOpen(true)}       
         className="flex items-center justify-center gap-2 w-[261px] h-[46px] bg-[#7D64FF] text-white rounded-[10px] text-[18px] font-medium"   

          style={{ fontFamily: 'Avenir LT Pro', }}
         
        >
          <img
            src={FaPlus}
            alt='add'
            className='w-[25px] h-[25px]'
          />
          Ajouter un enseignant 
        </button>
        
        

        {/* Search bar */}
        <div
          className="flex items-center gap-2 w-[261px] h-[46px] bg-white border border-[#D9D9D9] rounded-[10px] px-3"
        >
          <img
            src={FaSearch}
            alt='search'
            className='w-[25px] h-[25px]'
          />
          <input
           
           type="text"
           placeholder="Rechercher"
           className="text-[#41414B] text-[16px] font-medium"
           style={{ fontFamily: 'Avenir LT Pro' }}
           value={searchQuery}
            onChange={handleInputChange}
           

          />
        </div>

        {/* Filter button */}
        <button
          className="flex items-center gap-2 w-[110px] h-[46px] bg-white border border-[#D9D9D9] rounded-[10px] px-3 text-[#8C8CA1] text-[16px] font-medium"


          style={{ fontFamily: 'Avenir LT Pro' }}
        >
          <img
            src={FaFilter}
            alt='filter'
            className='w-[25px] h-[25px]'
          />
          Filters
        </button>
       

      </div>
     
      {modalOpen && (
        <Register
          
        closeModal={() => setModalOpen(false)}
        />
      )}
    </div>

    </div>
   
  );
};

export default UsersCardsHeader;
