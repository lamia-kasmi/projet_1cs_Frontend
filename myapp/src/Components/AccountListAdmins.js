
//hedaaaa code nichan

import React, { useContext } from 'react';

//import context 
import { AccountContext } from './AccountContext';

//import components
 import Account from './AccountAdmin';

//import link
import { Link} from 'react-router-dom';

//import icons 
// import { } from 'react-icons/im';
export const AccountListAdmins = ({ onSupprimerClick }) => {
  const { accountsAdmins, loading } = useContext(AccountContext);
  console.log(accountsAdmins);
  const Photo_profile = 'https://res.cloudinary.com/dkzq7dhey/image/upload/v1717666344/zmj9cijnc7txbetwp9qn';


  return (
    <section className='mb-20 mx-2 mt-5'>
      <div className="container mx-auto ">
        <div className=' grid md:grid-cols-2 lg:grid-cols-3 gap-2'>
          {accountsAdmins.map((account, index) => {
            return <Account
            key={account.id || index}
            account={account}
            Photo_profile={Photo_profile}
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


export default AccountListAdmins;