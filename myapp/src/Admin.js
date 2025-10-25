import React, { useState, useContext } from 'react';
import AccountListUsers from './Components/AccountListUsers';
import TrashModal from './Components/TrashModal';
import UsersCardsHeader from './Components/UsersCardsHeader'; 
import { AccountContext } from './Components/AccountContext'; 
import AdminCardsHeader from './Components/AdminCardsHeader';
import AccountListAdmins from './Components/AccountListAdmins';
import axiosInstance from './axios';
import { useEffect } from 'react';



function Admin() {
  const [isTrashOpen, setIsTrashOpen] = useState(false);
  const [accountToDelete, setAccountToDelete] = useState(null);

  //const { accounts } = useContext(AccountContext); // Accessing the account data from context
  const { accountsAdmins,setAccountsAdmins} = useContext(AccountContext);
  // console.log("setAccounts function:", setAccounts);
  //const [accounts, setAccounts] = useState([]);
  const openTrash = (account) => {
    setAccountToDelete(account);
    setIsTrashOpen(true);
  };

  const closeTrash = () => {
    setAccountToDelete(null);
    setIsTrashOpen(false);
  };

  // const handleDeleteAccount = () => {
  //   console.log(`Deleting account: ${accountToDelete.name}`);
  //   closeTrash();
  // };
  const handleDeleteAccount = () => {
    console.log(accountToDelete)

    console.log(`Deleting account: ${accountToDelete}`);
    console.log('deletaccount',accountToDelete)
    axiosInstance.delete(`admin/${accountToDelete}`)
      .then(response => {
        console.log('User deleted successfully.');
        console.log(response.data)
        // Mettre à jour l'état des utilisateurs ou recharger la page si nécessaire
        setAccountsAdmins(prevAccounts => prevAccounts.filter(account => account.id !== accountToDelete));


      })
      .catch(error => {
        console.error('Error deleting user:', error);
        // Gérer les erreurs de suppression
      });
    closeTrash();
  };
  return (
    <div>
      {/* Adding the UsersCardsHeader with total count */}
      <AdminCardsHeader totalUsers={accountsAdmins.length} />

      {/* Render AccountListUsers with delete handler */}
      <AccountListAdmins onSupprimerClick={openTrash} accountsAdmins={accountsAdmins}/> 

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

export default Admin;