import React, { useState } from 'react';
import DateDebFin from '../../../Components/Parametre/AgendaAnnuelle/DateDebFin';

import YearRange from '../../../Components/Parametre/AgendaAnnuelle/YearRange';
import PrecedentIcon from '../../../assets/img/icons/precedent.svg';
import { Link } from 'react-router-dom';
import axiosInstance from '../../../axios';

function SemestreAA() {
  const [isModified, setIsModified] = useState(false);
  const [DateDeb, setDateDeb] = useState("");
  const [DateFin, setDateFin] = useState("");
  const [semesters, setSemesters] = useState([
    {
      "id": 1,
      "annee_academique": "",
      "numero_de_semestre": 1,
      "date_debut": "",
      "date_fin": ""
    },
    {
      "id": 2,
      "annee_academique": "",
      "numero_de_semestre": 2,
      "date_debut": "",
      "date_fin": ""
    }
  ]);
  console.log(semesters)
  const handleDateChange = (index, field, value) => {
    const updatedSemesters = [...semesters];
    updatedSemesters[index][field] = value;
    setSemesters(updatedSemesters);
    handleModification(); // Notify parent component of the modification
  };
  const handleYearChange = (index, value) => {
    const updatedSemesters = [...semesters];
    updatedSemesters[index].annee_academique = value;
    setSemesters(updatedSemesters);
    handleModification(); // Notify parent component of the modification
  };
  const handleModification = () => {
    setIsModified(true);
  };
  const handleDateDebChange = (newDateDeb) => {
    setDateDeb(newDateDeb);
    handleModification(); // Notify parent component of the modification
  };

  const handleDateFinChange = (newDateFin) => {
    setDateFin(newDateFin);
    handleModification(); // Notify parent component of the modification
  };

  const handleSave = () => {
    // Post the semesters data to your API endpoint
    axiosInstance.post('semestres/', semesters)
      .then(response => {
        console.log('Data saved successfully:', response.data);
        console.log(semesters)
        // Optionally, you can reset the isModified state or perform any other actions after successful save
        setIsModified(false);
      })
      .catch(error => {
        console.error('Error saving data:', error);
        // Handle error state or display error message to the user
      });
  };
  return (
    <div className="flex h-full">
     
      <div className="flex flex-col w-full">
       

        <div className="flex flex-col bg-[#ECF1F4] h-full">
          {/* Top section - 'etablissement' */}
          <div className="bg-[#E7EEFF] h-[334px] w-full flex items-center justify-center">
            <h2>Etablissement</h2>
          </div>

          {/* Bottom section - should fill the remaining height */}
          <div className="flex-grow h-[800px] bg-white mt-4 px-[80px] mx-6 py-7">
            {/* Flex-grow to take remaining space */}
            <p> PATH HERE </p>

            <p className="flex mb-5 justify-center text-[20px] font-['Avenir LT Pro'] text-[#41414B] font-bold"> Les semestres</p>

            {/* YearRange */}
            {/* <YearRange onModification={handleModification} /> */}

            {/* Semestre 1 */}
            
            {semesters.map((semester, index) => (
            <div key={semester.id} className='mb-[50px]'>
              <div className="flex items-center mb-5">

                <p className="text-[20px] font-['Avenir LT Pro'] text-[#7D64FF] font-bold">
                Semestre {semester.numero_de_semestre}
                </p>

                <div className="ml-4 h-[2px] w-[141px] bg-[#7D64FF] rounded-[10px] " />
              </div>

              <div className='mb-[2rem]'>
                <label>Année académique </label>
                <input
                placeholder=' (YYYY/YYYY)'
                  type="text"
                  value={semester.annee_academique}
                  onChange={(e) => handleYearChange(index, e.target.value)}
                  className='appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md ml-[0.5rem] text-[#8C8CA1] outline-none'
                />
              </div>
              <div className='mt-[1rem] mb-[2rem]'>
                <label>Jour début</label>
                <input
                  type="date"
                  value={semester.date_debut}
                  onChange={(e) => handleDateChange(index, "date_debut", e.target.value)}
                  className='appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md ml-[0.5rem] text-[#8C8CA1] outline-none'
                />
              </div>

              <div className='mt-[1rem] mb-[2rem]'>
                <label>Jour Fin </label>
                <input
                  type="date"
                  value={semester.date_fin}
                  onChange={(e) => handleDateChange(index, "date_fin", e.target.value)}
                  className=' ml-[1.5rem] appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md  text-[#8C8CA1] outline-none'
                />
              </div>


            </div>
             ))}
            {/* Semestre 2 */}
            {/* <div className='mb-[80px]'>
              <div className="flex items-center mb-5">

                <p className="text-[20px] font-['Avenir LT Pro'] text-[#7D64FF] font-bold">
                  Semestre 2
                </p>

                <div className="ml-4 h-[2px] w-[141px] bg-[#7D64FF] rounded-[10px] " />
              </div>

              <div className='mt-[1rem] mb-[2rem]'>
                <label  >Jour début</label>
                <input type="date" name="date-debut" className='appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md ml-[0.5rem] text-[#8C8CA1] outline-none'  // Update the value to match formData value
                />
              </div>

              <div className='mt-[1rem] mb-[2rem]'>
                <label  >Jour Fin </label>
                <input type="date" name="date-fin" className=' ml-[1.5rem] appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md  text-[#8C8CA1] outline-none'  // Update the value to match formData value
                />
              </div>


            </div> */}

            <div className="btns flex justify-between "
              style={{ marginTop: '178px' }}>
              <Link to='/admin/parametres/agenda annuelle' className='flex gap-3 text-[#7D64FF] font-medium text-lg bg-white focus:outline-none'>
                <img
                  src={PrecedentIcon}
                  alt='edit'
                  className='w-[33px] h-[33px]'
                />
                Précédent
              </Link>

              <button
                className={`text-center text-white font-bold text-20px bg-[#7D64FF] rounded-[10px] w-[200px] h-[52px] px-4 focus:outline-none ${!isModified ? "cursor-not-allowed opacity-50" : ""
                  } // Disable button if not modified`}
                disabled={!isModified} // Disable button programmatically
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

export default SemestreAA;
