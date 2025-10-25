
//hedaaaa code nichan

import React, { useContext } from 'react';

//import context 
import { AccountContext } from './AccountContext';

//import components
 import Account from './AccountUsers';

//import link
import { Link} from 'react-router-dom';

//import icons 
// import { } from 'react-icons/im';

export const AccountListUsers = ({ onSupprimerClick }) => {
  const { accounts, loading } = useContext(AccountContext);
  //console.log('acounts',accounts);
 
  const Photo_profile = 'https://res.cloudinary.com/dkzq7dhey/image/upload/v1717666344/zmj9cijnc7txbetwp9qn';
  
  //console.log('Photo profile in ParentComponent:', Photo_profile);
  return (
    <section className='mb-20 mx-2 mt-5'>
      <div className="container mx-auto  ">
        <div className=' grid md:grid-cols-2 lg:grid-cols-3 gap-2'>
          {accounts.map((account, index) => {
            return <Account
            account={account}
            Photo_profile={Photo_profile}
            onSupprimerClick={onSupprimerClick}
             />
             
              
                
          })}
        </div>
      </div>

    </section >
  )
}


export default AccountListUsers;