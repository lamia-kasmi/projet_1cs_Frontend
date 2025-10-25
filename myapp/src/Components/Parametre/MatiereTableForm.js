import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TrashIcon from '../../assets/img/icons/icoon.svg'
import PrecedentIcon from '../../assets/img/icons/precedent.svg'
import EditIcon from '../../assets/img/icons/edit.svg'
import { Link } from 'react-router-dom';
import axiosInstance from '../../axios';
import { useEffect } from 'react';

import { Axios } from 'axios';

function MatiereTableForm(
  {
    SpecName,
    setSpecName,
    Semestre,
    setSemestre,
    List,
    setList,

    MatiereName,
    setMatiereName,
    Credit,
    setCredit,
    Coeff,
    setCoeff,
    ListTwo,
    setListTwo,
    departmentId,

  }
) {
  const [isEditing, setIsEditing] = useState(false)
  const [isModified, setIsModified] = useState(false); // Track if any modification happened
  const [showInitialContent, setShowInitialContent] = useState(true);
  const [tableData, setTableData] = useState([]); // Replace with your initial data array
  const [promos, setPromos] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [existingMatieres, setExistingMatieres] = useState([]); // New state for existing matières
  const [matieres, setMatieres] = useState([]);
  console.log(departmentId);
  
  
  

  
  useEffect(() => {
    if (departmentId) {
      fetchPromos(departmentId);
    }
    fetchSemesters();
  }, [departmentId]);

  useEffect(() => {
    if (SpecName && Semestre) {
      fetchMatieres(SpecName, Semestre);
    }
  }, [SpecName, Semestre]);

  const fetchPromos = async (departmentId) => {
    try {
      const response = await axiosInstance.get(`Promo/?departement=${departmentId}`);
      setPromos(response.data);
    } catch (error) {
      console.error('Error fetching promos:', error);
    }
  };

  const fetchSemesters = async () => {
    try {
      const response = await axiosInstance.get('semestres/');
      setSemesters(response.data);
    } catch (error) {
      console.error('Error fetching semesters:', error);
    }
  };

  const fetchMatieres = async (promoId, semesterId) => {
    try {
      const response = await axiosInstance.get(`Module/?promo=${promoId}&semestre=${semesterId}`);
      setMatieres(response.data);
    } catch (error) {
      console.error('Error fetching matieres:', error);
    }
  };


  // Submit form function
  const handleCommencer = (e) => {

    const newItems = {
      id: uuidv4(),
      // uuid to generate a unique id
      SpecName,
      Semestre,
    }
    // setSpecName("")
    // setSemestre("")
    setList([newItems])
    setIsEditing(false)
    setIsModified(true);
    console.log(List)


    setShowInitialContent(false);
    setTableData([...List, newItems]);

    e.preventDefault();
    // Check if all fields are filled
    if (!SpecName || !Semestre) {
      alert('Veuillez remplir tous les champs avant de soumettre.');
      // Display an alert message
      setShowInitialContent(true);
      setIsModified(false);
      return; // Prevent form submission if not all fields are filled
    }


  }


  const handleSubmit = (e) => {

    e.preventDefault();
    // Check if all fields are filled
    if (!MatiereName || !Credit || !Coeff) {
      alert('Veuillez remplir tous les champs avant de soumettre.'); // Display an alert message
      return; // Prevent form submission if not all fields are filled
    }

    const newItemsTwo = {
      idTwo: uuidv4(),
      // uuid to generate a unique id
      MatiereName,
      Credit,
      Coeff,
    }
    setMatiereName("")
    setCredit("")
    setCoeff("")
    setListTwo([...ListTwo, newItemsTwo])
    setIsEditing(false)
    setIsModified(true);
    console.log(ListTwo)
  }



  // Edit function 
  const editRow = (id) => {
    const editingRow = List.find((row) => row.id === id)
    setList(List.filter((row) => row.id !== id))
    setIsEditing(true)
    setSpecName(editingRow.SpecName)
    setSemestre(editingRow.Semestre);
    setIsModified(true);
  }


  const editRowTwo = (idTwo) => {
    const editingRowTwo = ListTwo.find((row) => row.idTwo === idTwo)
    setListTwo(ListTwo.filter((row) => row.idTwo !== idTwo))
    setIsEditing(true)

    setMatiereName(editingRowTwo.MatiereName)
    setCredit(editingRowTwo.Credit);
    setCoeff(editingRowTwo.Coeff);
    setIsModified(true);
  }





  
  const deleteRowTwo = (idTwo) => {
    setListTwo(ListTwo.filter((row) => row.idTwo !== idTwo))
    setIsModified(true);
  }

  // Handle user input changes
  const handleInputChange = () => {
    setIsModified(true);
  };


  

  const handleCancelTwo = () => { // when you click on annuler 
    setIsEditing(false);
    setMatiereName("");
    setCredit("");
    setCoeff("");
    setIsModified(false);
  };
  const handleSave = async () => {
    try {
      for (const matiere of ListTwo) {
        const data = {
          nom: matiere.MatiereName,
          credit: matiere.Credit,
          coefficient: matiere.Coeff,
          semestre: Semestre,
          promo: SpecName,
        };
        await axiosInstance.post('Module/', data);
      }
      alert('Les matières ont été enregistrées avec succès.');
    } catch (error) {
      console.error('Error saving matieres:', error);
      alert('Une erreur est survenue lors de l\'enregistrement des matières.');
    }
  };

  return (
    <div className='container pb-20'>

      <div className="Title flex flex-col  mb-12">
        {/* Title with 50px bottom margin */}
        <h2 className="font-semibold text-xl text-[#41414B] ">Les matiéres </h2>
        <p className="font-light text-lg text-[#41414B]">Sélectionnez d'abord ces informations afin de pouvoir gérer les matières.</p>
      </div>

      <form onSubmit={handleCommencer}>
        <div className="flex items-center space-x-5 h-[45px] mb-[20px]">


          <select
            className="w-[200px] h-full focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25 bg-white border border-gray-300 rounded-md px-3 py-2 "
            name="SpecName"
            id="SpecName"
            value={SpecName} // Set initial selected value
            onChange={(e) => {
              setSpecName(e.target.value);
              handleInputChange();
            }}
          >
            <option value="" > Promo et Spécialité</option>
            {promos.map((promo) => (
              <option key={promo.id} value={promo.id}>
                {promo.full_name}
              </option>
            ))}
          </select>


          <select
            className="w-[172px] h-full focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25 bg-white border border-gray-300 rounded-md px-3 py-2 "
            name="Semestre"
            id="Semestre"
            value={Semestre}
            onChange={(e) => {
              setSemestre(e.target.value);
              handleInputChange();
            }}
          >
            <option value="" disabled>Semestre</option>
            {semesters.map((semester) => (
              <option key={semester.id} value={semester.id}>
                {semester.numero_de_semestre}
              </option>
            ))}
          </select>


          <button
            type='submit'
            className="text-[#41414B] w-[20%] bg-[#F6F6F6] border border-[#E2E2E2] rounded-[10px] px-4 h-full font-medium text-center focus:bg-[#7D64FF] focus:text-white hover:bg-[#7D64FF] hover:text-white"
            onClick={() => console.log('Ajouter')}
          >
            Commencer

          </button>

        </div>






        <div className="mb-5" />
      </form>
      {showInitialContent && (
        <div className="initial-content bg-[#F4F4F4] flex justify-center items-center rounded shadow mb-4 h-[200px]">
          <p className="text-lg text-gray-700 font-['Avenir LT Pro'] text-[16px]">Cliquez sur le boutton commencer pour afficher les matiéres</p>
        </div>
      )}


      {!showInitialContent && (
        <div id="replacement-content" className=" bg-[#F4F4F4]  rounded-[10px] shadow p-4">
          {tableData.length > 0 ? (

            <div className='flex flex-col items-center'>

              <table width="50%" className='mb-[50px] mt-[20px]'>
                <thead >
                  <tr
                    className='bg-[#E7EEFF] p-1 h-[45px] '>
                    <td className=' text-center'>Promo - Spécialité</td>
                    <td className='w-[50%] text-center'>Semestre</td>
                  </tr>
                </thead>

                {List.map((item) => (
                  <React.Fragment key={item.id}>

                    {/* <tbody>
                      <tr
                        className='h-[45px] bg-white' >
                        <td className='text-center ' > {SpecName}</td>
                        <td className='text-center' > {Semestre}</td>

                      </tr>
                    </tbody> */}
                      <tbody key={item.id}>
                    <tr className='bg-white h-[45px]'>
                      <td className='text-center'>{promos.find(p => p.id == item.SpecName)?.full_name || ''}</td>
                      <td className='text-center'>{semesters.find(s => s.id == item.Semestre)?.numero_de_semestre || ''}</td>
                    </tr>
                  </tbody>

                  </React.Fragment>

                ))}
              </table>


              <form onSubmit={handleSubmit}>
                <div className="flex items-center space-x-5 h-[45px]">

                  <input
                    className=" w-[300px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
                    type="text"
                    name="MatiereName"
                    id="MatiereName"
                    placeholder="Matière"
                    value={MatiereName}
                    onChange={(e) => {
                      setMatiereName(e.target.value);
                      handleInputChange();
                    }
                    }

                  />

                  <input
                    className=" w-[171px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
                    type="text"
                    name="Credit"
                    id="Credit"
                    placeholder="Crédit"
                    value={Credit}
                    onChange={(e) => {
                      setCredit(e.target.value);
                      handleInputChange();
                    }
                    }

                  />


                  <input
                    className="w-[171px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
                    type="text"
                    name="Coeff"
                    id="Coeff"
                    placeholder="Coefficient"
                    value={Coeff}
                    onChange={(e) => {
                      setCoeff(e.target.value);
                      handleInputChange();
                    }}
                  />

                  <button
                    className="text-[#41414B] bg-[#F6F6F6] border border-[#E2E2E2] rounded-[10px] px-[50px] h-full font-medium text-center focus:bg-[#7D64FF] focus:text-white hover:bg-[#7D64FF] hover:text-white"
                    onClick={(e) => {
                      e.preventDefault();
                      handleCancelTwo();
                    }}
                  >
                    Annuler
                  </button>

                  <button
                    type='submit'
                    className="text-[#41414B] bg-[#F6F6F6] border border-[#E2E2E2] rounded-[10px] px-[50px] h-full font-medium text-center focus:bg-[#7D64FF] focus:text-white hover:bg-[#7D64FF] hover:text-white"
                    onClick={() => console.log('Ajouter')}
                  >
                    {isEditing ? "Update" : "Ajouter"}

                  </button>

                </div>
                <div className="mb-5" />
              </form>


              <table className='w-[95%] mb-8' >
                <thead>
                  <tr className="bg-[#E7EEFF] p-1" style={{ height: '45px' }}>
                    <td className="pl-10">Matières</td>
                    <td>Crédit</td>
                    <td>Coefficient</td>
                    <td>Actions</td>
                  </tr>
                </thead>

                <tbody>
                {matieres.map(({ id, nom, credit, coefficient }) => (
                    <React.Fragment key={id}>
                      <tr className='h-[45px] bg-white'>
                        <td className="px-5">{nom}</td>
                        <td>{credit}</td>
                        <td>{coefficient}</td>
                        <td className="flex gap-5">
                          <button
                            onClick={() => deleteRowTwo(id)}
                            className="flex gap-1 items-center h-[45px]"
                          >
                            <img
                              src={TrashIcon}
                              alt="delete"
                              className="w-[23px] h-[23px]"
                            />
                            Supprimer
                          </button>

                          <button
                            onClick={() => editRowTwo(id)}
                            className="flex gap-1 items-center h-[45px]"
                          >
                            <img src={EditIcon} alt="edit" className="w-[23px] h-[23px]" />
                            Modifier
                          </button>

                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                  {ListTwo.map(({ idTwo, MatiereName, Credit, Coeff }) => (
                    <React.Fragment key={idTwo}>
                      <tr className='h-[45px] bg-white'>
                        <td className="px-5">{MatiereName}</td>
                        <td>{Credit}</td>
                        <td>{Coeff}</td>
                        <td className="flex gap-5">
                          <button
                            onClick={() => deleteRowTwo(idTwo)}
                            className="flex gap-1 items-center h-[45px]"
                          >
                            <img
                              src={TrashIcon}
                              alt="delete"
                              className="w-[23px] h-[23px]"
                            />
                            Supprimer
                          </button>

                          <button
                            onClick={() => editRowTwo(idTwo)}
                            className="flex gap-1 items-center h-[45px]"
                          >
                            <img src={EditIcon} alt="edit" className="w-[23px] h-[23px]" />
                            Modifier
                          </button>

                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                 
                </tbody>
              </table>

            </div>


          ) : (
            <p className="text-gray-700 flex justify-center items-center">Aucune donnée disponible.</p>
          )
          }
        </div>
      )}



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

export default MatiereTableForm


