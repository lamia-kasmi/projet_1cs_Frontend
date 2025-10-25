import React from 'react'


const StepperControl=({handleClick,currentStep,steps})=> {
  return (
    <div className='container flex justify-between mt-4 mb-8 '>

{/* backbutton */}
{/* <div className='rounded-full  transition duration-500 ease-in-out border-2  h-5 w-5 flex items-center justify-center'>
    
</div> */}

<button  onClick={()=>handleClick()} className={`bg-white text-purple-900    font-semibold cursor-pointer   ${currentStep===1 ? " opacity-50 cursor-not-allowed" :""} ${currentStep === 5 ? "hidden" : ""}`}> 

<span className='mr-[0.5rem]'>&#11164;</span>précédent
</button >
{/* next button */}
<button onClick={()=>handleClick(currentStep === steps.length -1  ? "confirm" : "Continuer")}   className={`bg-purple-900 text-white  py-2 px-10 rounded-xl font-semibold cursor-pointer border-2 ${currentStep === 5 ? "hidden" : ""} `} > 
{currentStep === steps.length -1 ? "confirm":"Continuer"}
</button>
{/* closebutton */}
           
    </div>
  )
}

export default StepperControl