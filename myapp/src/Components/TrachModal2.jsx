import React from 'react';
import illustrationDel from '../assets/img/icons/illustration-delete.svg';

export default function TrashModal({ open, onClose, onConfirm, accountToDelete }) {
  return (
    <div 
      onClick={onClose}
      className={`fixed inset-0 flex justify-center items-center transition-colors  ${
        open ? 'visible bg-black/40' : 'invisible'
      }`}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className={`bg-black rounded-xl shadow p-6 transition-all w-[800px] h-[600px] ${
          open ? 'scale-100 opacity-100' : 'scale-125 opacity-0'
        }`}
      >
        <div className='main flex flex-col items-center text-center w-full gap-[40px] bg-red-500 h-[600px] -mt-[1.5rem]'>
          <img
            src={illustrationDel}
            alt='Illustration'
            className='mx-auto text-blue-600 w-[394px] h-[394px]'
          />

          <div className='texts mx-auto my-4'>
            <h3 className='text-[#333333] text-[24px] font-black'>Confirmer la suppression</h3>
            <p className='text-[#666666] text-[20px] font-medium'>
              Vous êtes sûr de supprimer le compte {accountToDelete?.name} ?
            </p>
          </div>

          <div className='btns flex justify-center gap-[20px] pb-10'>
            <button
              className='w-[180px] h-[59px] border-2 border-[#7D64FF] rounded-[10px] text-[20px] text-[#7D64FF]'
              onClick={onClose}
            >
              Annuler
            </button>

            <button
              className='w-[180px] h-[59px] bg-[#7D64FF] rounded-[10px] text-[20px] font-medium text-white'
              onClick={onConfirm}
            >
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
