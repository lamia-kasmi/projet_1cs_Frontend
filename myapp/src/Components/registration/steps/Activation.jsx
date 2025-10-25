import React from 'react'
import { useContext } from 'react'
import { StepperContext } from '../../../contexts/StepperContext'

function Activation() {
    const {userData,setUserData}=useContext(StepperContext);
   
    const handleChanges = (e) => {
        const { name, value } = e.target;
        setUserData(prev => {
            console.log({...prev, [name]: value}); // Log updated state
            return {...prev, [name]: value};
        });
    };
  return (
    <div className='flex flex-col'>
        <div className='flex flex-col justify-between '  >
        <div className=' w-full  fles justify-center items-center text-center'>
        <h1 className='font-bold'>Activation du compte</h1>
        <p className='text-[#8C8CA1] font-medium'>lien d’activation envoyé au enseignant avec succés</p>
     </div>
     <div className='  flex flex-col items-center mb-[3rem]'>
     <div className=' mx-2 w-[50%]  Email'>
    <div className='  h-6 mt-3  text-2xs leading-8  '>Email</div>
    <div className='bg-white my-2 p-1 flex border border-gray-200 rounded'>
        <input onChange={handleChanges} name="email" value={userData["email"] || "" } placeholder='Email'
        className='p-1  appearance-none outline-none  text-gray-800' />
    </div>
    </div>
 <div className=' mx-2 w-[50%] mot de pase'>
    <div className='  h-6 mt-3  texy-xs leading-8  '>Mot de passe</div>
    <div className='bg-white my-2 p-1 flex border border-gray-200 rounded'>
        <input onChange={handleChanges} name="password" value={userData["password"] || "" } placeholder='Mot de passe'
        className='p-1  appearance-none outline-none  text-gray-800' />
    </div>
 </div>


     </div>

        </div>
    </div>
  )
}

export default Activation