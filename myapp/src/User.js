import React, { useState, useContext } from 'react';
import AccountListUsers from './Components/AccountListUsers';
import TrashModal from './Components/TrashModal';
import UsersCardsHeader from './Components/UsersCardsHeader'; 
import { AccountContext } from './Components/AccountContext'; 
import axiosInstance from './axios';
import { useEffect } from 'react';



function User() {
  const [isTrashOpen, setIsTrashOpen] = useState(false);
  const [accountToDelete, setAccountToDelete] = useState(null);
 // const { accounts, setAccounts } = useContext(AccountContext); // Assuming you have a way to update accounts directly


  //const { accounts } = useContext(AccountContext); // Accessing the account data from context
  const { accounts,setAccounts} = useContext(AccountContext);
  // console.log("setAccounts function:", setAccounts);
  // const [accounts, setAccounts] = useState([]);

  // useEffect(() => {
  //   // Fetch the list of accounts when the component mounts
  //   axiosInstance.get('users/')
  //     .then(response => {
  //       setAccounts(response.data);
  //     })
  //     .catch(error => {
  //       console.error('Error fetching accounts:', error);
  //     });
  // }, []);

  const openTrash = (account) => {
    setAccountToDelete(account);
    setIsTrashOpen(true);
  };

  const closeTrash = () => {
    setAccountToDelete(null);
    setIsTrashOpen(false);
  };
  //const [users, setUsers] = useState([]); // State to store the list of users

  // Fetch users when the component mounts
  // useEffect(() => {
  //   axiosInstance.get('users/')
  //     .then(response => {
  //       setUsers(response.data); // Set the list of users retrieved from the backend
  //     })
  //     .catch(error => {
  //       console.error('Error fetching users:', error);
  //     });
  // }, []); // Empty dependency array to fetch users only once when the component mounts

  // const handleDeleteAccount = () => {
  //   console.log(`Deleting account: ${accountToDelete.name}`);
  //   closeTrash();
  // };
  const handleDeleteAccount = () => {
    console.log(accountToDelete)

    console.log(`Deleting account: ${accountToDelete}`);
    console.log('deletaccount',accountToDelete)
    axiosInstance.delete(`users/${accountToDelete}`)
      .then(response => {
        console.log('User deleted successfully.');
        console.log(response.data)
        // Mettre à jour l'état des utilisateurs ou recharger la page si nécessaire
        setAccounts(prevAccounts => prevAccounts.filter(account => account.id !== accountToDelete));


      })
      .catch(error => {
        console.error('Error deleting user:', error);
        // Gérer les erreurs de suppression
      });
    closeTrash();
  };


  const [userName, setUserName] = useState('');
  const [profilePhoto, setProfilePhoto] = useState('');
  const [role,setrole]=useState('');

  useEffect(() => {
    const name = localStorage.getItem('user_name');
    const photo = localStorage.getItem('profile_photo');
    const role = localStorage.getItem('role');
    if (name) setUserName(name);
    if (photo) setProfilePhoto(photo);
    if(role) setrole(role);
  }, []);


  return (
    <div className='' >
        {/* <div className='header h-[12%] w-[82%] bg-white flex items-center justify-between fixed '>
                <div className='ml-10 font-medium'> Vos enseignants</div>
                <div className='flex justify-between items-center  '>
              
              <div>
                <img src={profilePhoto} alt="Profile" className="h-[60px] w-[60px] rounded-full mr-2" />
              </div>
              <div className='mr-10 flex flex-col'>
              <div className='font-bold'>{userName}</div>
              <p className='text-purple-700 text-center font-medium'>{role}</p>
               
              </div>
            </div>
            </div> */}
      {/* Adding the UsersCardsHeader with total count */}
      <UsersCardsHeader totalUsers={accounts.length} />

      {/* Render AccountListUsers with delete handler */}
      <AccountListUsers accounts={accounts} onSupprimerClick={openTrash} /> 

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

export default User;