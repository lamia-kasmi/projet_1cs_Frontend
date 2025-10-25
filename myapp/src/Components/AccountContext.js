import React , {useState , useEffect , createContext} from 'react'
import axiosInstance from '../axios';

// create context 
export const AccountContext = createContext();

 

const AccountContextProvider = ({children}) => {
  const [accounts, setAccounts] = useState([]);
   const [accountsAdmins, setAccountsAdmins] = useState([]);
  const [loading, setLoading] = useState(false);
 
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Make a GET request to fetch account data from the backend
        const response = await axiosInstance.get('users/');
         const responseAdmins = await axiosInstance.get('admin/');
       // console.log(response.data)
        setAccounts(response.data); // Update state with fetched data
         setAccountsAdmins(responseAdmins.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching account data:', error);
        setLoading(false);
      }
    };

    fetchData(); // Call the fetchData function when component mounts
  }, []); // Empty dependency array ensures that the effect runs only once after the initial render



  return (
  
    <AccountContext.Provider value={{ accounts, loading,setAccounts,setLoading,accountsAdmins ,setAccountsAdmins}}>
    {children}
  </AccountContext.Provider>
  )
}

export default AccountContextProvider;
 