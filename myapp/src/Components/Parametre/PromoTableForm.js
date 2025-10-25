import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TrashIcon from '../../assets/img/icons/icoon.svg'
import PrecedentIcon from '../../assets/img/icons/precedent.svg'
import EditIcon from '../../assets/img/icons/edit.svg'
import { Link } from 'react-router-dom';
import axiosInstance from '../../axios';
import { useEffect } from 'react';
function PromoTableForm(
  {
    nom,
    setnom,
    specialite,
    setspecialite,  
    List,
    setList,
    existingpromo,
    departmentId={departmentId}
    
  }
) {

  const [isEditing, setIsEditing] = useState(false)
  const [isModified, setIsModified] = useState(false);
  const [specialiteOptions, setSpecialiteOptions] = useState([]);
 
  
 
  useEffect(() => {
    const fetchSpecialite = async () => {
      try {
        const response = await axiosInstance.get('Specialite/');
        setSpecialiteOptions(response.data);
      } catch (error) {
        console.error('Error fetching specialite:', error);
      }
    };
    
    fetchSpecialite();
  }, []);
  // Submit form function
  const handleSubmit = (e) => {
    e.preventDefault();
    // Check if all fields are filled
    if (!nom || !specialite) {
      alert('Veuillez remplir tous les champs avant de soumettre.'); // Display an alert message
      return; // Prevent form submission if not all fields are filled
    }

    const newItems = {
      id: uuidv4(),
      // uuid to generate a unique id
      nom,
      
      departement: departmentId,
      specialite,
     
    }


    setnom("")
    setspecialite("")
    setList([...List, newItems])
    setIsEditing(false)
    setIsModified(true);
    console.log(List)
  }



  // Edit function 
  const editRow = (id) => {
    const editingRow = List.find((row) => row.id === id)
    setList(List.filter((row) => row.id !== id))
    setIsEditing(true)
    setnom(editingRow.nom)
    setspecialite(editingRow.specialite);
    setIsModified(true);
  }

  // Delete function
  const deleteRow = (id) => {
    setList(List.filter((row) => row.id !== id))
    setIsModified(true);
  }
 // Edit function 
 const editRoww = (id) => {
  const editingRow = existingpromo.find((row) => row.id === id)
  setList(List.filter((row) => row.id !== id))
  setIsEditing(true)
  setnom(editingRow.nom)
  setspecialite(editingRow.specialite);
  setIsModified(true);
}

// Delete function
const deleteRoww = (id) => {
  setList(existingpromo.filter((row) => row.id !== id))
  setIsModified(true);
}
  // Handle user input changes
  const handleInputChange = () => {
    setIsModified(true);
  };


  const handleCancel = () => { // when you click on annuler 
    setIsEditing(false);
    setnom("");
    setspecialite("");
    setIsModified(false);
  };
  const handleSave = async () => {
    try {
      const response = await axiosInstance.post('Promo/', List);
      console.log('Saved new promo:', response.data);
      console.log(response.data)
     setList([]);

    } catch (error) {
    
      console.error('Error saving new promo:', error);
      console.log(List);
    }
  };

  return (
    <div className='container pb-20'>
    <div className="Title flex flex-col  mb-12">
      {/* Title with 50px bottom margin */}
      <h2 className="font-semibold text-xl text-[#41414B] ">Promos du département {departmentId}</h2>
      <p className="font-light text-lg text-[#41414B]">Ajouter ou supprimer des promos dans votre établissement</p>
    </div>

    <form onSubmit={handleSubmit}>
      <div className="flex items-center space-x-5 h-[45px]">

        <input
          className=" w-[267px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
          type="text"
          name="nom"
          id="nom"
          placeholder="Nom de la promo"
          value={nom}
          onChange={(e) => {
            setnom(e.target.value);
            handleInputChange();
          }
          }

        />



        {/* Dropdown list for SalleType */}
        <select
          className="w-[172px] h-full focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25 bg-white border border-gray-300 rounded-md px-3 py-2 "
          name="specialite"
          id="specialite"
          value={specialite} // Set initial selected value
          onChange={(e) => {
            setspecialite(e.target.value);
            handleInputChange();
          }}
        >
          <option value="">Spécialité</option>
            {specialiteOptions.map(option => (
              <option key={option.id} value={option.id}>
                {option.SpecAbrev}
              </option>
            ))}
        </select>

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
          <td className='px-5'>Promos</td>
          <td>Actions</td>
        </tr>
      </thead>

      {List.map(({ id, nom, specialite }) => (
        <React.Fragment key={id}>

          <tbody>
            <tr
              style={{ height: '45px' }} >
              <td className='px-5' > {nom + '-' + specialiteOptions.find(option => option.id == specialite)?.SpecAbrev}</td>
              {/* <td>{specialite}</td> */}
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
       {existingpromo.map(({ id,full_name}) => (
        <React.Fragment key={id}>

          <tbody>
            <tr
              style={{ height: '45px' }} >
              <td className='px-5' > {full_name}</td>
              {/* <td>{specialite}</td> */}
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
        onClick={handleSave}      >
        Enregistrer
      </button>
    </div>

  </div>
  )
}

export default PromoTableForm