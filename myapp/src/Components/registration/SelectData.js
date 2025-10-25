import React from 'react'

import { useContext } from 'react'
import { StepperContext } from '../../contexts/StepperContext'
function SelectData() {
    const { userData, setUserData } = useContext(StepperContext);
   
    // États pour stocker les valeurs sélectionnées
    // const [jour, setJour] = useState('');
    // const [mois, setMois] = useState('');
    // const [annee, setAnnee] = useState('');
   
     // Tableaux de jours, mois et années pour les options des select
     const jours = Array.from({ length: 31 }, (_, i) => i + 1);
     const moiS = [
         { label: 'Janvier', value: '01' },
         { label: 'Février', value: '02' },
         { label: 'Mars', value: '03' },
         { label: 'Avril', value: '04' },
         { label: 'Mai', value: '05' },
         { label: 'Juin', value: '06' },
         { label: 'Juillet', value: '07' },
         { label: 'Août', value: '08' },
         { label: 'Septembre', value: '09' },
         { label: 'Octobre', value: '10' },
         { label: 'Novembre', value: '11' },
         { label: 'Décembre', value: '12' }
     ];
     const annees = Array.from({ length: 100 }, (_, i) => 2024 - i); // Années de 1923 à 2023

    const handleDateSelected = (e) => {
        const { name, value } = e.target;
        setUserData(prev => {
            console.log({...prev, [name]: value}); // Log updated state
            return {...prev, [name]: value}; // Update the corresponding date field in userData
        });
    };
  return (
    <div>
    

 

    <select
    style={{ maxHeight: '150px', overflowY: 'auto' }}
     className="  py-2 rounded text-[#8C8CA1] border border-gray-300 focus:outline-none focus:border-gray-200 " 
          
            name="jour" onChange={handleDateSelected} value={userData["jour"] || ""}
           
             >
        <option value="">Jour</option>
        {jours.map((jour) => (
            <option className='' key={jour} value={jour}>
                {jour}
            </option>
        ))}
    </select>






    {/* Sélecteur de mois */}
    <select  className=" ml-2 py-2 mt-2  text-[#8C8CA1] rounded border border-gray-300 focus:outline-none focus:border-gray-200"
   
    name="mois" onChange={handleDateSelected} value={userData["mois"] || ""}
    >
        <option value="">Mois</option>
        {moiS.map((m) => (
            <option key={m.value} value={m.value}>
                {m.label}
            </option>
        ))}
    </select>

    {/* Sélecteur d'année */}
    <select  className="  ml-2 py-2 mt-2 text-[#8C8CA1] rounded border border-gray-300 focus:outline-none focus:border-gray-200"
    //  value={annee} onChange={(e) => setAnnee(e.target.value)}
    name="annee" onChange={handleDateSelected} value={userData["annee"] || ""}
     >
        <option value="">Année</option>
        {annees.map((annee) => (
            <option key={annee} value={annee}>
                {annee}
            </option>
        ))}
    </select>

   
    
</div>
);
  
}

export default SelectData