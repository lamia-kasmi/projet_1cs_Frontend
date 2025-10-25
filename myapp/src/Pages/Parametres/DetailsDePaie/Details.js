import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TrashIcon from '../../../assets/img/icons/icoon.svg'
import PrecedentIcon from '../../../assets/img/icons/precedent.svg'
import EditIcon from '../../../assets/img/icons/edit.svg'
import { useEffect } from 'react';
import axiosInstance from '../../../axios';
import logo from '../../../images/image 35.svg'


function Details() {
  const [Grade, setGrade] = useState("");
  const [Tarif, setTarif] = useState("");
  const [List, setList] = useState([]);

  const [isEditing, setIsEditing] = useState(false)
  const [isModified, setIsModified] = useState(false);
  const [Color, setColor] = useState("#FFFFFF");

  const [MaxSup, setMaxSup] = useState("");
  const [MaxHeureSelonTd, setMaxHeureSelonTd] = useState("");
  const [MaxHeureSelonCours, setMaxHeureSelonCours] = useState("");
  const [existingGrades, setExistingGrades] = useState([]);
  useEffect(() => {
    // Fetch existing salles from the database
    const fetchExistingSalles = async () => {
      try {
        const response = await axiosInstance.get(`grade/`);
        setExistingGrades(response.data);
        console.log(response.data)
      } catch (error) {
        console.error('Error fetching existing Grades:', error);
      }
    };

    fetchExistingSalles();
  }, []);


  function handleColorChange(event) {
    setColor(event.target.value);
  }
  const [userName, setUserName] = useState('');
  const [profilePhoto, setProfilePhoto] = useState('');
  const [role,setrole]=useState('');

  useEffect(() => {
    const name = localStorage.getItem('user_name');
    const photo = localStorage.getItem('profile_photo');
    const role = localStorage.getItem('role');
    if (name) setUserName(name);
    if (photo) setProfilePhoto(photo);
    if(role) setrole(role);
  }, []);

  // Submit form function
  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   // Check if all fields are filled
  //   if (!Grade || !Tarif || !Color) {
  //     alert('Veuillez remplir tous les champs avant de soumettre.'); // Display an alert message
  //     return; // Prevent form submission if not all fields are filled
  //   }

  //   const newItems = {
  //     id: uuidv4(),
  //     // uuid to generate a unique id
  //     Grade,
  //     Tarif,
  //     Color,
  //     // mbe3da tzidi type hna

  //   }


  //   setGrade("")
  //   setTarif("")
  //   setColor("#FFFFFF")
  //   // mbe3da tzidi set type hna 
  //   setList([...List, newItems])
  //   // if there is already items in the list then grab all
  //   // of them and then add the newitems
  //   setIsEditing(false)
  //   setIsModified(true);
  //   console.log(List)
  // }

  const handleSubmit = (e) => {
    e.preventDefault();
    // Check if all fields are filled
    if (!Grade || !Tarif || !Color) {
      alert('Veuillez remplir tous les champs avant de soumettre.'); // Display an alert message
      return; // Prevent form submission if not all fields are filled
    }
  
    // Check if the entered grade already exists
    const gradeExists = existingGrades.some(grade => grade.nom === Grade);
    
    if (gradeExists) {
      alert('Ce grade existe déjà.'); // Display an alert message if the grade already exists
      console.log('gradeexist',gradeExists)
      return;
    }
  
    const newItems = {
      id: uuidv4(),
      Grade,
      Tarif,
      Color,
    };
  
    // const newItems = {
    //   id: uuidv4(),
    //   nom: Grade,
    //   prix_heure: Tarif,
    //   couleur: Color,
    // };

    setGrade("");
    setTarif("");
    setColor("#FFFFFF");
    setList([...List, newItems]);
    setIsEditing(false);
    setIsModified(true);
    console.log(List);
  };

  // Edit function 
  const editRow = (id) => {
    const editingRow = List.find((row) => row.id === id)
    setList(List.filter((row) => row.id !== id))
    setIsEditing(true)
    setGrade(editingRow.Grade)
    setTarif(editingRow.Tarif);
    setColor(editingRow.Color);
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
    setGrade("");
    setTarif("");
    setColor("#FFFFFF");
    setIsModified(false);
  };
  const handleSave = async () => {
    try {
      for (const item of List) {
        const data = {
          nom: item.Grade,
       
          prix_heure: item.Tarif,
          couleur:item.Color
        };
        await axiosInstance.post('grade/', data);
      }
      alert('Les grades ont été enregistrées avec succès.');
    } catch (error) {
      console.error('Error saving groupe:', error);
     
      alert('Une erreur est survenue lors de l\'enregistrement des grades.');
    }
  };



  //enre2
  const handleMaxChargeSave = async () => {
    try {
      const data = {
        id: 1,
        max_charge: MaxHeureSelonTd,
        max_supp: MaxHeureSelonCours
      };
      await axiosInstance.post('MaxHeureSup/', data);
      alert('Les maximums des heures ont été enregistrés avec succès.');
    } catch (error) {
      console.error('Error saving max charge:', error);
      alert('Une erreur est survenue lors de l\'enregistrement des maximums des heures.');
    }
  };
  return (

    <div className="flex h-full">
      {/* <Sidebar /> Sidebar on the left */}
      <div className="flex flex-col w-full">
        {/* <Header /> Header on top */}

        <div className="flex flex-col bg-[#ECF1F4] h-full">

          {/* Top section - 'etablissement' */}
          {/* <div className="bg-[#E7EEFF] h-[334px] w-full flex items-center justify-center">
            <h2>Etablissement</h2>
          </div> */}

<div className=' header h-[10%] w-[82%] bg-white flex items-center justify-between fixed'>
            <div className='ml-10 font-medium'> Vos Paramétre</div>
            <div className='flex justify-between items-center  '>
              
              <div>
                <img src={profilePhoto} alt="Profile" className="h-[60px] w-[60px] rounded-full mr-2" />
              </div>
              <div className='mr-10 flex flex-col'>
              <div className='font-bold'>{userName}</div>
              <p className='text-purple-700 text-center font-medium'>{role}</p>
               
              </div>
            </div>
          </div>

          <div className='bg-[#E7EEFF] h-[200px] w-full  flex items-center justify-center mt-[6%]'>
            <div className='bg-white w-[95%] h-[80%] flex flex-col justify-center rounded-md '>
              <div className='ml-4'>
                <h1>Etablisement</h1> </div>
              <div className='flex text-center items-center '>
                <div className='mx-5'>
                  <img
                    className=" h-20 w-auto "
                    src={logo }
                    alt="Your logo"
                  />
                </div>
                <div>
                  École supérieure en informatique 08 Mai 1945 - Sidi Bel Abbès -
                 
                </div>
              </div>

            </div>
          </div>


          {/* Bottom section - should fill the remaining height */}
          <div className="flex-grow bg-white mt-4 px-12 mx-6 pb-[100px]">
            {/* Flex-grow to take remaining space */}
            <p> PATH HERE </p>





            <div className="Title flex flex-col  mb-5">
              {/* Title with 50px bottom margin */}
              <h2 className=" flex justify-center mb-5 font-semibold text-xl text-[#41414B] ">Détails de paiement</h2>
              <p className=" font-normal text-[#41414B]">Ajouter des grade et leurs tarifs par heure</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="flex items-center space-x-5 h-[45px]">

                <input
                  className=" w-[267px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
                  type="text"
                  name="Grade"
                  id="Grade"
                  placeholder="Grade"
                  value={Grade}
                  onChange={(e) => {
                    setGrade(e.target.value);
                    handleInputChange();
                  }
                  }

                />

                <input
                  className="w-[171px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
                  type="text"
                  name="Tarif"
                  id="Tarif"
                  placeholder="Tarif/Heure"
                  value={Tarif}
                  onChange={(e) => {
                    setTarif(e.target.value);
                    handleInputChange();
                  }}
                />

                <div className='flex items-center '>
                  <label> Select a color </label>
                  <input className=' rounded-[10px] ml-2 h-[45px] w-[100px]' type='color' value={Color} onChange={handleColorChange} />
                </div>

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

            <table width="100% " className='mb-[100px]'>
              <thead >
                <tr
                  className='bg-[#E7EEFF] p-1 '
                  style={{ height: '45px' }} >
                  <td className='pl-5'>Grade</td>
                  <td>Tarif/Heure</td>
                  <td className='pl-3'>Couleur</td>
                  <td>Actions</td>
                </tr>
              </thead>
             

              {existingGrades.map(({ id, nom, prix_heure, couleur }) => (
                <React.Fragment key={id}>

                  <tbody>
                    <tr
                      style={{ height: '45px' }} >
                      <td className='px-5' >{nom}</td>
                      <td>{prix_heure}</td>
                      <td>
                        <div className=' w-[90px] rounded-[10px] ' style={{ backgroundColor: couleur }}>
                          <p className=' text-center '> {couleur} </p>
                        </div>
                      </td>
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
               {List.map(({ id, Grade, Tarif, Color }) => (
                <React.Fragment key={id}>

                  <tbody>
                    <tr
                      style={{ height: '45px' }} >
                      <td className='px-5' >{Grade}</td>
                      <td>{Tarif}</td>
                      <td>
                        <div className=' w-[90px] rounded-[10px] ' style={{ backgroundColor: Color }}>
                          <p className=' text-center '> {Color} </p>
                        </div>
                      </td>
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

            <div className='btns flex justify-end' style={{ marginTop: '100px' }}>



              <button
                className={`text-center text-white font-bold text-20px bg-[#7D64FF] rounded-[10px] w-[200px] h-[52px] px-4 focus:outline-none ${!isModified ? 'cursor-not-allowed opacity-50' : '' // Disable button if not modified
                  }`}
                disabled={!isModified} // Disable button programmatically
                onClick={handleSave}//post data list to backend
              >
                Enregistrer
              </button>
            </div>

            <div className=" flex flex-col gap-5 ">


              <p className=" font-medium text-[#41414B] text-[18px]">Maximum des heures de charge et d’heures sup </p>

              <div className=' MaxHeureTd flex h-[40px] gap-4 items-center '>
                <label> Max d’heures de charge selon TD  </label>
                <input
                  className="w-[171px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
                  type="text"
                  name="MaxHeureSelonTd"
                  id="MaxHeureSelonTd"
                  placeholder="Nb heures"
                  value={MaxHeureSelonTd}
                  onChange={(e) => {
                    setMaxHeureSelonTd(e.target.value);
                    handleInputChange();
                  }}
                />
              </div>

              <div className='MaxHeureCours flex h-[40px] gap-4 items-center '>
                <label> Max d’heures de charge selon Cours   </label>
                <input
                  className="w-[171px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
                  type="text"
                  name="MaxHeureSelonCours"
                  id="MaxHeureSelonCours"
                  placeholder="Nb heures"
                  value={MaxHeureSelonCours}
                  onChange={(e) => {
                    setMaxHeureSelonCours(e.target.value);
                    handleInputChange();
                  }}
                />
              </div>



              {/* <div className='MaxHeureSup flex h-[40px] items-center gap-4 '>
                <label> Max d’heures sup  </label>
                <input
                  className="w-[171px] border border-[#E2E2E2] rounded-[5px] h-full px-2 focus:outline-none focus:border-[#7D64FF] focus:shadow-lg focus:shadow-[#7D64FF]/25"
                  type="text"
                  name="MaxSup"
                  id="MaxSup"
                  placeholder="Nb heures"
                  value={MaxSup}
                  onChange={(e) => {
                    setMaxSup(e.target.value);
                    handleInputChange();
                  }}
                />
              </div> */}

            </div>


            <div className='btns flex justify-end' style={{ marginTop: '100px' }}>



              <button
                className={`text-center text-white font-bold text-20px bg-[#7D64FF] rounded-[10px] w-[200px] h-[52px] px-4 focus:outline-none ${!isModified ? 'cursor-not-allowed opacity-50' : '' // Disable button if not modified
                  }`}
                disabled={!isModified} // Disable button programmatically
                onClick={handleMaxChargeSave}//post data in maxcharge
              >
                Enregistrer
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>

  )
}

export default Details