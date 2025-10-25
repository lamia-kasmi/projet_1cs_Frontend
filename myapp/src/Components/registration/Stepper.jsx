import React, { useEffect, useRef, useState } from "react"


const Stepper=({steps,currentStep}) => {
   // const [showLastStep, setShowLastStep] = useState(false);
    const[newStep,setNewStep]=useState([]);
    const stepRef = useRef();
    const updateStep =(stepNumber,steps)=>{
        const newSteps=[...steps]
        let count=0;
        while(count < newSteps.length){
            //current step 
            if(count===stepNumber){
                newSteps[count]={
                    ...newSteps[count],
                    highlighted:true,
                    selected:true,
                    //  completed:false,
                     completed:true,
                }
                count++;
            }
            //step completed
            else if (count <= stepNumber){
                newSteps[count]={
                    ...newSteps[count],
                    highlighted:false,
                    selected:true,
                    completed:true,
                }
                count++;

            }
            //step pending 
            else{
                newSteps[count]={
                    ...newSteps[count],
                    highlighted:false,
                    selected:false,
                    completed:false,
                }
                count++;

            }

        }
        return newSteps;

    };
    useEffect(()=>{

        // if (steps === 5) {
        //     const timer = setTimeout(() => {
        //         setShowLastStep(true);
        //     }, 2000);

        //     return () => {
        //         clearTimeout(timer); // Nettoyer le timer si le composant est démonté avant le délai
        //     };
        // }
        //create object 
        const stepsState =steps.map((step,index)=>
        Object.assign({},{
           description: step,
           completed : false,
           highlighted: index === 0 ? true :false,
           selected: index === 0 ?true:false,
        })
        );
        stepRef.current=stepsState;
        const current = updateStep(currentStep -1,stepRef.current);
        setNewStep(current);
    },[steps,currentStep]);

    const displaySteps=newStep.map((step,index)=>{
        return (
         <div key={index} className={index !== newStep.length -1 ? 'w-full flex items-center' :'flex items-center'}>
        <div className='relative flex flex-col items-center text-purple-900'>
            
            <div className={ `rounded-full  transition duration-500 ease-in-out border-2  h-5 w-5 flex items-center justify-center ${ step.selected ? " bg-purple-900 border-purple-900  text-white font-bold border " :" border-gray-400 "}` }>
                {/* display number */}
            {step.completed ?(
                <span className="text-white font-bold text-xs  ">&#10003;</span>
            ):(true)}
            </div>
            <div className={`absolute text-center mt-[-25px] w-32 text-xs font-medium  ${step.highlighted ? "text-purple-900":"text-gray-400"} `}>
                {/* display description */}
                {step.description}
            </div> 
            </div>
            <div className={`flex-auto border-t-2 transition duration-500 ease-in-out ${step.completed ?"border-purple-900":""} `}>
                 {/* display line  */}
             </div>
            </div>
        );
    });
        
        
  return (
 
 <div className=' mx-4 p-4 flex justify-between items-center'>
{displaySteps}
    </div>
  )
}

export default Stepper