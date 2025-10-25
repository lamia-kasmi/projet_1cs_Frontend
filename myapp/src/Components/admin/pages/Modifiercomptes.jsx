import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axiosInstance from '../../../axios';
import PrecedentIcon from '../../../assets/img/icons/precedent.svg'
import { Link } from 'react-router-dom';


function Modifiercomptes() {
    const [gradeOptions, setGradeOptions] = useState([]);
    const [selectedOption, setSelectedOption] = useState('');
    const [isModified, setIsModified] = useState(false);

    useEffect(() => {
        axiosInstance.get('users/' + id).then(res => {
            const UserData = res.data
            setValues({ ...values, ...UserData })
        }
        ).catch(err => console.log(err))
        // Fetch options for the "Grade" dropdown from the backend using Axios
        axiosInstance.get('grade/')
            .then(response => {
                // Set the fetched options in the state
                setGradeOptions(response.data);
            })
            .catch(error => {
                console.error('Error fetching grade options:', error);
            });
    }, []);
    const navigate = useNavigate()
    const handleSubmit = (e) => {
        setIsModified(true);

        e.preventDefault();
        axiosInstance.put('users/' + id, values).then(res => {

            navigate('/admin/enseignants/comptes');
        })
            .catch(err => console.log(err))

    }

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
    const { id } = useParams();
    const [values, setValues] = useState({
        id: id,
        nom: '',
        prenom: '',
        email: '',
        sexe: '',
        numero_telephone: '',
        jour: '',
        mois: '',
        annee: '',
        education: '',
        responsable: '',
        RIB: '',
        cle: '',
        ccp: '',
        charge_actuel: '',
        heurs_sup_actuel: '',
        grade: '',
        payment: ''

    })
    const handleChange = (e) => {
        const { name, value } = e.target;
        setIsModified(true);
        // Update the state with the new value of the field
        setValues({ ...values, [name]: value });
    }
    useEffect(() => {
        axiosInstance.get('users/' + id).then(res => {
            const userData = res.data
            setValues({ ...values, ...userData })
        }
        ).catch(err => console.log(err))

    }, [])

    const handleOptionChange = (e) => {
        setSelectedOption(e.target.value);
    };
    return (
        <div className=' h-[150vh] w-full bg-[#ECF1F4]'>

            <form onSubmit={handleSubmit} className='flex flex-col justify-between '>
                {/* information generale */}
                <div className='bg-white m-10 rounded-md' >
                    <div className='ml-5 mt-2'>information generale</div>
                    <div className='flex flex-col'>

                        <div className='flex flex-col justify-between ' >

                            <div className='  flex '>
                                <div className=' mx-5 Nom '>
                                    <div className='  h-6 mt-3  texy-xs leading-8  '>Nom</div>
                                    <div className='bg-white my-2 p-1 flex border border-gray-200 rounded'>
                                        <input name="nom" value={values.nom} onChange={handleChange} placeholder='Nom'
                                            className='p-1 px-2 appearance-none outline-none  text-gray-800' />
                                    </div>
                                </div>
                                <div className=' ml-9 prénom'>
                                    <div className='  h-6 mt-3  texy-xs leading-8  '>Prénom</div>
                                    <div className='bg-white my-2 p-1 flex border border-gray-200 rounded'>
                                        <input value={values.prenom} onChange={handleChange} name='prenom' placeholder='Prénom'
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
                                <div className=' ml-5   sexe'>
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
                                <div className=' ml-9  '>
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
                {/* Educational Informations */}
                <div className='bg-white mx-10 rounded-md'>
                    <div className='flex flex-col '>
                        <div className='flex flex-col justify-between'>
                            <div className='ml-5 mt-2'>Educational Informations</div>
                            <div className='flex  w-full justify-between  '>

                                <div className='   ml-6 grade   '>
                                    <div className='  h-6 mt-3  texy-xs leading-8  '>Grade</div>

                                    <select
                                        className="my-2 py-2 pr-[50%] pl-[7%] text-[#8C8CA1] rounded border border-gray-300 focus:outline-none focus:border-gray-200"
                                        name="grade"
                                        value={values.grade}
                                        onChange={handleChange}

                                    >
                                        <option value="" disabled>Select grade</option>
                                        {/* Map through the fetched options and create option elements */}
                                        {gradeOptions.map(option => (
                                            <option key={option.id} value={option.id}>{option.nom}</option>
                                        ))}
                                    </select>

                                    <div className="mb-[0.125rem] block min-h-[1.5rem] pl-[1.5rem]">
                                        <input
                                            className="relative float-left -ml-[1.5rem] mr-[6px] mt-[0.15rem] h-[1.125rem] w-[1.125rem] appearance-none rounded-[0.25rem] border-[0.125rem] border-solid border-neutral-300 outline-none before:pointer-events-none before:absolute before:h-[0.875rem] before:w-[0.875rem] before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-[0px_0px_0px_13px_transparent] before:content-[''] checked:border-purple-900 checked:bg-purple-900 checked:before:opacity-[0.16] checked:after:absolute checked:after:-mt-px checked:after:ml-[0.25rem] checked:after:block checked:after:h-[0.8125rem] checked:after:w-[0.375rem] checked:after:rotate-45 checked:after:border-[0.125rem] checked:after:border-l-0 checked:after:border-t-0 checked:after:border-solid checked:after:border-white checked:after:bg-transparent checked:after:content-[''] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:shadow-none focus:transition-[border-color_0.2s] focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] focus:after:absolute focus:after:z-[1] focus:after:block focus:after:h-[0.875rem] focus:after:w-[0.875rem] focus:after:rounded-[0.125rem] focus:after:content-[''] checked:focus:before:scale-100 checked:focus:before:shadow-[0px_0px_0px_13px_#3b71ca] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:after:-mt-px checked:focus:after:ml-[0.25rem] checked:focus:after:h-[0.8125rem] checked:focus:after:w-[0.375rem] checked:focus:after:rotate-45 checked:focus:after:rounded-none checked:focus:after:border-[0.125rem] checked:focus:after:border-l-0 checked:focus:after:border-t-0 checked:focus:after:border-solid checked:focus:after:border-white checked:focus:after:bg-transparent dark:border-neutral-600 dark:checked:border-purple-900 dark:checked:bg-purple-900 dark:focus:before:shadow-[0px_0px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF]"
                                            type="checkbox"
                                            id="responsable"

                                            checked={values.responsable}
                                            onChange={handleChange}
                                            name="responsable"


                                        />

                                        <label
                                            className="inline-block pl-[0.15rem] hover:cursor-pointer"
                                            htmlFor="responsable">
                                            Enseignant Responsable
                                        </label>
                                    </div>
                                    <div className=''>

                                        <div className='all body flex flex-col justify-between '>
                                            <div className='   flex mt-[1.5rem]  mb-[3rem] '>

                                                <div className="mb-[0.125rem] block min-h-[1.5rem] pl-[1.5rem]  ">
                                                    <input
                                                        className="relative float-left -ml-[1.5rem] mr-1 mt-0.5 h-5 w-5  appearance-none rounded-full border-2 border-solid border-purple-900 before:pointer-events-none before:absolute before:h-4 before:w-4 before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-[0px_0px_0px_13px_transparent] before:content-[''] after:absolute after:z-[1] after:block after:h-4 after:w-4 after:rounded-full after:content-[''] checked:border-purple-900  checked:before:opacity-[0.16] checked:after:absolute checked:after:left-1/2 checked:after:top-1/2 checked:after:h-[0.625rem] checked:after:w-[0.625rem] checked:after:rounded-full checked:after:border-purple-900  checked:after:bg-purple-900  checked:after:content-[''] checked:after:[transform:translate(-50%,-50%)] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:shadow-none focus:outline-none focus:ring-0 focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:border-purple-900  checked:focus:before:scale-100 checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] dark:border-neutral-600 dark:checked:border-purple-900  dark:checked:after:border-purple-900  dark:checked:after:bg-purple-900  dark:focus:before:shadow-[0px_0px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:border-purple-900  dark:checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF]"
                                                        type="radio"
                                                        name="education"
                                                        id="1"
                                                        value='De école'
                                                        checked={values.education === 'De école'}

                                                        onChange={handleOptionChange}

                                                    />
                                                    <label
                                                        className="mt-px inline-block pl-[0.15rem] hover:cursor-pointer"
                                                        htmlFor="1"
                                                    >
                                                        De l’école
                                                    </label>
                                                </div>
                                                <div className="mb-[0.125rem] block min-h-[1.5rem] pl-[1.5rem] ml-[2rem]">
                                                    <input
                                                        className="relative float-left -ml-[1.5rem] mr-1 mt-0.5 h-5 w-5 appearance-none rounded-full border-2 border-solid border-purple-900 before:pointer-events-none before:absolute before:h-4 before:w-4 before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-[0px_0px_0px_13px_transparent] before:content-[''] after:absolute after:z-[1] after:block after:h-4 after:w-4 after:rounded-full after:content-[''] checked:border-purple-900 checked:before:opacity-[0.16] checked:after:absolute checked:after:left-1/2 checked:after:top-1/2 checked:after:h-[0.625rem] checked:after:w-[0.625rem] checked:after:rounded-full checked:after:border-purple-900 checked:after:bg-purple-900 checked:after:content-[''] checked:after:[transform:translate(-50%,-50%)] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:shadow-none focus:outline-none focus:ring-0 focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:border-purple-900 checked:focus:before:scale-100 checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] dark:border-neutral-600 <dark:checked:border-purple-900></dark:checked:border-purple-900> <dark:checked:after:border-purple-900></dark:checked:after:border-purple-900> dark:checked:after:bg-purple-900 dark:focus:before:shadow-[0px_0px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:border-purple-900 dark:checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF]"
                                                        type="radio"
                                                        name="education"
                                                        id="2"
                                                        value='hors ecole'
                                                        checked={values.education === 'hors ecole'}

                                                        onChange={handleOptionChange}
                                                    />
                                                    <label
                                                        className="mt-px inline-block pl-[0.15rem] hover:cursor-pointer"
                                                        htmlFor="2">
                                                        Hors l'ecole
                                                    </label>
                                                </div>






                                            </div>
                                            <div>


                                                {/* {selectedOption === 'De l"école' && (
    
 1

)} */}
                                                {selectedOption === 'hors ecole' && (


                                                    <div className='  flex flex-col -ml-[0.75rem] mb-[4rem] -mt-[1rem]'>

                                                        <div className='flex  '>
                                                            <div className=' flex flex-col     '>
                                                                <label className='ml-2' htmlFor="charge_actuel">Charge actuelle</label>
                                                                <div className='   my-2 p-1 flex border border-gray-200 rounded ml-2'>
                                                                    <input id='charge_actuel' name="charge_actuel" placeholder='numéro'
                                                                        className='p-1 w-full appearance-none outline-none  text-gray-800 ' value={values.charge_actuel}
                                                                        onChange={handleChange} />
                                                                </div>
                                                            </div>

                                                            <div className=' flex    flex-col  '>
                                                                <label className='ml-2' htmlFor="heure_sup_actuel">Heure sup actuelle</label>
                                                                <div className='  my-2 p-1 flex border border-gray-200 rounded ml-4'>
                                                                    <input id='heure_sup_actuel' name="heure_sup_actuel" placeholder='numéro' value={values.heurs_sup_actuel}
                                                                        onChange={handleChange}
                                                                        className='p-1 w-full appearance-none outline-none  text-gray-800 ' />
                                                                </div>
                                                            </div>
                                                        </div>

                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>



                                </div>
                            </div>
                        </div>

                    </div>

                </div>
                {/* Payment Informations */}
                <div className='bg-white m-10 rounded-md'>
                    <div className='flex flex-col'>
                        <div className='flex flex-col justify-between'>
                            <div className=' w-full  fles justify-center '>
                                <div className=' w-full  fles justify-center '>
                                    information payment
                                </div>
                                <div>
                                    {/* <Methodepayemant/> */}
                                    <div className='all body flex flex-col justify-between'>
                                        <div className=' w-full  flex mt-[1.5rem]  mb-[3rem] '>

                                            <div className="mb-[0.125rem] block min-h-[1.5rem] pl-[1.5rem]  ">
                                                <input
                                                    className="relative float-left -ml-[1.5rem] mr-1 mt-0.5 h-5 w-5  appearance-none rounded-full border-2 border-solid border-purple-900 before:pointer-events-none before:absolute before:h-4 before:w-4 before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-[0px_0px_0px_13px_transparent] before:content-[''] after:absolute after:z-[1] after:block after:h-4 after:w-4 after:rounded-full after:content-[''] checked:border-purple-900  checked:before:opacity-[0.16] checked:after:absolute checked:after:left-1/2 checked:after:top-1/2 checked:after:h-[0.625rem] checked:after:w-[0.625rem] checked:after:rounded-full checked:after:border-purple-900  checked:after:bg-purple-900  checked:after:content-[''] checked:after:[transform:translate(-50%,-50%)] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:shadow-none focus:outline-none focus:ring-0 focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:border-purple-900  checked:focus:before:scale-100 checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] dark:border-neutral-600 dark:checked:border-purple-900  dark:checked:after:border-purple-900  dark:checked:after:bg-purple-900  dark:focus:before:shadow-[0px_0px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:border-purple-900  dark:checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF]"
                                                    type="radio"
                                                    name="payment"
                                                    id="1"
                                                    value='poste'
                                                    checked={values.payment === 'poste'}
                                                    onChange={handleOptionChange}

                                                />
                                                <label
                                                    className="mt-px inline-block pl-[0.15rem] hover:cursor-pointer"
                                                    htmlFor="1"
                                                >
                                                    La poste algérienne
                                                </label>
                                            </div>
                                            <div className="mb-[0.125rem] block min-h-[1.5rem] pl-[1.5rem] ml-[2rem]">
                                                <input
                                                    className="relative float-left -ml-[1.5rem] mr-1 mt-0.5 h-5 w-5 appearance-none rounded-full border-2 border-solid border-purple-900 before:pointer-events-none before:absolute before:h-4 before:w-4 before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-[0px_0px_0px_13px_transparent] before:content-[''] after:absolute after:z-[1] after:block after:h-4 after:w-4 after:rounded-full after:content-[''] checked:border-purple-900 checked:before:opacity-[0.16] checked:after:absolute checked:after:left-1/2 checked:after:top-1/2 checked:after:h-[0.625rem] checked:after:w-[0.625rem] checked:after:rounded-full checked:after:border-purple-900 checked:after:bg-purple-900 checked:after:content-[''] checked:after:[transform:translate(-50%,-50%)] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:shadow-none focus:outline-none focus:ring-0 focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:border-purple-900 checked:focus:before:scale-100 checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] dark:border-neutral-600 <dark:checked:border-purple-900></dark:checked:border-purple-900> <dark:checked:after:border-purple-900></dark:checked:after:border-purple-900> dark:checked:after:bg-purple-900 dark:focus:before:shadow-[0px_0px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:border-purple-900 dark:checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF]"
                                                    type="radio"
                                                    name="payment"
                                                    id="2"
                                                    value='other'
                                                    checked={values.payment === 'other'}
                                                    onChange={handleOptionChange}
                                                />
                                                <label
                                                    className="mt-px inline-block pl-[0.15rem] hover:cursor-pointer"
                                                    htmlFor="2">
                                                    Other payment method
                                                </label>
                                            </div>






                                        </div>
                                        <div>


                                            {selectedOption === 'other' && (

                                                <div className='  flex flex-col mb-[4rem] -mt-[1rem]'>
                                                    <div>
                                                        <h1 className='text-[#8C8CA1] flex items-start'>More info</h1>
                                                        <hr className="border-t border-gray-300 my-6" />
                                                    </div>
                                                    <div className='flex '>
                                                        <div className=' flex    text-center items-center  '>
                                                            <label htmlFor="ccp">RIB</label>
                                                            <div className=' w-full  my-2 p-1 flex border border-gray-200 rounded ml-2'>
                                                                <input name="RIB" placeholder='RIB' value={values.RIB}
                                                                    onChange={handleChange}
                                                                    className='p-1 w-full appearance-none outline-none  text-gray-800' />
                                                            </div>
                                                        </div>


                                                    </div>

                                                </div>

                                            )}
                                            {selectedOption === 'poste' && (


                                                <div className='  flex flex-col mb-[4rem] -mt-[1rem]'>
                                                    <div>
                                                        <h1 className='text-[#8C8CA1] flex items-start'>More info</h1>
                                                        <hr className="border-t border-gray-300 my-6" />
                                                    </div>
                                                    <div className='flex '>
                                                        <div className=' flex  text-center items-center '>
                                                            <label htmlFor="ccp">CCP</label>
                                                            <div className=' my-2 p-1 flex border border-gray-200 rounded ml-2'>
                                                                <input name="ccp" placeholder='numéro' value={values.ccp}
                                                                    onChange={handleChange}
                                                                    className='py-1 px-10 appearance-none outline-none  text-gray-800' />
                                                            </div>
                                                        </div>

                                                        <div className='flex  text-center  items-center '>
                                                            <label htmlFor="cle">Clé</label>
                                                            <div className=' my-2 p-1 flex border border-gray-200 rounded ml-2'>
                                                                <input name="cle" placeholder='clé' value={values.cle}
                                                                    onChange={handleChange}
                                                                    className='w-12 py-1  appearance-none outline-none  text-gray-800' />
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <div className='flex justify-between mx-10 rounded-md bg-gray-600'>

                    <div>                        <button className='bg-white px-5 py-2 rounded-md'> Revenir au menu</button>
                    </div>
                    <div>
                        <button className='bg-white px-5 py-2 rounded-md' >  Enregistrer</button>
                    </div>
                </div> */}
                <div className='btns flex justify-between mx-10' style={{ marginTop: '20px' }}>

                    <Link to='/admin/enseignants/comptes' className='flex gap-3 text-[#7D64FF] font-medium text-lg  focus:outline-none'>
                        <img
                            src={PrecedentIcon}
                            alt='edit'
                            className='w-[33px] h-[33px]'
                        />
                        Précédent
                    </Link>

                    <button
                        className={`text-center text-white font-bold text-20px bg-[#7D64FF] rounded-[10px] w-[250px] h-[52px] px-4 focus:outline-none ${!isModified ? 'cursor-not-allowed opacity-50' : '' // Disable button if not modified
                            }`}
                        disabled={!isModified} // Disable button programmatically
                        onClick={() => console.log('Enregistrer')}
                    >
                        Enregistrer
                    </button>
                </div>

            </form>
        </div>

    )
}

export default Modifiercomptes