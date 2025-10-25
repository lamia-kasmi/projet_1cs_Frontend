import { React, useState } from 'react'

import SalleTableForm from '../../Components/Parametre/SalleTableForm'
import { useEffect } from 'react';
import axiosInstance from '../../axios';

import { useParams } from 'react-router-dom';
export const DepSallePage = () => {
  const [SalleName, setSalleName] = useState("");
  const [SalleType, setSalleType] = useState("");
  const [SalleCapacity, setSalleCapacity] = useState("");
  const [existingSalles, setExistingSalles] = useState([]);
  const [newSalles, setNewSalles] = useState([]);
  // const location = useLocation();
  // const { selectedDepartmentId } = location.state || {};
  // // actions esq ndirelhom homa teni ?
  // console.log( location.state); // Debugging log
  // console.log(selectedDepartmentId)
  const { departmentId } = useParams();
  


  useEffect(() => {
    // Fetch existing salles from the database
    const fetchExistingSalles = async () => {
      try {
        const response = await axiosInstance.get(`Salle/?departement=${departmentId}`);
        setExistingSalles(response.data);
        console.log(response.data)
      } catch (error) {
        console.error('Error fetching existing salles:', error);
      }
    };

    fetchExistingSalles();
  }, [departmentId]);
  return (
    <div className="flex h-full">
    
      <div className="flex flex-col w-full">
      
        
        <div className="flex flex-col bg-[#ECF1F4] h-full">

          {/* Top section - 'etablissement' */}
          <div className="bg-[#E7EEFF] h-[334px] w-full flex items-center justify-center">
            <h2>Etablissement</h2>
          </div>




          {/* Bottom section - should fill the remaining height */}
          <div className="flex-grow bg-white mt-4 px-12 mx-6">
            {/* Flex-grow to take remaining space */}
            <p> PATH HERE </p>




            {/* This is our table form */}
            <article>
              
              <SalleTableForm
                SalleName={SalleName}
                setSalleName={setSalleName}
                SalleCapacity={SalleCapacity}
                setSalleCapacity={setSalleCapacity}
                SalleType={SalleType}
                setSalleType={setSalleType}
                existingSalles={existingSalles}
                newSalles={newSalles}
                setNewSalles={setNewSalles}
                
                departmentId={departmentId}

              />
            </article>


          </div>
        </div>
      </div>
    </div>
  )
}

export default DepSallePage;

