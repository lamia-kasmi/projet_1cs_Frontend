import React from 'react'
import Profile from '../../registration/Profile'
import { useContext } from 'react'
import { StepperContext } from '../../../contexts/StepperContext'
import { useEffect } from 'react'

import Radioeduecation from '../../registration/Radioedecation';
import { useState } from 'react'
import axiosInstance from '../../../axios'
import { useRef } from 'react'
import iconajouter from '../../../images/Frame.svg';
function Eduacation() {
  // const [isChecked, setIsChecked] = useState(false);


  const { userData, setUserData } = useContext(StepperContext);
  const [gradeOptions, setGradeOptions] = useState([]);
  const [isHovered, setIsHovered] = useState(false);
  const fileInputRef = useRef(null);
  const [logo, setLogo] = useState(null);
  const handleLogoChange = (event) => {
    const file = event.target.files[0];
    setLogo(file);
    console.log(file);
    setUserData(prev => ({ ...prev, Photo_profil: file }));
  };

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };
 

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // const handleChanges=(e)=>{
  //     const {name,value}=e.target;
  //     setUserData({...userData,[name]: value});
  useEffect(() => {
    // Fetch options for the "Grade" dropdown from the backend using Axios
    axiosInstance.get('grade/')
      .then(response => {
        // Set the fetched options in the state
        setGradeOptions(response.data);
      })
      .catch(error => {
        console.error('Error fetching grade options:', error);
      });
  }, []);

  // };
  const handleChangess = (e) => {
    const { name, checked } = e.target; // Utiliser `checked` au lieu de `value` pour récupérer l'état de la case à cocher
    setUserData(prev => {
      console.log({ ...prev, [name]: checked }); // Log updated state avec l'état de la case à cocher
      return { ...prev, [name]: checked }; // Mettre à jour la valeur avec l'état de la case à cocher
    });
  };
 
  const handleChanges = (e) => {
    const { name, value } = e.target;
    setUserData(prev => {
      console.log({ ...prev, [name]: value }); // Log updated state
      return { ...prev, [name]: value };
    });
  };
  // const handleAvatarUpdate = (imgSrc) => {
  //   setUserData(prev => ({
  //     ...prev,
  //     photo_profil: imgSrc // Update the key to "avatarUrl"
  //   }));
  // };
  return (
    <div className='flex flex-col '>
      <div className='flex flex-col justify-between'>
        <div className=' w-full   justify-center items-center text-center '>
          <h1 className='font-bold'>Educational informations</h1>
          <p className='text-[#8C8CA1] font-medium'>Veuillez saisir les informations educ de votre enseignants</p>
        </div>
        <div className='flex  w-full justify-between  '>
          <div className=' flex -mt-[2rem] info avec photos  w-[200px] '>

            {/* <Profile onAvatarUpdate={handleAvatarUpdate} /> */}
            <div className="ml-[-10%]  mt-[2rem]">
              <label
                htmlFor="logoInput"
                className="mt-4 mb-2 text-lg  font-bold"
              >
                
              </label>

              <input
                id="logoInput"
                type="file"
                accept="image/*"
                onChange={handleLogoChange}
                ref={fileInputRef}
                className="hidden  "
                        />
            
             
              {logo && (
                <div className="w-40 h-40  bg-gray-200 rounded-full overflow-hidden">
                  <img
                    src={URL.createObjectURL(logo)}
                    alt="Uploaded Logo"
                    className="object-cover  w-full h-full "
                  />
                </div>
              )}
               <button
                onClick={handleButtonClick}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="flex flex-row relative  mb-4 m-4 mx-auto bg-white border border-mybabygrey rounded-md  text-black  py-1 px-2 "
              >
                <img src={iconajouter} alt="Ajouter logo" className="p-1" />
                <p className="pt-1 ">Ajouter logo</p>
              </button>
            </div>


          </div>

          <div className='   ml-6 grade  w-[80%] '>
            <div className=' w-full h-6 mt-3  texy-xs leading-8  '>Grade</div>
          
              <select 
              className=" appearance-none cursor-pointer my-2 py-2 pr-[50%] pl-[7%] text-[#8C8CA1] rounded border border-gray-300 focus:outline-none focus:border-gray-200"
              name="grade" 
              onChange={handleChanges} 
              value={userData["grade"] || ""}
            >
              <option value="" disabled>Select grade</option>
              {/* Map through the fetched options and create option elements */}
              {gradeOptions.map(option => (
                <option key={option.id} value={option.id}>{option.nom}</option>
              ))}
            </select>

            <div className="mb-[0.125rem] block min-h-[1.5rem] pl-[1.5rem]">
              <input
                className="relative float-left -ml-[1.5rem] mr-[6px] mt-[0.15rem] h-[1.125rem] w-[1.125rem] appearance-none rounded-[0.25rem] border-[0.125rem] border-solid border-neutral-300 outline-none before:pointer-events-none before:absolute before:h-[0.875rem] before:w-[0.875rem] before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-[0px_0px_0px_13px_transparent] before:content-[''] checked:border-purple-900 checked:bg-purple-900 checked:before:opacity-[0.16] checked:after:absolute checked:after:-mt-px checked:after:ml-[0.25rem] checked:after:block checked:after:h-[0.8125rem] checked:after:w-[0.375rem] checked:after:rotate-45 checked:after:border-[0.125rem] checked:after:border-l-0 checked:after:border-t-0 checked:after:border-solid checked:after:border-white checked:after:bg-transparent checked:after:content-[''] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:shadow-none focus:transition-[border-color_0.2s] focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] focus:after:absolute focus:after:z-[1] focus:after:block focus:after:h-[0.875rem] focus:after:w-[0.875rem] focus:after:rounded-[0.125rem] focus:after:content-[''] checked:focus:before:scale-100 checked:focus:before:shadow-[0px_0px_0px_13px_#3b71ca] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:after:-mt-px checked:focus:after:ml-[0.25rem] checked:focus:after:h-[0.8125rem] checked:focus:after:w-[0.375rem] checked:focus:after:rotate-45 checked:focus:after:rounded-none checked:focus:after:border-[0.125rem] checked:focus:after:border-l-0 checked:focus:after:border-t-0 checked:focus:after:border-solid checked:focus:after:border-white checked:focus:after:bg-transparent dark:border-neutral-600 dark:checked:border-purple-900 dark:checked:bg-purple-900 dark:focus:before:shadow-[0px_0px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF]"
                type="checkbox"
                id="responsable"
                onChange={handleChangess}
                name="responsable"
                checked={userData["responsable"] || false} // Utiliser false comme valeur par défaut

              />

              <label
                className="inline-block pl-[0.15rem] hover:cursor-pointer"
                htmlFor="responsable">
                Enseignant Responsable
              </label>
            </div>
            <div className=''>
              <Radioeduecation />
            </div>



          </div>
        </div>
      </div>

    </div>
  )
}

export default Eduacation