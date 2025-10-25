import React from "react";
import iconnext from "../../../images/next icon.svg";
import { useState, useRef } from "react";
import iconajouter from '../../../images/Frame.svg';
import greycircul from '../../../images/circul grey.svg';
import iconDelete from '../../../images/supprimer.svg';
import ParametreEtablisementTable  from '../../../Components/Parametre/ParametreEtablisementTable'
import axiosInstance from "../../../axios";
//import axiosInstance from "../../../axios";

//import axios from "axios";
import { useEffect } from "react";

// const axiosInstance = axios.create({
//   baseURL: 'http://127.0.0.1:8000/testing/', // Update with your API base URL
//   timeout: 1000,
//   headers: { 'Content-Type': 'multipart/form-data' }
// });
function ParametreEtablisement() {
  const usersData = [
    {
      nom_departement: 'Prepa',
    },
    {
      nom_departement: 'sup'
    }
  ];

  const [logo, setLogo] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const fileInputRef = useRef(null);
  const [DepartName, setDepartName] = useState(""); 
  const [List, setList] = useState([]);
  const [nomFr, setNomFr] = useState('');
  const [nomAr, setNomAr] = useState('');
  const [ministereFr, setMinistereFr] = useState('');
  const [ministereAr, setMinistereAr] = useState('');


  const handleLogoChange = (event) => {
    const file = event.target.files[0];
    setLogo(file);
    console.log(file)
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
  const [inputValue, setInputValue] = useState('');

  const handleChange = (event) => {
    setInputValue(event.target.value);
  };
 //enregister data :
 const handleEnregistrer = async (e) => {
  e.preventDefault();
  const formData = new FormData();
  formData.append('nom_fr', nomFr);
  formData.append('nom_ar', nomAr);
  formData.append('ministere_fr', ministereFr);
  formData.append('ministere_ar', ministereAr);
  
  if (logo) {
    formData.append('logo', logo);
  }

  try {
    // const response = await axiosInstance.post('Etablissement/', formData);
    // console.log(formData)
    // console.log('Success:', response.data);
    const response = await axiosInstance.post('Etablissement/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    console.log(formData)
  console.log('Success:', response.data);
  setNomFr('');
  setNomAr('');
  setMinistereFr('');
  setMinistereAr('');
  setLogo(null);
  } catch (error) {
    console.error('Error:', error);
  }
};

  return (
    <div className="w-full h-full  ">

      {/* hna tbda la bage  */}

      <div className="w-full h-full bg-mybabyblue2 justify-center rounded-md flex flex-col">
        <div className="bg-white rounded-md h-1/6 m-4">
          <div className="grid grid-rows-2 gap-4 w-[96%] h-[96%]">
            <div className="flex bg-white h-full rounded-md flex-col items-center justify-center font-bold pt-8 pl-8 pb-2">
              <h2>Bienvenue sur HoraPay</h2>
              <p>
                votre site de gestion des heures supplémentaires des
                enseignants
              </p>
            </div>
          </div>
        </div>
        <div className="m-4 h-full bg-white rounded-md ">
          <div className="text-md flex flex-row items-center pt-3 pl-3  ">
            <span className="text-mygrey flex">
              <h2 className="mr-2">Paramètres</h2>
              <img src={iconnext} alt="Paramètres" className="w-[7px]" />
            </span>
            <span className="text-mypurple ml-2">
              Etablissement
            </span>
          </div>

          <div className="flex-row p-8  bg-white">
          <div className="flex flex-col justify-center w-[70%] mx-auto"> 
            <h2 className="font-bold text-xl  m-4">Gérer votre établissement</h2>
            <div className="my-[5%]">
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
            
              <button
                onClick={handleButtonClick}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="flex flex-row relative  mb-4 m-4 mx-auto bg-white border border-mybabygrey rounded-md  text-black  py-1 px-2 "
              >
                <img src={iconajouter} alt="Ajouter logo" className="p-1" />
                <p className="pt-1 ">Ajouter logo</p>
              </button>
              {logo && (
                <div className="w-40 h-40  bg-gray-200 rounded-full overflow-hidden  ml-[18rem]">
                  <img
                    src={URL.createObjectURL(logo)}
                    alt="Uploaded Logo"
                    className="object-cover  w-full h-full "
                  />
                </div>
              )}
            </div>
            <h2 className="font-bold text-xl mt-8 mb-8 ">
              Le nom de votre établissement{" "}
            </h2>
            <div className=" flex-col flex">
              <div className="flex-row ">
                <label
                  htmlFor="nomFrInput"
                  className="mt-4 mb-2 pr-5 text-lg  flex-1"
                >
                  En français
                </label>
                <input
                  id="nomFrInput"
                  type="text"
                  value={nomFr}
                  onChange={(e) => setNomFr(e.target.value)}
                  className="px-3 py-2 w-full mt-2 pr-5 flex-1 border rounded-md focus:outline-none focus:ring focus:border-mypurple"
                  placeholder="Type here..."
                />
              </div>
              <div className="flex-row">
                  <label htmlFor="nomArInput" className="mt-4 mb-2 pr-9 text-lg flex-1">En arabe</label>
                  <input
                    id="nomArInput"
                    type="text"
                    value={nomAr}
                    onChange={(e) => setNomAr(e.target.value)}
                    className="px-3 py-2 pr-5 w-full mt-2 flex-1 border rounded-md focus:outline-none focus:ring focus:border-mypurple"
                    placeholder="Type here..."
                  />
                </div>
            </div>
            <h2 className="font-bold text-xl mt-8 mb-8">
              Le ministére{" "}
            </h2>
            <div className=" flex-col flex">
            <div className="flex-row">
                  <label htmlFor="ministereFrInput" className="mt-4 mb-2 pr-5 text-lg flex-1">En français</label>
                  <input
                    id="ministereFrInput"
                    type="text"
                    value={ministereFr}
                    onChange={(e) => setMinistereFr(e.target.value)}
                    className="px-3 py-2 pr-5 w-full mt-2 flex-1 border rounded-md focus:outline-none focus:ring focus:border-mypurple"
                    placeholder="Type here..."
                  />
                </div>
                <div className="flex-row">
                  <label htmlFor="ministereArInput" className="mt-4 mb-2 pr-9 text-lg flex-1">En arabe</label>
                  <input
                    id="ministereArInput"
                    type="text"
                    value={ministereAr}
                    onChange={(e) => setMinistereAr(e.target.value)}
                    className="px-3 py-2 pr-5 w-full mt-2 flex-1 border rounded-md focus:outline-none focus:ring focus:border-mypurple"
                    placeholder="Type here..."
                  />
                </div>
              
            </div>
           
          
            {/* sara */} 
            <button 
              className={` absolute mt-[70%]  ml-[45rem] pl-0 text-center text-white font-bold text-20px bg-[#7D64FF] rounded-[10px] w-[200px] h-[50px] px-4 focus:outline-none  
               
                }`} 
              
             onClick={handleEnregistrer}
            > 
              Enregistrer 
            </button> 
             
            </div>
            <div className="flex justify-center"> 
            <article className=" w-[70%] mt-[10rem] mx-auto"> 
                <ParametreEtablisementTable 
                  DepartName={DepartName} 
                  setDepartName={setDepartName} 
                  List={List} 
                  setList={setList} 
                /> 
              </article> 
 
            </div> 
 
 
 
            {/* end sara */}

          </div>
        </div>
      </div>

      {/* nna tekmel */}
    </div>

  );
}
export default ParametreEtablisement;
