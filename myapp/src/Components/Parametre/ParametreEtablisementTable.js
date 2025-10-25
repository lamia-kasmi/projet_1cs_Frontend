import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TrashIcon from '../../assets/img/icons/icoon.svg'
import PrecedentIcon from '../../assets/img/icons/precedent.svg'
import EditIcon from '../../assets/img/icons/edit.svg'
import { useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import axiosInstance from '../../axios';

export default function ParametreEtablisementTable({
  DepartName,
  setDepartName,
  List,
  setList
}) {


  const [isEditing, setIsEditing] = useState(false)
  const [isModified, setIsModified] = useState(false); // Track if any modification happened
  const [existingDepartement, setExistingDepartement] = useState([]);
  useEffect(() => {
    // Fetch existing Departement from the database
    const fetchExistingDepartement = async () => {
      try {
        const response = await axiosInstance.get(`departements/`);
       setExistingDepartement(response.data);
        console.log( "sucess",response.data)
      } catch (error) {
        console.error('Error fetching existing departement:', error);
      }
    };

    fetchExistingDepartement();
  }, []);
  
  // Submit form function
  const handleSubmit = (e) => {
    e.preventDefault();
    // Check if all fields are filled
    if (!DepartName) {
      alert('Veuillez remplir tous les champs avant de soumettre.'); // Display an alert message
      return; // Prevent form submission if not all fields are filled
    }

    const newItems = {
      id: uuidv4(),
      DepartName,

    }


    setDepartName("")
    setList([...List, newItems])
    // if there is already items in the list then grab all
    // of them and then add the newitems
    setIsEditing(false)
    setIsModified(true);
    console.log(List)
  }



  // Edit function 
  const editRow = (id) => {
    const editingRow = List.find((row) => row.id === id)
    setList(List.filter((row) => row.id !== id))
    setIsEditing(true)
    setDepartName(editingRow.DepartName)
    // mbe3da zidi SalleType hna 
    setIsModified(true);
  }

  // Delete function
  const deleteRow = (id) => {
    setList(List.filter((row) => row.id !== id))
    setIsModified(true);
  }

  // Handle user input changes
  const handleInputChange = () => {
    setIsModified(true);
  };


  const handleCancel = () => { // when you click on annuler 
    setIsEditing(false);
    setDepartName("");
    setIsModified(false);
  };

  const handleSave = async () => {
    try {
      for (const item of List) {
        const data = {
          nom: item.DepartName,
      
        };
        await axiosInstance.post('departements/', data);
      }
      alert('Les departement ont été enregistrées avec succès.');
    } catch (error) {
      console.error('Error saving section:', error);
      alert('Une erreur est survenue lors de l\'enregistrement des departement.');
    }
  };
  return (
    <div className='container pb-20'>
      <div className="Title flex flex-col  mb-12">
        {/* Title with 50px bottom margin */}
        <h2 className="font-semibold text-xl text-[#41414B] ">Les départements de votre établissement </h2>
        <p className="font-light text-lg text-[#41414B]">Ajouter ou supprimer des départements dans votre établissement</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="flex items-center space-x-5 h-[45px]">

          <input
            className=" w-[500px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
            type="text"
            name="DepartName"
            id="DepartName"
            placeholder="Nom de département"
            value={DepartName}
            onChange={(e) => {
              setDepartName(e.target.value);
              handleInputChange();
            }
            }

          />


          <button
            className="text-[#41414B] bg-[#F6F6F6] border border-[#E2E2E2] rounded-[10px] px-8 h-full font-medium text-center focus:bg-[#7D64FF] focus:text-white hover:bg-[#7D64FF] hover:text-white"
            onClick={(e) => {
              e.preventDefault();
              handleCancel();
            }}
          >
            Annuler
          </button>

          <button
            type='submit'
            className="text-[#41414B] bg-[#F6F6F6] border border-[#E2E2E2] rounded-[10px] px-8 h-full font-medium text-center focus:bg-[#7D64FF] focus:text-white hover:bg-[#7D64FF] hover:text-white"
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
            <td className='px-5'>Département</td>
            <td>Actions</td>
          </tr>
        </thead>

        {existingDepartement.map(({ id, nom }) => (
          <React.Fragment key={id}>

            <tbody>
              <tr
                style={{ height: '45px' }} >
                <td className='px-5' >{nom}</td>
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
        
        {List.map(({ id, DepartName }) => (
          <React.Fragment key={id}>

            <tbody>
              <tr
                style={{ height: '45px' }} >
                <td className='px-5' >{DepartName}</td>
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

     

      <button
        className={`absolute right-[50px] mt-[50px] text-center text-white font-bold text-20px bg-[#7D64FF] rounded-[10px] w-[200px] h-[50px] px-4 focus:outline-none ${!isModified ? 'cursor-not-allowed opacity-50' : '' // Disable button if not modified
          }`}
        disabled={!isModified} // Disable button programmatically
        onClick={handleSave}
      >
        Enregistrer
      </button>

    </div>

    // </div>
  );
}