import React , { useState } from 'react'
import reactconnet from '../../images/Group 86 1.svg'
import reactlogoconnect from '../../images/Group 72.svg'
import axiosInstance from '../../../src/axios'
//import { useHistory } from 'react-router-dom';

import { useNavigate } from "react-router-dom";

function Login() {
   const history = useNavigate();
	const initialFormData = Object.freeze({
		email: '',
		password: '',
	});

	const [formData, updateFormData] = useState(initialFormData);
  const [errorMessage, setErrorMessage] = useState('');


	const handleChange = (e) => {
		updateFormData({
			...formData,
			[e.target.name]: e.target.value.trim(),
     
		});
    console.log(formData)
	};
  const handleSubmit = (e) => {
		e.preventDefault();
		console.log(formData);

		axiosInstance.post('token/', {
				email: formData.email,
				password: formData.password,
			})
			.then((res) => {
				localStorage.setItem('access_token', res.data.access);
				localStorage.setItem('refresh_token', res.data.refresh);
        localStorage.setItem('role', res.data.usertype);
        localStorage.setItem('teacherId', res.data.id);
        localStorage.setItem('user_name', res.data.full_name);  // Assuming your API returns the user's name
        localStorage.setItem('profile_photo', res.data.photo_profil);  // Assuming your API returns the user's photo URL
        console.log(res.data.id)
				axiosInstance.defaults.headers['Authorization'] ='JWT ' + localStorage.getItem('access_token');
          console.log(res)
				 if (res.data.usertype === "Admin") {
          history('/admin/emploi');
          console.log('admin')
         } else {
          history('/enseignant');
          console.log('lamia');
          console.log(res.data.usertype)
          console.log(res.data.access)
         }
				
			}).catch((error) => {
        console.error('Error logging in:', error);
        setErrorMessage('Email ou mot de passe incorrect');
     
      });
      
	};

 return (
    <div className="  h-[100vh] w-full flex justify-center bg-gradient-to-r from-purple-900 to-purple-100 ">
    <div className=' w-screen h-[100vh] flex justify-center'>
    <div className='w-[60%] m:max-w-sm  flex justify-center items-center  '>
      
      <div className=' absolute flex flex-col  items-center '>
       <div className=' h-48 w-[65%] bg-[#FFFFFFB2]  flex items-center rounded-xl drop-shadow-2xl'>
        <p className='text-center text-2xl text-purple-900 leading-10 font-[700] text-[30px]'>Le lieu ou votre heure supplémentaire at votre travail va etre bien recompensé  </p>
       </div>
      </div>
         <img
            className="w-full h-full object-cover"
            src={reactconnet}
            alt="se connect"
          />  
          
        </div>
        <div className=' w-[50%]  flex items-center justify-center'>
            <div className=" bg-white flex h-[80%] w-[80%] flex-none flex-col rounded-2xl px-6 py-12 lg:px-8">
                   {/* logo +connecte-vous */}
        <div className=" sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            className="mx-auto h-14 w-auto "
            src={reactlogoconnect}
            alt="Your logo"
          />
          <h2 className="mt-5 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
          Connectez-vous
          </h2>
        </div>
              {/* div ta3 form + forget password*/}
        <div className="  mt-6 sm:mx-auto sm:w-full sm:max-w-sm">
          <form className="space-y-6" >
            <div>
              <label htmlFor="email" className="block text-sm font-medium leading-5 text-gray-900">
              Adresse e-mail
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className=" pl-2 block w-[100%] rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-purple-900 outline-none sm:text-sm sm:leading-6"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium leading-5 text-gray-900">
                Mot de passe
                </label>
               
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className=" pl-2 block w-[100%] rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset  focus:ring-purple-900 outline-none  sm:text-sm sm:leading-6"
                  onChange={handleChange}
                />
              </div>
            </div>
            {errorMessage && (
                  <div className="text-red-500  text-sm font-medium  mt-2">
                    {errorMessage}
                  </div>
                )}
            <div className='bg-purple-900 rounded-md'>
              <button
                type="submit"
                className="flex w-[100%] justify-center  bg-purple-900 rounded-md border-purple-900  px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm  hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" 
                onClick={handleSubmit}>
                connexion
               

              </button>
            </div>
            
          </form>

          <p className="mt-10 text-center text-sm ">
            
            <a href="//" className=" font-semibold leading-6 text-indigo-600 hover:text-indigo-500">
             Mot de passe perdu ?
            </a>
          </p>
        </div>
      </div>
            
       </div>
     
    </div>
    </div>
  )
}

export default Login