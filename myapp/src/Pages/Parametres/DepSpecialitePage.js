import { React, useState,useEffect } from 'react'
import axiosInstance from '../../axios';

import SpecialiteTableForm from '../../Components/Parametre/SpecialiteTableForm'
import { useParams } from 'react-router-dom';

function DepSpecialitePage() {
  const [nom, setnom] = useState("");
  const [SpecAbrev, setSpecAbrev] = useState("");
  const [existingSpecialistes, setExistingSpecialistes] = useState([]);
  const [newSpecialistes, setNewSpecialistes] = useState([]);
  const { departmentId } = useParams();
  useEffect(() => {
  
  const fetchExistingSpecialist= async () => {
    try {
      const response = await axiosInstance.get(`Specialite/?departement=${departmentId}`);
      setExistingSpecialistes(response.data);
      console.log(response.data)
    } catch (error) {
      console.error('Error fetching existing salles:', error);
    }
  };

  fetchExistingSpecialist();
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
              <SpecialiteTableForm
                nom={nom}
                setnom={setnom}
                SpecAbrev={SpecAbrev}
                setSpecAbrev={setSpecAbrev}           
               
                existingSpecialistes={existingSpecialistes}
                newSpecialistes={newSpecialistes}
                setNewSpecialistes={setNewSpecialistes}
                
                departmentId={departmentId}
              />
            </article>


          </div>
        </div>
      </div>
    </div>
  )
}

export default DepSpecialitePage