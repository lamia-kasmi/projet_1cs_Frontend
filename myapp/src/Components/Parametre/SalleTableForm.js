import React, { useState,useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TrashIcon from '../../assets/img/icons/icoon.svg'
import PrecedentIcon from '../../assets/img/icons/precedent.svg'
import EditIcon from '../../assets/img/icons/edit.svg'
import { useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import axiosInstance from '../../axios';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

export default function SalleTableForm({
  SalleName,
  setSalleName,
  SalleCapacity,
  setSalleCapacity,
  SalleType,
  setSalleType,
  // List,
  // setList,
  // selectedDepartmentId
  existingSalles,
  newSalles,
  setNewSalles,
  departmentId,
   
}) {
  // const [SalleName, setSalleName] = useState('');
  // const [SalleType, setSalleType] = useState('');
  // const [SalleCapacity, setSalleCapacity] = useState('');

  const [isEditing, setIsEditing] = useState(false)
  const [isModified, setIsModified] = useState(false); // Track if any modification happened

  // Submit form function
  const handleSubmit = (e) => {
    e.preventDefault();
    // Check if all fields are filled
    if (!SalleName || !SalleType || !SalleCapacity) {
      alert('Veuillez remplir tous les champs avant de soumettre.'); // Display an alert message
      return; // Prevent form submission if not all fields are filled
    }
    const newSalle = {
       id: uuidv4(),
      SalleName,
      SalleType,
      SalleCapacity,
      departement: departmentId,
    };

    setSalleName("")
    setSalleCapacity("")
    // mbe3da tzidi set type hna 
    setSalleType("")
    
    setNewSalles([...newSalles, newSalle]);
    // if there is already items in the list then grab all
    // of them and then add the newitems
    setIsEditing(false)
    setIsModified(true);
    console.log(newSalles)
  }



  // Edit function 
  const editRow = (id) => {
    const editingRow = newSalles.find((row) => row.id === id)
    setNewSalles(newSalles.filter((row) => row.id !== id))
    setIsEditing(true)
    setSalleName(editingRow.SalleName)
    setSalleType(editingRow.SalleType);
    setSalleCapacity(editingRow.SalleCapacity)
    // mbe3da zidi SalleType hna 
    setIsModified(true);
  }
  const editRoww = (id) => {
    const editingRow = existingSalles.find((row) => row.id === id)
    setNewSalles(newSalles.filter((row) => row.id !== id))
    setIsEditing(true)
    setSalleName(editingRow.SalleName)
    setSalleType(editingRow.SalleType);
    setSalleCapacity(editingRow.SalleCapacity)
    // mbe3da zidi SalleType hna 
    setIsModified(true);
  }

  // Delete function
  const deleteRow = (id) => {
    setNewSalles(newSalles.filter((row) => row.id !== id))
    setIsModified(true);
  }
  const deleteRoww = (id) => {
    setNewSalles(existingSalles.filter((row) => row.id !== id))
    setIsModified(true);
  }


  // Handle user input changes
  const handleInputChange = () => {
    setIsModified(true);
  };


  const handleCancel = () => { // when you click on annuler 
    setIsEditing(false);
    setSalleName("");
    setSalleCapacity("");
    setSalleType("");
    setIsModified(false);
  };

  
  const handleSave = async () => {
    try {
      const response = await axiosInstance.post('Salle/', newSalles);
      console.log('Saved new salles:', response.data);
      setNewSalles([]);
    } catch (error) {
      console.error('Error saving new salles:', error);
    }
  };
  return (
    <div className='container pb-20'>
      <div className="Title flex flex-col  mb-12">
        {/* Title with 50px bottom margin */}
        <h2 className="font-semibold text-xl text-[#41414B] ">Salles du département</h2>
        <p className="font-light text-lg text-[#41414B]">Ajouter ou supprimer des salles dans votre établissement</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="flex items-center space-x-5 h-[45px]">

          <input
            className=" w-[267px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
            type="text"
            name="SalleName"
            id="SalleName"
            placeholder="Nom de la salle"
            value={SalleName}
            onChange={(e) => {
              setSalleName(e.target.value);
              handleInputChange();
            }
            }

          />



          {/* Dropdown list for SalleType */}
          <select
            className="w-[172px] h-full focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25 bg-white border border-gray-300 rounded-md px-3 py-2 "
            name="SalleType"
            
            value={SalleType} // Set initial selected value
            onChange={(e) => {
              setSalleType(e.target.value);
              handleInputChange();
            }}
          >
            <option value="" >Type</option>
            
            <option value="AMPHI">AMPHI</option>
            <option value="TD">TD</option>
            <option value="TP">TP</option>
         
          </select>


          <input
            className="w-[171px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
            type="text"
            name="SalleCapacity"
            id="SalleCapacity"
            placeholder="Capacité"
            value={SalleCapacity}
            onChange={(e) => {
              setSalleCapacity(e.target.value);
              handleInputChange();
            }}
          />

          
          <button
            className="text-[#41414B] bg-[#F6F6F6] border border-[#E2E2E2] rounded-[10px] px-4 h-full font-medium text-center focus:bg-[#7D64FF] focus:text-white hover:bg-[#7D64FF] hover:text-white"
            onClick={(e) => {
              e.preventDefault();
              handleCancel();
            }}
          >
            Annuler
          </button>

          <button
            type='submit'
            className="text-[#41414B] bg-[#F6F6F6] border border-[#E2E2E2] rounded-[10px] px-4 h-full font-medium text-center focus:bg-[#7D64FF] focus:text-white hover:bg-[#7D64FF] hover:text-white"
            onClick={() => console.log('Ajouter')}
          >
            {isEditing ? "Update" : "Ajouter"}

          </button>

        </div>
        <div className="mb-5" />
      </form>



      {/* Table items */}

      <table width="100%">
        <thead >
          <tr
            className='bg-[#E7EEFF] p-1 '
            style={{ height: '45px' }} >
            <td className='px-5'>Salle</td>
            <td>Type</td>
            <td>Capacité</td>
            <td>Actions</td>
          </tr>
        </thead>
        {existingSalles.map(({ id, SalleName, SalleType, SalleCapacity,index }) => (
          <React.Fragment key={id || index}>

            <tbody>
              <tr
                style={{ height: '45px' }} >
                <td className='px-5' >{SalleName}</td>
                <td>{SalleType}</td>
                <td>{SalleCapacity}</td>
                <td className='flex   gap-5'>
                  <button
                    onClick={() => deleteRoww(id)}
                    className='flex gap-1 items-center h-[45px]'>
                    <img
                      src={TrashIcon}
                      alt='delete'
                      className='w-[23px] h-[23px]'
                    />
                    Supprimer
                  </button>

                  <button
                    onClick={() => editRoww(id)}
                    className='flex gap-1 items-center h-[45px]'>
                    <img
                      src={EditIcon}
                      alt='edit'
                      className='w-[23px] h-[23px]'
                    />
                    Modifier</button>
                </td>
              </tr>
            </tbody>

          </React.Fragment>

        ))}

        {newSalles.map(({ id, SalleName, SalleType, SalleCapacity,index }) => (
          <React.Fragment key={id || index}>

            <tbody>
              <tr
                style={{ height: '45px' }} >
                <td className='px-5' >{SalleName}</td>
                <td>{SalleType}</td>
                <td>{SalleCapacity}</td>
                <td className='flex   gap-5'>
                  <button
                    onClick={() => deleteRow(id)}
                    className='flex gap-1 items-center h-[45px]'>
                    <img
                      src={TrashIcon}
                      alt='delete'
                      className='w-[23px] h-[23px]'
                    />
                    Supprimer
                  </button>

                  <button
                    onClick={() => editRow(id)}
                    className='flex gap-1 items-center h-[45px]'>
                    <img
                      src={EditIcon}
                      alt='edit'
                      className='w-[23px] h-[23px]'
                    />
                    Modifier</button>
                </td>
              </tr>
            </tbody>

          </React.Fragment>

        ))}
      </table>

      <div className='btns flex justify-between ' style={{ marginTop: '178px' }}>

        <Link to='/admin/parametres/département' className='flex gap-3 text-[#7D64FF] font-medium text-lg bg-white focus:outline-none'>
          <img
            src={PrecedentIcon}
            alt='edit'
            className='w-[33px] h-[33px]'
          />
          Précédent
        </Link>

        <button
          className={`text-center text-white font-bold text-20px bg-[#7D64FF] rounded-[10px] w-[200px] h-[52px] px-4 focus:outline-none ${!isModified ? 'cursor-not-allowed opacity-50' : '' // Disable button if not modified
            }`}
          disabled={!isModified} // Disable button programmatically
          // onClick={() => console.log(List)}
        onClick={handleSave}
        >
          Enregistrer
        </button>
      </div>

    </div>
  );
}