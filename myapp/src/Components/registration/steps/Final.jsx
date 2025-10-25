import React from 'react'
import check from '../../../images/check.svg'

function Final() {
  return (
    <div className=' conainer mb-[3rem] -mt-[3rem] md:mt-10'>
      <div className='flex flex-col items-center'>
        <div className='text-purple-900'>
      <img src={check} alt="checkedc:\Users\kasmi\Downloads\check.svg" />
        </div>
        <div className='mt-3 text-xl font-semibold '>Le compte a été bien ajouté</div>
<div className='text-xl  text-gray-300 text-center'>lien d’activation a ete envoye a votre email 
veuillez y acceder</div>
      </div>
    
    
 </div>
 
  )
}

export default Final