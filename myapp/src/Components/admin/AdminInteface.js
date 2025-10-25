import React from 'react'
import { Outlet } from 'react-router'
import Register from '../registration/Register'
import Sidebar from './pages/Sidebar'
import Header from './pages/Header'
import FormreplirEmploi from './pages/FormremplirEmploi'
import Navbar from './pages/Navbar'
function AdminInteface() {
    return (
        // <div>
        //     <div> </div>
        //     <div> apply  interface side bar admin  </div>

        //     {/* hna ytbdal lmo7tawa */}
        //     <Outlet/>
        //     <Register/>

        // </div>
        <div className='w-full h-full  '>
            <div className='w-full h-full  flex   '>
                <div className='w-[20%] h-screen bg-purple '> <Navbar /> </div>
                <div className=' bg-[#ECF1F4] h-full w-[82%] '>
                    {/* <div className='w-full h-[12%]   flex items-center justify-center  bg-white'> <Header/></div> */}
                   
                    <Outlet />
                 

                </div>
            </div>
        </div>
    )
}

export default AdminInteface