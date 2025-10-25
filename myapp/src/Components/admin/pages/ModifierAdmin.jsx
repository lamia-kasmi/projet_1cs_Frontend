import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axiosInstance from '../../../axios';
import PrecedentIcon from '../../../assets/img/icons/precedent.svg'
import { Link } from 'react-router-dom';


function ModifierAdmin() {
   
    const [isModified, setIsModified] = useState(false);

    useEffect(() => {
        axiosInstance.get('users/' + id).then(res => {
            const UserData = res.data
            setValues({ ...values, ...UserData })
        }
        ).catch(err => console.log(err))
       
    }, []);
    const navigate = useNavigate()
    const handleSubmit = (e) => {
        setIsModified(true);

        e.preventDefault();
        axiosInstance.put('admin/' + id, values).then(res => {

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

    })
    const handleChange = (e) => {
        const { name, value } = e.target;
        setIsModified(true);
        // Update the state with the new value of the field

        setValues({ ...values, [name]: value });
    }
    useEffect(() => {
        axiosInstance.get('admin/' + id).then(res => {
            const userData = res.data
            setValues({ ...values, ...userData })
        }
        ).catch(err => console.log(err))

    }, [])

   
    return (
        <div className=' h-[150vh] w-full bg-[#ECF1F4]'>

            <form onSubmit={handleSubmit} className='flex flex-col justify-between '>
                {/* information generale */}
                <div className='bg-white m-10 rounded-md' >
                    <div className='ml-5 mt-2 text-center font-semibold'>information generale</div>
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
                    <div className='btns flex justify-between mx-10 ' style={{ marginTop: '10rem' }}>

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

                </div>


                {/* <div className='flex justify-between mx-10 rounded-md bg-gray-600'>

                    <div>                        <button className='bg-white px-5 py-2 rounded-md'> Revenir au menu</button>
                    </div>
                    <div>
                        <button className='bg-white px-5 py-2 rounded-md' >  Enregistrer</button>
                    </div>
                </div> */}

            </form>
        </div>

    )
}

export default ModifierAdmin