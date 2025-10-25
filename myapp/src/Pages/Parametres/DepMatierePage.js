import { React, useState } from 'react'


import MatiereTableForm from '../../Components/Parametre/MatiereTableForm';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import axiosInstance from '../../axios';



function DepMatierePage() {
  const [SpecName, setSpecName] = useState("");
  const [Semestre, setSemestre] = useState("");
  const [List, setList] = useState([]);


  const [MatiereName, setMatiereName] = useState("");
  const [Credit, setCredit] = useState("");
  const [Coeff, setCoeff] = useState("");
  const [ListTwo, setListTwo] = useState([]);
  const { departmentId } = useParams();
  

  return (
    <div className="flex h-full">
     {/* <Sidebar />Sidebar on the left */}
      <div className="flex flex-col  w-full">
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
              <MatiereTableForm
                SpecName={SpecName}
                setSpecName={setSpecName}
                Semestre={Semestre}
                setSemestre={setSemestre}
                List={List}
                setList={setList}

                MatiereName={MatiereName}
                setMatiereName={setMatiereName}
                Credit={Credit}
                setCredit={setCredit}
                Coeff={Coeff}
                setCoeff={setCoeff}
                ListTwo={ListTwo}
                setListTwo={setListTwo}





                departmentId={departmentId}


              />
            </article>


          </div>
        </div>
      </div>
    </div>
  )
}

export default DepMatierePage