import React from 'react'
import Text from '../../registration/Text';
import photos from '../../../images/avatar1.png'
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import photosadmin from '../../../images/Avatar.svg'


// import axios from 'axios';
import axiosInstance from '../../../axios';

function FormreplirEmploi() {
    const [enseignants, setEnseignants] = useState([]);
    const [semesters, setSemesters] = useState([]);
    // const [promos, setPromo] = useState([]);
    const [departements, setDepartement] = useState([]);
    // const [groupes, setGroupe] = useState([]);
    // const [sections, setSection] = useState([]);
    const [Matieres, setMatiere] = useState([]);
    const [typeseances, setTypeSeance] = useState([]);
    const [Salles, setSalle] = useState([]);
    const [userName, setUserName] = useState('');
    const [profilePhoto, setProfilePhoto] = useState('');
    const [role, setrole] = useState('');
    const [showConfirmationModal, setShowConfirmationModal] = useState(false);
    const [selectedTeacherId, setSelectedTeacherId] = useState('');
       // Function to handle showing the confirmation modal
      
       const handleGenerateClick = () => {
        setShowConfirmationModal(true);
    };

    // Function to handle hiding the confirmation modal
    const handleCloseModal = () => {
        setShowConfirmationModal(false);
    };
    
 // Function to handle confirmation action
 const handleConfirmAction = () => {
    // Make your GET request here with selected semester's start and end dates, and selected teacher ID
    const semesterStartDate = ''; // Get semester start date
    const semesterEndDate = ''; // Get semester end date

    if (semesterStartDate && semesterEndDate && selectedTeacherId) {
        axiosInstance.get(`your_endpoint?semesterStart=${semesterStartDate}&semesterEnd=${semesterEndDate}&teacherId=${selectedTeacherId}`)
            .then(response => {
                // Handle response
                alert('Request successful!');
                console.log('succes')
            })
            .catch(error => {
                // Handle error
                console.error('Error:', error);
                alert('Error occurred! Please try again.');
            });
    }

    // For now, let's just log the selected teacher ID
    console.log('Teacher ID:', selectedTeacherId);

    // Hide the modal after confirmation
    setShowConfirmationModal(false);
}; // Function to handle selection of teacher ID
const handleTeacherSelection = (event) => {
    const selectedId = event.target.value;
    setSelectedTeacherId(selectedId);
};


    useEffect(() => {
        const name = localStorage.getItem('user_name');
        const photo = localStorage.getItem('profile_photo');
        const role = localStorage.getItem('role');
        if (name) setUserName(name);
        if (photo) setProfilePhoto(photo);
        if (role) setrole(role);
    }, []);
    // const [Grades, setGrade] = useState([]);
    const [formData, setFormData] = useState({
        enseignant: '',
        semestre: '',
        Departement: '',
        Promo: '',
        Section: '',
        group: '',
        module: '',
        type_session: '',
        salle: '',
        heure_debut: '',
        heure_fin: '',
       
      
    });
    const [teacherInfo, setTeacherInfo] = useState({ Photo_profil: '', grade_nom: '', full_name: '' });
    // Function to load teacher information when a teacher is selected
    const loadTeacherInfo = (teacherId) => {
        axiosInstance.get(`users/${teacherId}`)
            .then(response => {
                const { Photo_profil, grade_nom, full_name } = response.data; // Assuming the response contains these fields
                setTeacherInfo({ Photo_profil, grade_nom, full_name });
            })
            .catch(error => {
                console.error('Error fetching teacher information:', error);
            });
    };

    const [selectedDepartmentPromos, setSelectedDepartmentPromos] = useState([]);
    // Add state to store sections associated with the selected promo
    const [promoSections, setPromoSections] = useState([]);

    // Add state to store groups associated with the selected section
    const [sectionGroups, setSectionGroups] = useState([]);

    // Ajoutez une fonction pour charger les promotions associées à un département
    const loadPromosByDepartment = (departmentId) => {
        axiosInstance.get(`Promo/?departement=${departmentId}`)
            .then(response => {
                console.log(departmentId)
                setSelectedDepartmentPromos(response.data);
                console.log(response.data)

            })
            .catch(error => {
                console.error('Erreur lors de la récupération des promotions pour ce département:', error);
            });
    };
    // Add state to store rooms associated with the selected department
    const [departmentRooms, setDepartmentRooms] = useState([]);

    // Function to load rooms associated with the selected department
    const loadRoomsByDepartment = (departmentId) => {
        axiosInstance.get(`Salle/?departement=${departmentId}`)
            .then(response => {
                setDepartmentRooms(response.data);
            })
            .catch(error => {
                console.error('Error fetching rooms for this department:', error);
            });
    };

    // Function to load sections associated with the selected promo
    const loadSectionsByPromo = (promoId) => {
        axiosInstance.get(`sections/?promo=${promoId}`)
            .then(response => {
                console.log(response.data)
                setPromoSections(response.data);
            })
            .catch(error => {
                console.error('Error fetching sections for this promo:', error);
                
            });
    };

    // Function to load groups associated with the selected section
    const loadGroupsBySection = (sectionId) => {
        axiosInstance.get(`Group/?section=${sectionId}`)
            .then(response => {
                console.log(response.data)
                setSectionGroups(response.data);
            })
            .catch(error => {
                console.error('Error fetching groups for this section:', error);
               
            });
    };

    const handleDataSubmit = (textData) => {
        setFormData({
            ...formData,
            ...textData
        });
    };
    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value
        });

        if (name === 'enseignant') {
            const teacherId = value;
            loadTeacherInfo(teacherId); // Call loadTeacherInfo to get teacher details
        } else if (name === 'Departement') {
            const departmentId = value;
            loadPromosByDepartment(departmentId);
            loadRoomsByDepartment(departmentId); // Call loadRoomsByDepartment to fetch rooms

        } else if (name === 'Promo') {
            const promoId = value;
            loadModulesBySemesterAndPromo(formData.semestre, promoId);
            loadSectionsByPromo(promoId);
        } else if (name === 'Semestre') {
            const semesterId = value;
            loadModulesBySemesterAndPromo(semesterId, formData.Promo);
        } else if (name === 'Section') {
            const sectionId = value;
            loadGroupsBySection(sectionId);
        }
    };



    const loadModulesBySemesterAndPromo = (semesterId, promoId) => {
        axiosInstance.get(`Module/?semestre=${semesterId}&promo=${promoId}`)
            .then(response => {
                console.log(response.data);
                // Set the fetched modules in state
                setMatiere(response.data);
            })
            .catch(error => {
                console.error('Error fetching modules for this semester and promo:', error);
            });
    };
  
    const handleSubmit = () => {
       console.log('ehzjfbjjzhbkgsjrglrzq',formData);
        axiosInstance.post('sessions/', formData)
            .then(response => {
                // Handle success
                console.log('Data sent successfully:', response.data);
                // You can show a success message or redirect the user to another page
            })
            .catch(error => {
                // Handle error
                console.error('Error sending data scvchj:', error);
                if (error.response) {
                    console.log('Response data:', error.response.data);
                    console.log('Response status:', error.response.status);
                    console.log('Response headers:', error.response.headers);
                }
                // You can display an error message to the user or handle it in your UI
            });
        console.log(formData);
    };

    useEffect(() => {
        // Récupérer les données des enseignants depuis l'API
        axiosInstance.get('users/')
            .then(response => {
                setEnseignants(response.data);
            })
            .catch(error => {
                console.error('Erreur lors de la récupération des enseignants:', error);
            });

        // Récupérer les données des semestres depuis l'API
        axiosInstance.get('semestres/current/')
            .then(response => {
                setSemesters(response.data);
            })
            .catch(error => {
                console.error('Erreur lors de la récupération des semestres:', error);
            });

        axiosInstance.get('departements/')
            .then(response => {
                setDepartement(response.data);
            })
            .catch(error => {
                console.error('Erreur lors de la récupération des departement:', error);
            });


        axiosInstance.get('Salle/')
            .then(response => {
                setSalle(response.data);
            })
            .catch(error => {
                console.error('Erreur lors de la récupération des salles:', error);
            });
        axiosInstance.get('type_seance/')
            .then(response => {
                setTypeSeance(response.data);
            })
            .catch(error => {
                console.error('Erreur lors de la récupérations type seance ', error);
            });
        // Effectuez des requêtes similaires pour les autres selects

    }, []); // Vide pour exécuter une seule fois lors du montage du composant
    // Ajoutez un nouvel état pour stocker les promotions associées au département sélectionné


    // Disable Promo select until a department is selected
    const isDepartmentSelected = formData.Departement !== '';
    const isPromoSelected = formData.Promo !== '';
    const isSectionSelected = formData.Section !== '';
    const [adminProfile, setAdminProfile] = useState({ Photo_profil: '', full_name: '' });

    useEffect(() => {
        // Fetch admin profile data from backend
        axiosInstance.get('admin/')
            .then(response => {
                console.log(response.data)
                const { Photo_profil, full_name } = response.data;
                setAdminProfile({ Photo_profil, full_name });
            })
            .catch(error => {
                console.error('Error fetching admin profile:', error);
            });
    }, []);

    return (



        <div className=' flex flex-col'>
            {/* <div className=' header h-[10%] w-[82%] bg-white flex items-center justify-between fixed'>
                <div className='ml-10 font-medium'> Créer un nouveau emploi du temps</div>
                <div className='flex justify-between items-center '>
                    <div>photo</div>
                    <div className='mr-10 flex flex-col'>
                        <div>full name</div>
                        <div>admin</div>
                    </div>
                </div>
            </div> */}
            <div className='header h-[10%] w-[82%] bg-white flex items-center justify-between fixed'>
                <div className='ml-10 font-medium'> Créer un nouveau emploi du temps</div>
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

            <div className='w-fll h-screen  flex  mt-[5.5%]'>

                <div className='bg-[#FAFBFD] w-[78%]  h-full flex flex-col items-center justify-center '>
                    <div className='w-[90%] h-[75%]  mt-[3rem] '>
                        <form action="">
                            {/* Confirmation modal */}
            
                            <div className='mb-[2rem] '>
                                <label htmlFor="Enseignant">Enseignant</label>
                                <select className=' cursor-pointer  appearance-none bg-[#ECF1F4] px-[6rem] py-[0.5rem] rounded-md ml-[1.5rem] text-[#8C8CA1] outline-none  ' name="enseignant" id='Enseignant'
                                    value={formData.enseignant}
                                    onChange={handleChange}>
                                    <option value="" disabled>Enseignant</option>
                                    {enseignants.map((ens, index) => (
                                        <option key={index} value={ens.id}>{ens.full_name}</option>
                                    ))}
                                </select>

                            </div>
                            <div className='flex justify-between mt-[1.5rem] mb-[2rem]'>
                                <div> <label >Semestre</label>
                                    <select className=' appearance-none bg-[#ECF1F4] px-[3rem] py-[0.5rem] rounded-md ml-[2rem] text-[#8C8CA1] outline-none  ' name="semestre" value={formData.semestre} onChange={handleChange}>
                                        <option value="" disabled>Semester</option>
                                        {semesters.map(sem => (
                                            <option key={sem.id} value={sem.id}>{sem.numero_de_semestre}</option>
                                        ))}
                                    </select>
                                </div>
                                <div> <label >Département</label>
                                    <select value={formData.Departement}
                                        onChange={handleChange} className=' appearance-none bg-[#ECF1F4] px-[3rem] py-[0.5rem] rounded-md ml-[1.5rem] text-[#8C8CA1] outline-none ' name="Departement" >
                                        <option value="" disabled>Département</option>
                                        {departements.map(Dep => (
                                            <option key={Dep.id} value={Dep.id}>{Dep.nom}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>

                                </div>
                                <div>
                                    <label>Promo</label>
                                    <select
                                        value={formData.Promo}
                                        onChange={handleChange}
                                        disabled={!isDepartmentSelected}
                                        className=' appearance-none bg-[#ECF1F4] px-[2rem] py-[0.5rem] rounded-md ml-[1.5rem] text-[#8C8CA1] outline-none'
                                        name="Promo">
                                        <option value="" disabled>Promo</option>
                                        {selectedDepartmentPromos.map(promo => (
                                            <option key={promo.id} value={promo.id}>{promo.nom}</option>
                                        ))}
                                    </select>
                                </div>


                            </div>
                            <div className='mt-[1.5rem] '>
                                <label htmlFor="Section">Section</label>
                                <select value={formData.Section}
                                    onChange={handleChange}
                                    disabled={!isPromoSelected}
                                    className='  bg-[#ECF1F4] px-[2rem] py-[0.5rem] rounded-md ml-[2.7rem] text-[#8C8CA1] outline-none appearance-none ' name="Section" >
                                    <option value="" disabled> Section</option>
                                    {promoSections.map(Sec => (
                                        <option key={Sec.id} value={Sec.id}>{Sec.nom}</option>
                                    ))}
                                </select>
                                <label htmlFor="Group" className='ml-[2rem]'>Group</label>
                                <select value={formData.group}
                                    disabled={!isSectionSelected}
                                    onChange={handleChange} className=' appearance-none bg-[#ECF1F4] px-[2rem] py-[0.5rem] rounded-md ml-[1.5rem] text-[#8C8CA1] outline-none ' name="group" >
                                    <option value="" disabled>Group</option>
                                    {sectionGroups.map(gro => (
                                        <option key={gro.id} value={gro.id}>{gro.numero_du_group}</option>
                                    ))}
                                </select>
                            </div>






                            <div className='mt-[2rem]'> <Text onDataSubmit={handleDataSubmit} /></div>
                            {/* <div>
                                        <div className="mb-[0.125rem] block min-h-[1.5rem] pl-[1.5rem]">
                                            <input
                                                className="relative float-left -ml-[1.5rem] mr-1 mt-0.5 h-5 w-5 appearance-none rounded-full border-[0.125rem] border-solid border-purple-900 outline-none before:pointer-events-none before:absolute before:h-[0.875rem] before:w-[0.875rem] before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-[0px_0px_0px_13px_transparent] before:content-[''] checked:border-purple-900 checked:bg-purple-900 checked:before:opacity-[0.16] checked:after:absolute checked:after:-mt-px checked:after:ml-[0.315rem] checked:after:block checked:after:h-[0.9rem] checked:after:w-[0.375rem] checked:after:rotate-45 checked:after:border-[0.125rem] checked:after:border-l-0 checked:after:border-t-0 checked:after:border-solid checked:after:border-white checked:after:bg-transparent checked:after:content-[''] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:shadow-none focus:transition-[border-color_0.2s] focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] focus:after:absolute focus:after:z-[1] focus:after:block focus:after:h-[0.875rem] focus:after:w-[0.875rem] focus:after:rounded-[0.125rem] focus:after:content-[''] checked:focus:before:scale-100 checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:after:-mt-px checked:focus:after:ml-[0.25rem] checked:focus:after:h-[0.8125rem] checked:focus:after:w-[0.375rem] checked:focus:after:rotate-45 checked:focus:after:rounded-none checked:focus:after:border-[0.125rem] checked:focus:after:border-l-0 checked:focus:after:border-t-0 checked:focus:after:border-solid checked:focus:after:border-white checked:focus:after:bg-transparent dark:border-neutral-600 dark:checked:border-purple-900 dark:checked:bg-purple-900 dark:focus:before:shadow-[0px_0px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF]"
                                                type="checkbox"
                                                value="heursup"
                                                id="checkboxDefault" />
                                            <label
                                                className="inline-block pl-[0.15rem] hover:cursor-pointer"
                                                htmlFor="checkboxDefault">
                                                Heure Suplémentaire
                                            </label>
                                        </div>
                                    </div> */}
                            <div className='mt-[1rem] mb-[2rem]'>
                                <label  >Heure début</label>
                                <input type="time" name="heure_debut" className='appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md ml-[0.5rem] text-[#8C8CA1] outline-none' value={formData.heure_debut} // Update the value to match formData value
                                    onChange={handleChange} />
                            </div>
                            <div className='mt-[1.5rem] mb-[2rem]'>
                                <label >Heure fin</label>
                                <input type="time" name="heure_fin" className=' appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md ml-[1.8rem] text-[#8C8CA1] outline-none' value={formData.heure_fin} // Update the value to match formData value
                                    onChange={handleChange} />

                            </div>
                            <div className=' flex flex-row justify-between mt-[1rem] mb-[2rem] '>
                                <div >
                                    <label className='text-[#41414B]' >Matiére</label>
                                    <select value={formData.module}
                                        disabled={!formData.semestre || !formData.Promo}
                                        onChange={handleChange} className='  appearance-none bg-[#ECF1F4] px-[2.5rem] py-[0.5rem] rounded-md ml-[2.3rem] text-[#8C8CA1] outline-none  ' name="module">
                                        <option value="" disabled>Matiére</option>
                                        {Matieres.map(module => (
                                            <option key={module.id} value={module.id}>{module.nom}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="Type séance">Type séance</label>
                                    <select value={formData.type_session}
                                        onChange={handleChange} className=' appearance-none bg-[#ECF1F4] px-[2.5rem] py-[0.5rem] rounded-md ml-[2rem] text-[#8C8CA1] outline-none  ' name="type_session" >
                                        <option value="" disabled>Type séance</option>

                                        {typeseances.map(typeseance => (
                                            <option key={typeseance.id} value={typeseance.id}>{typeseance.nom}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label >Salle</label>
                                    <select value={formData.salle}
                                        onChange={handleChange}
                                        disabled={!isDepartmentSelected}

                                        className=' appearance-none bg-[#ECF1F4] px-[2.5rem] py-[0.5rem] rounded-md ml-[2rem] text-[#8C8CA1] outline-none  ' name="salle" >
                                        <option value="" disabled>SAlle</option>
                                        {/* {Salles.map(sall => (
                                            <option key={sall.id} value={sall.id}>{sall.SalleName}</option>
                                        ))} */}
                                        {departmentRooms.map(room => (
                                            <option key={room.id} value={room.id}>{room.SalleName}</option>
                                        ))}
                                    </select>
                                </div>

                            </div>





                        </form>
                    </div>


                    {showConfirmationModal && (
                <div className="modal mt-[2rem] ">
                    <div className="modal-content">
                        {/* <span className="close" onClick={handleCloseModal}>&times;</span> */}
                        <p>Are you sure you want to generate?</p>
                        <div className='flex gap-5'>
                            <button className='text-green-300' onClick={handleConfirmAction}>Yes</button>
                            <button className='text-red-400' onClick={handleCloseModal}>No</button>
                        </div>
                    </div>
                </div>
            )}
                    <div className='flex justify-between'>
                    <div className='w-[90%] h-[150px]  '>
                            <div className=' bg-purple-900 flex   text-center rounded-md mt-[1.5rem] ml-[-2rem]'> <button type='button' className=" px-[6rem] py-[0.5rem]  text-white  text-center " onClick={handleGenerateClick}> Generate </button></div>
                        </div>

                        <div className='w-[90%] h-[150px]   '>
                            <div className=' bg-purple-900 flex   text-center rounded-md mt-[1.5rem] ml-[2rem]'> <button type='button' className=" px-[6rem] py-[0.5rem]  text-white  text-center " onClick={handleSubmit}> save </button></div>
                        </div>

                        
                    </div>
              

                </div>
                {/* <div className='h-screen bg-[#E7EEFF] w-[22%] flex flex-col items-center ' >
                    <div className='mt-[1.5rem]'>
                        <img src={photos} alt="photos profile" />
                    </div>
                    <h1 className='font-[600] text-[15px]'>fullname</h1>
                    <div className='flex justify-center items-center'>
                        <h1 className='font-[400] text-[15px]'> Grade  : </h1>
                        <span className='ml-[0.5rem]'>grade</span>
                    </div>
                </div> */}
                <div className='h-screen bg-[#E7EEFF] w-[22%] flex flex-col items-center ' >
                    <div className='mt-[4rem] w-[8rem] h-[8rem] '>
                        <img src={teacherInfo.Photo_profil || photos} alt="photos profile" className='rounded-full' />
                    </div>
                    <h1 className='font-[600] text-[15px] mt-[0.5rem]'>{teacherInfo.full_name}</h1>
                    <div className='flex flex-col justify-center items-center mt-[0.5rem]'>
                        <h1 className='font-[600]  text-[15px]'>Grade: </h1>
                        <span className='ml-[0.5rem] text-purple-900'>{teacherInfo.grade_nom}</span>
                    </div>
                </div>
            </div>
        </div>



    )
}

export default FormreplirEmploi