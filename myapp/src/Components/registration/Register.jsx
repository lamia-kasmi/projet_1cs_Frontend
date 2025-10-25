// appv2
import React from 'react'

import { useState } from 'react';
import Stepper from './Stepper';
import StepperControl from './StepperControle';
import Account from './steps/Account';
import Final from './steps/Final';
import Eduacation from './steps/Eduacation'
import { StepperContext } from '../../contexts/StepperContext';
import axiosInstance from '../../axios';

import Payemant from './steps/Payement';
import Activation from './steps/Activation';
import CloseIcon from "./CloseIcon";


function Register({closeModal}) {
  const [currentStep, setCurrentStep] = useState(1);
  const [userData, setUserData] = useState('');
  const [finalData, setFinaldata] = useState([]);
  const [isVisible, setIsVisible] = useState(true);
  const [croppedImage, setCroppedImage] = useState(null); // State to store cropped image data



  const steps = [
    "Info Générales",
    "Educ Info",
    "Payment Info",
    "Activation",
    "final"


  ];
  const displaySteps = (step) => {
    switch (step) {
      case 1: return <Account />
      case 2: return <Eduacation />
      case 3: return <Payemant />
      case 4: return <Activation />
      case 5: return <Final />

      default: return null;
    }
  }


  //submidata:::::::
  const handleSubmit = async (e) => {
    if (e) {
      e.preventDefault();
    }
    const formData = new FormData();

    Object.keys(userData).forEach(key => {
      if (key === 'Photo_profil' && userData[key]) {
        formData.append(key, userData[key], userData[key].name);
      } else {
        formData.append(key, userData[key]);
      }
    });

    try {
      const response = await axiosInstance.post('inscription/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log("Données envoyées avec succès au backend :", response.data);
      if (response.data.status === 200) {
        setCurrentStep(prev => prev + 1);
      } else {
        console.log("Error: Unexpected response status from the backend:", response.data.status);
      }
    } catch (error) {
      console.log("Error sending data to the backend:", error);
    }
  };


  //click::::::
  const handleClick = (direction, e) => {
    if (e) {
      e.preventDefault();
    }

    let newStep = currentStep;

    if (direction === "Continuer") {
      newStep++;
    } else if (direction === "confirm") {
      handleSubmit(e);
      return;
    } else {
      newStep--;
    }

    newStep > 0 && newStep <= steps.length && setCurrentStep(newStep);
  };
  // const handleClick = (direction, e) => {


  //   if (e) {
  //     e.preventDefault();
  //   }
  //   console.log(direction);
  //   console.log(userData)
  //   let newStep = currentStep;
  //   console.log(currentStep)
  //   if (direction === "Continuer") {
  //     newStep++;
  //   } else if (direction === "confirm") {
  //     axiosInstance.post('inscription/', { ...userData })
  //       .then((response) => {
  //         console.log("Données envoyées avec succès au backend :", response.data);
  //         // Check if the response status is 200
  //         if (response.data.status === 200) {
  //           // If status is 200, increment the step
  //           newStep++;
  //         } else {
  //           // If status is not 200, handle the error
  //           // You can customize this part based on your error handling logic
  //           console.log("Error: Unexpected response status from the backend:", response.data.status);
  //         }
  //       })
  //       .catch((error) => {
  //         // Handle errors from the Axios request
  //         console.log("Error sending data to the backend:", error);
  //       });
  //   } else {
  //     newStep--;
  //   }
  //   // if (direction === "Continuer") {
  //   //   newStep++;
  //   // } else if (direction === "confirm") {
  //   //   axiosInstance.post('inscription/', {
  //   //     ...userData

  //   //   })
  //   //     .then((response) => {
  //   //       // Gérer la réponse du backend si nécessaire
  //   //       console.log("Données envoyées avec succès au backend :", response.data);
  //   //     })
  //   //     .catch((error) => {
  //   //       // Gérer les erreurs d'envoi au backend si nécessaire
  //   //       console.error("Erreur lors de l'envoi des données au backend :", error);
  //   //     });
  //   //   newStep++;

  //   // } else {
  //   //   newStep--;
  //   // }
  //   newStep > 0 && newStep <= steps.length && setCurrentStep(newStep);

  // };
  const handleClickk = () => {
    setIsVisible(false);
     // Hide the component when the button is clicked
    
  
  }

  return (
    isVisible && (
      <div
        className="relative z-10  "
        aria-labelledby="crop-image-dialog"
        role="dialog"
        aria-modal="true">

        <div className="fixed inset-0 bg-white bg-opacity-20 transition-all backdrop-blur-sm"></div>
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto ">
          <div className="flex min-h-full justify-center px-2 py-12 text-center "></div>

          <div className='  relative md:w-[800px] mx-auto shadow-xl rounded-2xl pb-2 flex flex-col   mt-[-40rem] bg-white'>
            <div className=' '>
              <div className='px-5 py-4 '> 

                <button type='button'
                 className='rounded-md p-1 inline-flex  items-center  text-gray-400 hover:bg-purple-900 focus:outline-none absolute top-2 right-2'
                  // onClick={handleClickk}
                  // onClick={closeModal}
                  onClick={closeModal}
                >
                  <span className="sr-only">Close menu</span>
                  <CloseIcon />

                </button>


              </div>
            </div>
            <div className=' mt-[3rem] mx-[15%] '>

              <div className=' container horizontal '>
                <Stepper
                  steps={steps}
                  currentStep={currentStep}
                />
                <div className='p-2 '>

                  <StepperContext.Provider value={{
                    userData,
                    setUserData,
                    finalData,
                    setFinaldata


                  }} >
                    {displaySteps(currentStep)}
                  </StepperContext.Provider>


                </div>
              </div>

              {/* navigation control */}
              {currentStep !== steps.length + 1 &&
                <StepperControl
                  handleClick={handleClick}
                  currentStep={currentStep}
                  steps={steps}
                />
              }
            </div>
          </div>


        </div>
      </div>


    )
  );
}

export default Register