import React from 'react'
import Methodepayemant from '../../registration/Methodepayemant'

function Payemant() {
  return (
    <div className='flex flex-col'>
    <div className='flex flex-col justify-between'>
    <div className=' w-full  fles justify-center items-center text-center'>
    <div className=' w-full  fles justify-center items-center text-center'>
        <h1 className='font-bold'>Méthode de payment</h1>
        <p className='text-[#8C8CA1] font-medium'>Veuillez saisir les informations de payment</p>
     </div>
     <div>
        <Methodepayemant/>
     </div>
        </div>
        </div>
     </div>
  )
}

export default Payemant