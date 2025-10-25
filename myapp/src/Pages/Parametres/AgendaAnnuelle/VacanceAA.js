import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import PrecedentIcon from '../../../assets/img/icons/precedent.svg';
import axiosInstance from '../../../axios';

function VacanceAA() {
  const [DateDeb, setDateDeb] = useState("");
  const [DateFin, setDateFin] = useState("");
  const [description, setDescription] = useState("");
  const [isModified, setIsModified] = useState(false);

  const handleModification = () => {
    setIsModified(true);
  };

  const handleDateDebChange = (event) => {
    setDateDeb(event.target.value);
    handleModification();
  };

  const handleDateFinChange = (event) => {
    setDateFin(event.target.value);
    handleModification();
  };

  const handleDescriptionChange = (event) => {
    setDescription(event.target.value);
    handleModification();
  };

  const handleSave = async () => {
    const data = {
      id: 1,
      datedebut: DateDeb,
      datefin: DateFin,
      description: description
    };

    try {
      const response = await axiosInstance.post('vacations/', data);
       
      

      if (response.status === 201) {
        // Handle successful response
        console.log("Data saved successfully");
      } else {
        // Handle error response
        console.error("Failed to save data");
        console.log(response.data  )
        console.log(response)
      }
    } catch (error) {
      // Handle network errors
      console.error("Error:", error);
    }
  };

  return (
    <div className="flex h-full">
      <div className="flex flex-col w-full">
        <div className="flex flex-col bg-[#ECF1F4] h-full">
          <div className="bg-[#E7EEFF] h-[334px] w-full flex items-center justify-center">
            <h2>Etablissement</h2>
          </div>
          <div className="flex-grow h-[800px] bg-white mt-4 mx-6 py-7">
            <p> PATH HERE </p>
            <p className="flex mb-[80px] justify-center text-[20px] font-['Avenir LT Pro'] text-[#41414B] font-bold"> Période de vacance</p>
            <div className='mb-[80px] '>
              <div className="flex items-center justify-center mb-8">
                <div className="mr-4 h-[2px] w-[141px] bg-[#7D64FF] rounded-[10px]" />
                <p className="text-[20px] font-['Avenir LT Pro'] text-[#7D64FF] font-bold">Vacances</p>
                <div className="ml-4 h-[2px] w-[141px] bg-[#7D64FF] rounded-[10px]" />
              </div>
              <div className='flex items-center flex-col justify-center gap-[20px]'>
                <div>
                  <div className='mt-[1rem] mb-[2rem]'>
                    <label>Jour début</label>
                    <input
                      type="date"
                      name="date-debut"
                      className='appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md ml-[0.5rem] text-[#8C8CA1] outline-none'
                      value={DateDeb}
                      onChange={handleDateDebChange}
                    />
                  </div>
                  <div className='mt-[1rem] mb-[2rem]'>
                    <label>Jour Fin </label>
                    <input
                      type="date"
                      name="date-fin"
                      className='ml-[1.5rem] appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md text-[#8C8CA1] outline-none'
                      value={DateFin}
                      onChange={handleDateFinChange}
                    />
                  </div>
                  <div>
                    <label>Description</label>
                    <input
                      type="text"
                      className='ml-[0.2rem] appearance-none px-[0.75rem] py-[0.5rem] bg-[#ECF1F4] rounded-md text-[#8C8CA1] outline-none'
                      value={description}
                      onChange={handleDescriptionChange}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="btns flex justify-between mx-16" style={{ marginTop: '20px' }}>
              <Link to='/admin/parametres/agenda annuelle' className='flex gap-3 text-[#7D64FF] font-medium text-lg bg-white focus:outline-none'>
                <img src={PrecedentIcon} alt='edit' className='w-[33px] h-[33px]' />
                Précédent
              </Link>
              <button
                className={`text-center text-white font-bold text-20px bg-[#7D64FF] rounded-[10px] w-[200px] h-[52px] px-4 focus:outline-none ${!isModified ? "cursor-not-allowed opacity-50" : ""}`}
                disabled={!isModified}
                onClick={handleSave}
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VacanceAA;
