import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TrashIcon from '../../assets/img/icons/icoon.svg'
import PrecedentIcon from '../../assets/img/icons/precedent.svg'
import EditIcon from '../../assets/img/icons/edit.svg'
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import axiosInstance from '../../axios';

function SectionTableForm(
  {
    PromoName,
    setPromoName,
    SectionName,
    setSectionName,
    NbGroupe,
    setNbGroupe,
    List,
    setList,
    departmentId,
   promos
  }
) {

  const [isEditing, setIsEditing] = useState(false)
  const [isModified, setIsModified] = useState(false);
  const [existingSections, setExistingSections] = useState([]);
  console.log(existingSections)
  useEffect(() => {
    if (departmentId) {
      // Fetch existing sections based on selected promo
      axiosInstance.get(`sections/?departement=${departmentId}`)
        .then(response => {
          setExistingSections(response.data);
        })
        .catch(error => {
          console.error('Error fetching sections:', error);
        });
    } else {
      setExistingSections([]);
    }
  }, [departmentId]);

  // Submit form function
  const handleSubmit = (e) => {
    e.preventDefault();
     // Check if the section already exists
     const sectionExists = existingSections.some(section => section.nom.toLowerCase() === SectionName.toLowerCase());
     if (sectionExists) {
       alert('Cette section existe déjà.');
       return;
     }
    // Check if all fields are filled
    if (!PromoName || !SectionName || !NbGroupe) {
      alert('Veuillez remplir tous les champs avant de soumettre.'); // Display an alert message
      return; // Prevent form submission if not all fields are filled
    }

    const newItems = {
      id: uuidv4(),
      // uuid to generate a unique id
      PromoName,
      SectionName,
      NbGroupe,
      // mbe3da tzidi type hna

    }


    setPromoName("")
    setSectionName("")
    setNbGroupe("")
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
    setPromoName(editingRow.PromoName)
    setSectionName(editingRow.SectionName);
    setNbGroupe(editingRow.NbGroupe)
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


  const handleCancel = () => {
    setIsEditing(false);
    setPromoName("");
    setSectionName("");
    setNbGroupe("");
    setIsModified(false);
  };
 
  const handleSave = async () => {
    try {
      for (const item of List) {
        const data = {
          nom: item.SectionName,
        nbr_group: item.NbGroupe,
        promo: item.PromoName
        };
        await axiosInstance.post('sections/', data);
      }
      alert('Les section ont été enregistrées avec succès.');
    } catch (error) {
      console.error('Error saving section:', error);
      alert('Une erreur est survenue lors de l\'enregistrement des sections.');
    }
  };

  return (
    <div className='container pb-20'>
      <div className="Title flex flex-col  mb-12">
        {/* Title with 50px bottom margin */}
        <h2 className="font-semibold text-xl text-[#41414B] ">Sections </h2>
        <p className="font-light text-lg text-[#41414B]">Ajouter ou supprimer des groupes dans votre département</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="flex items-center space-x-5 h-[45px]">


          {/* Dropdown list for SalleType */}
          <select
            className="w-[172px] h-full focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25 bg-white border border-gray-300 rounded-md px-3 py-2 "
            name="PromoName"
            id="PromoName"
            value={PromoName}
            onChange={(e) => {
              setPromoName(e.target.value);
              handleInputChange();
            }}
          >
            <option value="" >Promo</option>
            {promos.map((promo) => (
              <option key={promo.id} value={promo.id}>{promo.full_name}</option>
            ))}
          </select>


          <input
            className=" w-[145px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
            type="text"
            name="SectionName"
            id="SectionName"
            placeholder="Section"
            value={SectionName}
            onChange={(e) => {
              setSectionName(e.target.value);
              handleInputChange();
            }
            }

          />


          <input
            className="w-[172px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
            type="text"
            name="NbGroupe"
            id="NbGroupe"
            placeholder="Nombre de groupe"
            value={NbGroupe}
            onChange={(e) => {
              setNbGroupe(e.target.value);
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
            <td className='px-5'>Promo</td>
            <td>Section</td>
            <td>Nb groupes</td>
            <td>Actions</td>
          </tr>
        </thead>
        {existingSections.map(({ id, nom,promo, nbr_group }) => (
          <React.Fragment key={id}>

            <tbody>
              <tr
                style={{ height: '45px' }} >
                <td className='px-5' >{promos.find(p => p.id == promo)?.full_name || ''}</td>
                <td>{nom}</td>
                <td>{nbr_group}</td>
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

        {List.map((item) => (
          <React.Fragment key={item.id}>

            <tbody>
              <tr
                style={{ height: '45px' }} >
                <td className='px-5' >{promos.find(p => p.id == item.PromoName)?.full_name || ''}</td>
                <td>{item.SectionName}</td>
                <td>{item.NbGroupe}</td>
                <td className='flex   gap-5'>
                  <button
                    onClick={() => deleteRow(item.id)}
                    className='flex gap-1 items-center h-[45px]'>
                    <img
                      src={TrashIcon}
                      alt='delete'
                      className='w-[23px] h-[23px]'
                    />
                    Supprimer
                  </button>

                  <button
                    onClick={() => editRow(item.id)}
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
          onClick={handleSave}
        >
          Enregistrer
        </button>
      </div>

    </div>
  )
}

export default SectionTableForm