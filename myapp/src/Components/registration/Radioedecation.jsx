import React, { useState } from 'react'
import { useContext } from 'react'
import { StepperContext } from '../../contexts/StepperContext'
function Radioeduecation() {
    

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
<div className='all body flex flex-col justify-between '>
<div className='   flex mt-[1.5rem]  mb-[3rem] '>

<div className="mb-[0.125rem] block min-h-[1.5rem] pl-[1.5rem]  ">
    <input
      className="relative float-left -ml-[1.5rem] mr-1 mt-0.5 h-5 w-5  appearance-none rounded-full border-2 border-solid border-purple-900 before:pointer-events-none before:absolute before:h-4 before:w-4 before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-[0px_0px_0px_13px_transparent] before:content-[''] after:absolute after:z-[1] after:block after:h-4 after:w-4 after:rounded-full after:content-[''] checked:border-purple-900  checked:before:opacity-[0.16] checked:after:absolute checked:after:left-1/2 checked:after:top-1/2 checked:after:h-[0.625rem] checked:after:w-[0.625rem] checked:after:rounded-full checked:after:border-purple-900  checked:after:bg-purple-900  checked:after:content-[''] checked:after:[transform:translate(-50%,-50%)] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:shadow-none focus:outline-none focus:ring-0 focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:border-purple-900  checked:focus:before:scale-100 checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] dark:border-neutral-600 dark:checked:border-purple-900  dark:checked:after:border-purple-900  dark:checked:after:bg-purple-900  dark:focus:before:shadow-[0px_0px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:border-purple-900  dark:checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF]"
      type="radio"
      name="education"
      id="1"
      value='De école'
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
 
   
 <div className='  flex flex-col mb-[4rem] -mt-[1rem]'>
 
<div className='flex justify-between '>
 <div className=' flex flex-col  w-full   '>
     <label className='ml-2' htmlFor="charge_actuel">Charge actuelle</label>
     <div className=' w-full  my-2 p-1 flex border border-gray-200 rounded ml-2'>
     <input onChange={handleChanges} id='charge_actuel' name="charge_actuel" value={userData["charge_actuel"] || "" } placeholder='numéro'
 className='p-1 w-full appearance-none outline-none  text-gray-800 ' />
     </div> 
 </div>

 <div className=' flex   w-full flex-col  '>
     <label   className='ml-2'  htmlFor="heure_sup_actuel">Heure sup actuelle</label>
     <div className=' w-full  my-2 p-1 flex border border-gray-200 rounded ml-4'>
     <input onChange={handleChanges} id='heure_sup_actuel' name="heure_sup_actuel" value={userData["heure_sup_actuel"] || "" } placeholder='numéro'
 className='p-1 w-full appearance-none outline-none  text-gray-800 ' />
     </div> 
 </div>
 </div>

</div>
)}
</div>
</div>

)
}


export default Radioeduecation