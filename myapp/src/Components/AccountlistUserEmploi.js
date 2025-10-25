
//hedaaaa code nichan

import React, { useContext } from 'react';

//import context 
import { AccountContext } from './AccountContext';

//import components
 import Account from './AccountEmploi';

//import link
import { Link} from 'react-router-dom';

//import icons 
// import { } from 'react-icons/im';

export const AccountListUsers = ({ onSupprimerClick }) => {
  const { accounts, loading } = useContext(AccountContext);
  console.log(accounts);

  return (
    <section className='mb-20 mx-2 mt-5'>
      <div className="container mx-auto ">
        <div className=' grid md:grid-cols-2 lg:grid-cols-3 gap-2'>
          {accounts.map((account, index) => {
            return <Account
            account={account}
            onSupprimerClick={onSupprimerClick}
             />
             
            // <Link 
            //to moodify interface
            // </Link>    
                
          })}
        </div>
      </div>

    </section >
  )
}


export default AccountListUsers;