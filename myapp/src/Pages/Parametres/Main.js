import React from 'react';

import EditPencil from '../../assets/img/icons/editPencil.svg';
import { Link } from 'react-router-dom';
import logo from '../../images/image 35.svg'
import { useState,useEffect } from 'react';
import axiosInstance from '../../axios';

function Main() {
  const [departments, setDepartments] = useState([]);
  const [selectedDepartmentId, setSelectedDepartmentId] = useState('');
  const [establishment, setEstablishment] = useState({ logo: '', nom_fr: '' });
  console.log(establishment)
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

  useEffect(() => {
    // Fetch departments data from backend API
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      // Fetch departments data using Axios
      const response = await axiosInstance.get('departements/');
      // Update departments state with the fetched data
      setDepartments(response.data);


        // Fetch establishment data using Axios
        const establishmentResponse = await axiosInstance.get('Etablissement/');
        // Update establishment state with the fetched data
        setEstablishment(establishmentResponse.data);
        console.log(establishmentResponse.data)
    } catch (error) {
      console.error('Error fetching departments:', error);
    }
  };
  const handleDepartmentChange = (event) => {
    setSelectedDepartmentId(event.target.value);
   console.log(selectedDepartmentId)
  
  };
  
  return (
    <div className="flex h-full">
      <div className="flex flex-col w-full">

        <div className="flex flex-col bg-[#ECF1F4] h-full">
          {/* Top section - 'etablissement' */}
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
          {/* <div className="bg-[#E7EEFF] h-[334px] w-full flex items-center justify-center">
            <h2>Etablissement</h2>
          </div> */}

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
                  {/* École supérieure en informatique 08 Mai 1945 - Sidi Bel Abbès - */}
                  {establishment.nom_fr}
                </div>
              </div>

            </div>
          </div>

          {/* Bottom section */}
          <div className="flex-grow  mt-1 px-10 mx-7 bg-white my-7">

            <p className="text-[#41414B] text-xl mt-10 font-bold">Gestion de vos départements</p>

            <div className="dep-choice mt-8 flex items-center mb-[40px]">

              <p className="text-[#41414B] text-base font-medium mr-4">Choisissez le département que vous voulez gérer</p>

              <select
                className="w-[315px] h-12 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25 bg-white border border-gray-300 rounded-md px-3 py-2"
                placeholder="Département"
                value={selectedDepartmentId}
                onChange={handleDepartmentChange}
              >
                {/* <option value="1cs">1CS</option>
                <option value="2cs">2CS</option> */}
                 {departments.map(department => (
                  <option key={department.id} value={department.id}>{department.nom}</option>
                ))}
              </select>
            </div>

            <div className='mb-[50px] flex flex-col'>
               {/* <Link    to={{
          pathname: '/admin/parametres/département/salle',
          state: { selectedDepartmentId }
        }} */}
        <Link to={`/admin/parametres/département/salle/${selectedDepartmentId}`}
        
              
                className="flex items-center w-full h-[50px] px-6 bg-white border-t border-r border-l border-[#8aabff] text-[#41414B] text-[18px] font-[400] hover:bg-[#F1F5FF]"
              >
                <img src={EditPencil} alt="edit" className="mr-3 h-[30px] w-[30px]" />
                Gestion des Salles
              </Link>
              <Link to={`/admin/parametres/département/spec/${selectedDepartmentId}`}
                className="flex items-center w-full h-[50px] px-6 bg-white border-t border-r border-l border-[#8aabff] text-[#41414B] text-[18px] font-[400] hover:bg-[#F1F5FF]"
              >
                <img src={EditPencil} alt="edit" className="mr-3 h-[30px] w-[30px]" />
                Gestion des Spécialités
              </Link>
              <Link to={`/admin/parametres/département/promo/${selectedDepartmentId}`}
                className="flex items-center w-full h-[50px] px-6 bg-white border-t border-r border-l border-[#8aabff] text-[#41414B] text-[18px] font-[400] hover:bg-[#F1F5FF]"
              >
                <img src={EditPencil} alt="edit" className="mr-3 h-[30px] w-[30px]" />
                Gestion des Promos
              </Link>

              <Link to={`/admin/parametres/département/matiere/${selectedDepartmentId}`}
                className="flex items-center w-full h-[50px] px-6 bg-white border-t border-r border-l border-[#8aabff] text-[#41414B] text-[18px] font-[400] hover:bg-[#F1F5FF]"
              >
                <img src={EditPencil} alt="edit" className="mr-3 h-[30px] w-[30px]" />
                Gestion des Matiéres
              </Link>

              <Link to={`/admin/parametres/département/section/${selectedDepartmentId}`} 
                className="flex items-center w-full h-[50px] px-6 bg-white border border-[#8aabff] text-[#41414B] text-[18px] font-[400] hover:bg-[#F1F5FF]"
              >
                <img src={EditPencil} alt="edit" className="mr-3 h-[30px] w-[30px]" />
                Gestion des Sections 
              </Link>
              <Link to={`/admin/parametres/département/groupe/${selectedDepartmentId}`} 
                className="flex items-center w-full h-[50px] px-6 bg-white border border-[#8aabff] text-[#41414B] text-[18px] font-[400] hover:bg-[#F1F5FF]"
              >
                <img src={EditPencil} alt="edit" className="mr-3 h-[30px] w-[30px]" />
                Gestion des Groupes 
              </Link>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;