import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TrashIcon from '../../assets/img/icons/icoon.svg'
import PrecedentIcon from '../../assets/img/icons/precedent.svg'
import EditIcon from '../../assets/img/icons/edit.svg'
import { Link } from 'react-router-dom';
import axiosInstance from '../../axios';
import { useEffect } from 'react';

function SpecialiteTableForm(
  {
    nom,
    setnom,
    SpecAbrev,
    setSpecAbrev,
    existingSpecialistes,
  newSpecialistes,
  setNewSpecialistes,
  departmentId,
  }
) {
  const [isEditing, setIsEditing] = useState(false)
  const [isModified, setIsModified] = useState(false); 
  
  // Track if any modification happened
  
  // Function to handle the Enregistrer button click
  // const handleSave = async () => {
  //   try {
  //     const formattedData = List.map((item) => ({
  //       id: item.id,
  //       nom: item.nom,
  //       SpecAbrev: item.SpecAbrev,
  //     }));

  //     const response = await axiosInstance.post('Specialite/', formattedData);
  //     console.log(formattedData)
  //     console.log('Response data from backend:', response.data);
  //   } catch (error) {
  //     console.error('Error posting data:', error);
  //     if (error.response) {
  //       console.error('Response data:', error.response.data);
  //       console.error('Response status:', error.response.status);
  //       console.error('Response headers:', error.response.headers);
  //     }
  //   }
  // };
  const handleSave = async () => {
    try {
      const response = await axiosInstance.post('Specialite/', newSpecialistes);
      console.log('Saved new salles:', response.data);
      
      setNewSpecialistes([]);
    } catch (error) {
      console.error('Error saving new salles:', error);
      console.log(newSpecialistes)
    }
  };

  // Submit form function
  const handleSubmit = (e) => {
    e.preventDefault();
    // Check if all fields are filled
    if (!nom || !SpecAbrev ) {
      alert('Veuillez remplir tous les champs avant de soumettre.'); // Display an alert message
      return; // Prevent form submission if not all fields are filled
    }

    const newItems = {
       id: uuidv4(),
      // uuid to generate a unique id
      nom,
      SpecAbrev,
      // mbe3da tzidi type hna

    }


    setnom("")
    setSpecAbrev("")
    // mbe3da tzidi set type hna 
    setNewSpecialistes([...newSpecialistes, newItems])
    // if there is already items in the list then grab all
    // of them and then add the newitems
    setIsEditing(false)
    setIsModified(true);
    console.log(newSpecialistes)
  }



  // Edit function 
  const editRow = (id) => {
    const editingRow = newSpecialistes.find((row) => row.id === id)
    setNewSpecialistes(newSpecialistes.filter((row) => row.id !== id))
    setIsEditing(true)
    setnom(editingRow.nom)
    setSpecAbrev(editingRow.SpecAbrev);
    setIsModified(true);
  }

  // Delete function
  const deleteRow = (id) => {
    setNewSpecialistes(newSpecialistes.filter((row) => row.id !== id))
    setIsModified(true);
  }
  
 // Edit function 
 const editRoww = (id) => {
  const editingRow = existingSpecialistes.find((row) => row.id === id)
  setNewSpecialistes(existingSpecialistes.filter((row) => row.id !== id))
  setIsEditing(true)
  setnom(editingRow.nom)
  setSpecAbrev(editingRow.SpecAbrev);
  setIsModified(true);
}

// Delete function
const deleteRoww = (id) => {
  setNewSpecialistes(existingSpecialistes.filter((row) => row.id !== id))
  setIsModified(true);
}
  // Handle user input changes
  const handleInputChange = () => {
    setIsModified(true);
  };


  const handleCancel = () => { // when you click on annuler 
    setIsEditing(false);
    setnom("");
    setSpecAbrev("");
    setIsModified(false);
  };

  return (
    <div className='container pb-20'>
      <div className="Title flex flex-col  mb-12">
        {/* Title with 50px bottom margin */}
        <h2 className="font-semibold text-xl text-[#41414B] ">Spécialités du département </h2>
        <p className="font-light text-lg text-[#41414B]">Ajouter ou supprimer des spécialités dans votre établissement</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="flex items-center space-x-5 h-[45px]">

          <input
            className=" w-[267px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
            type="text"
            name="nom"
            id="nom"
            placeholder="Nom de la spécialité"
            value={nom}
            onChange={(e) => {
              setnom(e.target.value);
              handleInputChange();
            }
            }

          />

          <input
            className="w-[171px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
            type="text"
            name="SpecAbrev"
            id="SpecAbrev"
            placeholder="Abréviation"
            value={SpecAbrev}
            onChange={(e) => {
              setSpecAbrev(e.target.value);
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
            <td className='px-5'>Spécialité</td>
            <td>Abréviation</td>      
            <td>Actions</td>
          </tr>
        </thead>

        {existingSpecialistes.map(({ id, nom, SpecAbrev }) => (
          <React.Fragment key={id}>

            <tbody>
              <tr
                style={{ height: '45px' }} >
                <td className='px-5' >{nom}</td>
                <td>{SpecAbrev}</td>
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
         {newSpecialistes.map(({ id, nom, SpecAbrev }) => (
          <React.Fragment key={id}>

            <tbody>
              <tr
                style={{ height: '45px' }} >
                <td className='px-5' >{nom}</td>
                <td>{SpecAbrev}</td>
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
  )
}

export default SpecialiteTableForm