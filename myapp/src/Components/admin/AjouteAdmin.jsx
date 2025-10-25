import React from 'react'
import Account from '../registration/steps/Account'
import { useState } from 'react';
import axiosInstance from '../../axios';
import Profile from '../registration/Profile';
import { useRef } from 'react';
import iconajouter from '../../images/Frame.svg'
// import CloseIcon from '../registration/CloseIcon';

function AjouteAdmin({ closeModal }) {
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Send a POST request to the backend endpoint
            const response = await axiosInstance.post('ajout_admin', values);
            console.log('Admin created:', response.data);
            // Optionally, you can reset the form values after successful submission
            setValues({
                //   ...values
                nom: '',
                prenom: '',
                email: '',
                sexe: '',
                numero_telephone: '',
                jour: '',
                mois: '',
                annee: '',
                password: ''
            });
        } catch (error) {
            console.error('Error creating admin:', error);
        }
    };
    const jours = Array.from({ length: 31 }, (_, i) => i + 1);
    const moiS = [
        { label: 'Janvier', value: '01' },
        { label: 'Février', value: '02' },
        { label: 'Mars', value: '03' },
        { label: 'Avril', value: '04' },
        { label: 'Mai', value: '05' },
        { label: 'Juin', value: '06' },
        { label: 'Juillet', value: '07' },
        { label: 'Août', value: '08' },
        { label: 'Septembre', value: '09' },
        { label: 'Octobre', value: '10' },
        { label: 'Novembre', value: '11' },
        { label: 'Décembre', value: '12' }
    ];
    const annees = Array.from({ length: 100 }, (_, i) => 2024 - i); // Années de 1923 à 2023
    const [values, setValues] = useState({

        nom: '',
        prenom: '',
        email: '',
        sexe: '',
        numero_telephone: '',
        jour: '',
        mois: '',
        annee: '',

        password: '',
        Photo_profil:'',


    })
    const handleChange = (e) => {
        const { name, value } = e.target;
        // Update the state with the new value of the field
        setValues({ ...values, [name]: value });
    }
    const [isHovered, setIsHovered] = useState(false);
    const fileInputRef = useRef(null);
   
    const [logo, setLogo] = useState(null);
    const handleLogoChange = (event) => {
      const file = event.target.files[0];
      setLogo(file);
      console.log(file);
      setValues(prev => ({ ...prev, Photo_profil: file }));
    };
  
    const handleButtonClick = () => {
      fileInputRef.current.click();
    };
   
  
    const handleMouseEnter = () => {
      setIsHovered(true);
    };
  
    const handleMouseLeave = () => {
      setIsHovered(false);
    };
  
    return (
        <div className="relative z-10  ">
            <div className="fixed inset-0 bg-white bg-opacity-20 transition-all backdrop-blur-sm"></div>
            <div className="fixed inset-0 z-10 w-screen overflow-y-auto ">
                <div className="flex min-h-full justify-center px-2 py-12 text-center items-center  "></div>

                <div className="relative md:w-[80%] mx-auto shadow-xl rounded-2xl  flex flex-col   mt-[-40rem] bg-white "></div>
                <div className='flex items-center  '>
                    <div className=' ml-[10rem]   flex flex-col w-[80%] rounded-2xl bg-white '>
                        <div className='up  px-10 py-5 text-center font-bold  '
                            style={{ fontFamily: 'Avenir LT Pro' }} > information generale</div>
                        <div className='down bg-white flex  justify-between '>
                            <div className=''>

                                <div className='flex justify-between  '>
                                    <div className='flex items-center ml-[8rem] -mt-[2rem]'>

                                        {/* <Profile /> */}
                                        <div className=' flex -mt-[2rem] info avec photos  w-[200px] '>

{/* <Profile onAvatarUpdate={handleAvatarUpdate} /> */}
<div className="ml-[-10%]  mt-[2rem]">
  <label
    htmlFor="logoInput"
    className="mt-4 mb-2 text-lg  font-bold"
  >
    
  </label>

  <input
    id="logoInput"
    type="file"
    accept="image/*"
    onChange={handleLogoChange}
    ref={fileInputRef}
    className="hidden  "
            />

 
  {logo && (
    <div className="w-40 h-40  bg-gray-200 rounded-full overflow-hidden">
      <img
        src={URL.createObjectURL(logo)}
        alt="Uploaded Logo"
        className="object-cover  w-full h-full "
      />
    </div>
  )}
   <button
    onClick={handleButtonClick}
    onMouseEnter={handleMouseEnter}
    onMouseLeave={handleMouseLeave}
    className="flex flex-row relative  mb-4 m-4 mx-auto bg-white border border-mybabygrey rounded-md  text-black  py-1 px-2 "
  >
    <img src={iconajouter} alt="Ajouter logo" className="p-1" />
    <p className="pt-1 ">Ajouter logo</p>
  </button>
</div>


</div>
                                    </div>

                                    <div className='flex flex-col justify-between  ml-[8rem] ' >

                                        <div className='  flex  '>
                                            <div className=' mx-5 Nom '>
                                                <div className='  h-6 mt-3  texy-xs leading-8  '>Nom</div>
                                                <div className='bg-white my-2 p-1 flex border border-gray-200 rounded'>
                                                    <input name="nom" value={values.nom} onChange={handleChange} placeholder='Nom'
                                                        className='p-1 px-2 appearance-none outline-none  text-gray-800' />
                                                </div>
                                            </div>

                                            <div className=' ml-[5rem] prenom '>
                                                <div className='  h-6 mt-3  texy-xs leading-8  '>prenom</div>
                                                <div className='bg-white my-2 p-1 flex border border-gray-200 rounded'>
                                                    <input name="prenom" value={values.prenom} onChange={handleChange} placeholder='prenom'
                                                        className='p-1 px-2 appearance-none outline-none  text-gray-800' />
                                                </div>
                                            </div>

                                        </div>
                                        <div className=' flex '>
                                            <div className=' mx-2 date de naissance  ml-5'>
                                                <div className='  h-6 mt-2  text-2xs leading-8  '>Date de naissance</div>


                                                <div className="flex">
                                                    <div>




                                                        <select
                                                            style={{ maxHeight: '150px', overflowY: 'auto' }}
                                                            className="  py-2 rounded text-[#8C8CA1] border border-gray-300 focus:outline-none focus:border-gray-200 "

                                                            name="jour" value={values.jour} onChange={handleChange}

                                                        >
                                                            <option value="">Jour</option>
                                                            {jours.map((jour) => (
                                                                <option className='' key={jour} value={jour}>
                                                                    {jour}
                                                                </option>
                                                            ))}
                                                        </select>






                                                        {/* Sélecteur de mois */}
                                                        <select className=" ml-2 py-2 mt-2  text-[#8C8CA1] rounded border border-gray-300 focus:outline-none focus:border-gray-200"

                                                            name="mois" value={values.mois} onChange={handleChange}
                                                        >
                                                            <option value="">Mois</option>
                                                            {moiS.map((m) => (
                                                                <option key={m.value} value={m.value}>
                                                                    {m.label}
                                                                </option>
                                                            ))}
                                                        </select>

                                                        {/* Sélecteur d'année */}
                                                        <select className="  ml-2 py-2 mt-2 text-[#8C8CA1] rounded border border-gray-300 focus:outline-none focus:border-gray-200"
                                                            //  value={annee} onChange={(e) => setAnnee(e.target.value)}
                                                            name="annee" value={values.annee} onChange={handleChange}
                                                        >
                                                            <option value="">Année</option>
                                                            {annees.map((annee) => (
                                                                <option key={annee} value={annee}>
                                                                    {annee}
                                                                </option>
                                                            ))}
                                                        </select>



                                                    </div>


                                                </div>
                                            </div>
                                            <div className=' ml-[4rem]   sexe'>
                                                <div className='  h-6 mt-2  text-2xs leading-8  '>Sexe</div>
                                                <div className='sexe'>
                                                    <select className="px-4 py-2 mt-2 text-[#8C8CA1] rounded border border-gray-300 focus:outline-none focus:border-gray-300 " name="sexe" value={values.sexe} onChange={handleChange}>
                                                        <option value="" disabled> Sexe</option>
                                                        <option value="Femme">Femme</option>
                                                        <option value="Homme">Homme</option>
                                                    </select>

                                                </div>
                                            </div>

                                        </div>
                                        <div className=' flex'>



                                            <div className=' mx-5 email '>
                                                <div className='  h-6 mt-3  texy-xs leading-8  '>Email</div>
                                                <div className='bg-white my-2 p-1 flex border border-gray-200 rounded'>
                                                    <input name="email" value={values.email} onChange={handleChange} placeholder='email'
                                                        className='p-1 px-2 appearance-none outline-none  text-gray-800' />
                                                </div>
                                            </div>
                                            <div className=' ml-[5rem] pasword'>
                                                <div className='  h-6 mt-3  texy-xs leading-8  '>pasword</div>
                                                <div className='bg-white my-2 p-1 flex border border-gray-200 rounded'>
                                                    <input value={values.password
                                                    } onChange={handleChange} name='password' placeholder='password'
                                                        className='p-1 px-2 appearance-none outline-none  text-gray-800' />
                                                </div>
                                            </div>


                                        </div>
                                        <div className='flex items-center'>
                                            <div className=' ml-5  '>
                                                <div className='  h-6 mt-3  texy-xs leading-8  '>numero_telephone</div>
                                                <div className='bg-white my-2 p-1 flex border border-gray-200 rounded items-center'>
                                                    <span className='text-[#8C8CA1] '>+213</span>
                                                    <input name="numero_telephone" value={values.numero_telephone} onChange={handleChange} placeholder='numero telephone'
                                                        className='p-1 px-2 appearance-none outline-none  text-gray-800' />
                                                </div>
                                            </div>
                                        </div>



                                    </div>


                                </div>
                            </div>

                        </div>

                        <div className='flex justify-end mx-[5rem]'>
                            <div className='flex justify-between  rounded-md  mt-[5rem]'>

                                <div className='ml-[5rem]'>                        <button
                                 onClick={closeModal}
                                 className='bg-white px-12 py-2 rounded-xl border-purple-900 text-purple-900 outline-none border-2 '>annuler</button>
                                </div>
                                <div className=''>
                                    <button className='ml-10  px-12 py-2 rounded-xl bg-purple-900 text-white outline-none' onClick={handleSubmit} > Ajouter</button>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default AjouteAdmin