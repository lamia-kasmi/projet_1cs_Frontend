import React, { useState, useContext } from 'react';
import AccountListUsers from './Components/AccountListUsers';
import TrashModal from './Components/TrashModal';
import UsersCardsHeader from './Components/UsersCardsHeader'; 
import { AccountContext } from './Components/AccountContext'; 
import Emploiheadercard from './Components/Emploiheadercard';
import AccountListUserEmploi from './Components/AccountlistUserEmploi';



function Emploi() {
  const [isTrashOpen, setIsTrashOpen] = useState(false);
  const [accountToDelete, setAccountToDelete] = useState(null);

  //const { accounts } = useContext(AccountContext); // Accessing the account data from context
  const { accounts} = useContext(AccountContext);
  // console.log("setAccounts function:", setAccounts);

  const openTrash = (account) => {
    setAccountToDelete(account);
    setIsTrashOpen(true);
  };

  const closeTrash = () => {
    setAccountToDelete(null);
    setIsTrashOpen(false);
  };

  const handleDeleteAccount = () => {
    console.log(`Deleting account: ${accountToDelete.name}`);
    closeTrash();
  };

  return (
    <div >
      {/* Adding the UsersCardsHeader with total count */}
      <Emploiheadercard totalUsers={accounts.length} />

      {/* Render AccountListUsers with delete handler */}
      <AccountListUserEmploi onSupprimerClick={openTrash} /> 

      {/* Trash modal for delete confirmation */}
      <TrashModal
        open={isTrashOpen}
        onClose={closeTrash}
        onConfirm={handleDeleteAccount}
        accountToDelete={accountToDelete}
      /> 



    </div>
  );
}

export default Emploi;