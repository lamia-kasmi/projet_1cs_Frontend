import { React, useState,useEffect } from 'react'

import PromoTableForm from '../../Components/Parametre/PromoTableForm'
import { useParams } from 'react-router-dom';
import axiosInstance from '../../axios';

function DepPromoPage() {
  const [nom, setnom] = useState("");
  const [specialite,setspecialite] = useState("");
  const [List, setList] = useState([]);
  const { departmentId } = useParams();
  const [existingpromo, setexistingpromo] = useState([]);
 
  useEffect(() => {
    // Fetch existing salles from the database
    const fetchexistingpromo = async () => {
      try {
        const response = await axiosInstance.get(`Promo/?departement=${departmentId}`);
        setexistingpromo(response.data);
        console.log(response.data)
      } catch (error) {
        console.error('Error fetching existing salles:', error);
      }
    };

    fetchexistingpromo();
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
              <PromoTableForm
                nom={nom}
                setnom={setnom}
                specialite={specialite}
                setspecialite={setspecialite}    
                List={List}
                setList={setList}
                departmentId={departmentId}
               
                existingpromo={existingpromo}
              
              />
            </article>


          </div>
        </div>
      </div>
    </div>
  )
}

export default DepPromoPage