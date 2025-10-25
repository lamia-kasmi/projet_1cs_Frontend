import React , { useState } from 'react'

import { useContext } from 'react'
import { StepperContext } from '../../contexts/StepperContext'
function Methodepayemant() {
    const [selectedOption, setSelectedOption] = useState(null);
    const {userData,setUserData}=useContext(StepperContext);
       
    const handleOptionChange = (e) => {
        setSelectedOption(e.target.value);
        const { name, value } = e.target;
        setUserData(prev => {
            console.log({...prev, [name]: value}); // Log updated state
            return {...prev, [name]: value};
        });
      
      };

      const handleChanges = (e) => {
        const { name, value } = e.target;
        setUserData(prev => {
            console.log({...prev, [name]: value}); // Log updated state
            return {...prev, [name]: value};
        });
    };
  return (
    <div className='all body flex flex-col justify-between'>
    <div className=' w-full  flex mt-[1.5rem]  mb-[3rem] '>
    
    <div className="mb-[0.125rem] block min-h-[1.5rem] pl-[1.5rem]  ">
        <input
          className="relative float-left -ml-[1.5rem] mr-1 mt-0.5 h-5 w-5  appearance-none rounded-full border-2 border-solid border-purple-900 before:pointer-events-none before:absolute before:h-4 before:w-4 before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-[0px_0px_0px_13px_transparent] before:content-[''] after:absolute after:z-[1] after:block after:h-4 after:w-4 after:rounded-full after:content-[''] checked:border-purple-900  checked:before:opacity-[0.16] checked:after:absolute checked:after:left-1/2 checked:after:top-1/2 checked:after:h-[0.625rem] checked:after:w-[0.625rem] checked:after:rounded-full checked:after:border-purple-900  checked:after:bg-purple-900  checked:after:content-[''] checked:after:[transform:translate(-50%,-50%)] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:shadow-none focus:outline-none focus:ring-0 focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:border-purple-900  checked:focus:before:scale-100 checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] dark:border-neutral-600 dark:checked:border-purple-900  dark:checked:after:border-purple-900  dark:checked:after:bg-purple-900  dark:focus:before:shadow-[0px_0px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:border-purple-900  dark:checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF]"
          type="radio"
          name="payment"
          id="1"
          value='poste'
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
     <div className='flex justify-between'>
      <div className=' flex   w-full text-center items-center  '>
          <label htmlFor="ccp">RIB</label>
          <div className=' w-full  my-2 p-1 flex border border-gray-200 rounded ml-2'>
          <input onChange={handleChanges} name="RIB" value={userData["RIB"] || "" } placeholder='RIB'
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
       <div className='flex justify-between'>
        <div className=' flex  text-center items-center '>
            <label htmlFor="ccp">CCP</label>
            <div className=' my-2 p-1 flex border border-gray-200 rounded ml-2'>
            <input onChange={handleChanges} name="ccp" value={userData["ccp"] || "" } placeholder='numéro'
        className='py-1 px-10 appearance-none outline-none  text-gray-800' />
            </div> 
        </div>
       
        <div className='flex  text-center  items-center '>
            <label htmlFor="cle">Clé</label>
            <div className=' my-2 p-1 flex border border-gray-200 rounded ml-2'>
            <input onChange={handleChanges} name="cle" value={userData["cle"] || "" } placeholder='clé'
            className='w-12 py-1  appearance-none outline-none  text-gray-800' />
            </div>
        </div>
        </div>

     </div>
    )}
  </div>
  </div>

  )
}

export default Methodepayemant