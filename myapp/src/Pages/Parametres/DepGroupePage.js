import { React, useState } from 'react'

// import GroupeTableFrom from '../../../Components/Parametre/Departement/GroupeTableFrom'
import GroupeTableFrom from '../../Components/Parametre/GroupeTableFrom';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import axiosInstance from '../../axios';

function DepGroupePage() {
  const [PromoName, setPromoName] = useState("");
  const [SectionName, setSectionName] = useState("");
  const [NmrGroupe, setNmrGroupe] = useState("");
  const [List, setList] = useState([]);
  const [promos, setPromos] = useState([]);
  const [Sections, setSections] = useState([]);
  const { departmentId } = useParams();
  useEffect(() => {
    // Fetch promos based on departmentId
    axiosInstance.get(`Promo/?departement=${departmentId}`)
      .then(response => {
        setPromos(response.data);
      })
      .catch(error => {
        console.error('Error fetching promos:', error);
      });


      axiosInstance.get(`sections/?departement=${departmentId}`)
      .then(response => {
        setSections(response.data);
      })
      .catch(error => {
        console.error('Error fetching sections:', error);
      });
  }, [departmentId]);

  return (
    <div className="flex h-screen">
      {/* <Sidebar /> Sidebar on the left */}
      <div className="flex flex-col w-full">
        {/* <Header /> Header on top */}
        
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
              <GroupeTableFrom
                PromoName={PromoName}
                setPromoName={setPromoName}
                SectionName={SectionName}
                setSectionName={setSectionName}
                NmrGroupe={NmrGroupe}
                setNmrGroupe={setNmrGroupe}
                List={List}
                setList={setList}
                departmentId={departmentId}
                promos={promos}
                Sections={Sections}
              />
            </article>


          </div>
        </div>
      </div>
    </div>
  )
}

export default DepGroupePage