import React, { useContext } from 'react';

//import context 
import { AccountContext } from './AccountContext';

//import components
import Account from './AccountPaie';

//import link
import { Link} from 'react-router-dom';

//import icons 
// import { } from 'react-icons/im';

export const AccountListPaie = () => {
  const { accounts, loading } = useContext(AccountContext);
  console.log(accounts);
  const Photo_profile = 'https://res.cloudinary.com/dkzq7dhey/image/upload/v1717666344/zmj9cijnc7txbetwp9qn';


  return (
    <section className='mb-20'>
      <div className="container mx-auto">
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-3'>
          {accounts.map((account, index) => {
            return <Link to ={ `/admin/enseignants/paiement/${account.id}`} key = {index}>
              <Account account={account} 
              Photo_profile={Photo_profile}/>
            </Link>        
          })}
        </div>
      </div>

    </section >
  )
}


export default AccountListPaie;