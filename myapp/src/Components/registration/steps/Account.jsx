
import React from 'react'
import { useContext } from 'react'
import { StepperContext } from '../../../contexts/StepperContext'
import SelectData from '../../registration/SelectData'
import { useState } from 'react'

function Account() {
    const { userData, setUserData } = useContext(StepperContext);
  const [errors, setErrors] = useState({});

  const handleChanges = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: value }));

    // Validation logic
    let newErrors = { ...errors };

    // Validation for nom and prenom
    if (name === 'nom' || name === 'prenom') {
      if (!value.trim()) {
        newErrors[name] = `Veuillez saisir ${name}`;
      } else {
        delete newErrors[name];
      }
    }

    // Validation for numero_telephone
    if (name === 'numero_telephone') {
      const phoneRegex = /^(06|07|05)\d{8}$/;
      if (!phoneRegex.test(value)) {
        newErrors[name] = 'Le numéro doit commencer par 06, 07 ou 05 et contenir 10 chiffres';
      } else {
        delete newErrors[name];
      }
    }

    // Validation for sexe
    if (name === 'sexe' && !value) {
      newErrors[name] = 'Veuillez sélectionner le sexe';
    } else if (name === 'sexe') {
      delete newErrors[name];
    }

    setErrors(newErrors);
  };

  
  return (
    <div className='flex flex-col'>
        
     <div className='flex flex-col justify-between ' >
     <div className=' w-full  fles justify-center items-center text-center'>
        <h1 className='font-bold'>Informations Générales</h1>
        <p className='text-[#8C8CA1] font-medium'>Veuillez saisir les informations basics de votre enseignants</p>
     </div>
     <div className='  flex '>
   <div className='w-full mx-2 Nom '>
    <div className='  h-6 mt-3  texy-xs leading-8  '>Nom</div>
    <div className='bg-white my-2 p-1 flex border border-gray-200 rounded'>
        <input onChange={handleChanges} name="nom" value={userData["nom"] || "" } placeholder='Nom'
        className='p-1 px-2 appearance-none outline-none  text-gray-800' />
    </div>
    {errors.nom && <p className="text-red-500 text-sm font-medium  mt-2">{errors.nom}</p>}

 </div>
 <div className='w-full mx-2  prénom'>
    <div className='  h-6 mt-3  texy-xs leading-8  '>Prénom</div>
    <div className='bg-white my-2 p-1 flex border border-gray-200 rounded'>
        <input onChange={handleChanges} name="prenom" value={userData["prenom"] || "" } placeholder='Prénom'
        className='p-1 px-2 appearance-none outline-none  text-gray-800' />
    </div>
            {errors.prenom && <p className="text-red-500 text-sm font-medium  mt-2">{errors.prenom}</p>}

 </div>

     </div>
     <div className=' flex '>
   <div className=' mx-2 date de naissance  '>
    <div className='  h-6 mt-2  text-2xs leading-8  '>Date de naissance</div>
    
   
    <div className="flex">
    <SelectData></SelectData>
     
   
    </div>
 </div>
 <div className=' mx-2   sexe'>
    <div className='  h-6 mt-2  text-2xs leading-8  '>Sexe</div>
    <div className='sexe'>
    <select className="px-4 py-2 mt-2 text-[#8C8CA1] rounded border border-gray-300 focus:outline-none focus:border-gray-300 " name="sexe" onChange={handleChanges} value={userData["sexe"] || ""}>
                                <option value=""  disabled> Sexe</option>
                                <option value="Femme">Femme</option>
                                <option value="Homme">Homme</option>
                            </select>
        
    </div>
            {errors.sexe && <p className="text-red-500 text-sm font-medium  mt-2">{errors.sexe}</p>}

 </div>

     </div>
     <div className=' flex'>

 <div className=' mx-5  telephone '>
    <div className='  h-6 mt-3  text-2xs leading-8  '>Numéro de téléphone</div>
    <div className=' my-2 p-1 flex border border-gray-200 rounded  items-center  '>
        <span className='text-[#8C8CA1] '>+213</span>
        <input onChange={handleChanges} name="numero_telephone" value={userData["numero_telephone"] || "" } placeholder='Numéro de téléphone'
        className='p-1  px-1 appearance-none outline-none  text-gray-800' />
    </div>
            {errors.numero_telephone && <p className="text-red-500 text-sm font-medium  mt-2">{errors.numero_telephone}</p>}

 </div>
     </div>
     
     </div>
       
    </div>
  )
}

export default Account