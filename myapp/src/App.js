// import React, { useState, useContext } from 'react';
// import AccountListUsers from './Components/AccountListUsers';
// import TrashModal from './Components/TrashModal';
// import UsersCardsHeader from './Components/UsersCardsHeader'; 
// import { AccountContext } from './Components/AccountContext'; 



// function App() {
//   const [isTrashOpen, setIsTrashOpen] = useState(false);
//   const [accountToDelete, setAccountToDelete] = useState(null);

//   const { accounts } = useContext(AccountContext); // Accessing the account data from context

//   const openTrash = (account) => {
//     setAccountToDelete(account);
//     setIsTrashOpen(true);
//   };

//   const closeTrash = () => {
//     setAccountToDelete(null);
//     setIsTrashOpen(false);
//   };

//   const handleDeleteAccount = () => {
//     console.log(`Deleting account: ${accountToDelete.name}`);
//     closeTrash();
//   };

//   return (
//     <div>
//       {/* Adding the UsersCardsHeader with total count */}
//        <UsersCardsHeader totalUsers={accounts.length} /> 
      
//       {/* Render AccountListUsers with delete handler */}
//       <AccountListUsers onSupprimerClick={openTrash} /> 

//       {/* Trash modal for delete confirmation */}
//       <TrashModal
//         open={isTrashOpen}
//         onClose={closeTrash}
//         onConfirm={handleDeleteAccount}
//         accountToDelete={accountToDelete}
//       /> 



//     </div>
//   );
// }

// export default App;
import { Route, Routes } from "react-router";
import { useNavigate } from "react-router-dom";
import './App.css';
//import VisitorInterface from './Components/vititor/VisitorInterface';
import AdminInteface from './Components/admin/AdminInteface';
import RemplieEmploi from "./Components/admin/pages/RemplieEmploi";
import Vosenseignant from "./Components/admin/pages/Vosenseignant";
//import PagenotFound from "./Components/PagenotFound";
import { useEffect } from "react";
import Pagedacceuille from "./Components/Login/Pagedacceuille";
import Login from "./Components/Login/Login";
import FormreplirEmploi from "./Components/admin/pages/FormremplirEmploi";
import Register from "./Components/registration/Register";
import Abs from "./Components/admin/pages/Abs";
import ConsulterAbs from "./Components/admin/pages/ConsulterAbs";
import Modifiercomptes from "./Components/admin/pages/Modifiercomptes";
import React, { useState, useContext } from 'react';
import User from "./User";
import AjouteAdmin from "./Components/admin/AjouteAdmin";
import Main from "./Pages/Parametres/Main";
import DepSallePage from "./Pages/Parametres/DepSallePage";
import DepSpecialitePage from "./Pages/Parametres/DepSpecialitePage";
import DepPromoPage from "./Pages/Parametres/DepPromoPage";
import DepMatierePage from "./Pages/Parametres/DepMatierePage";
import DepGroupePage from "./Pages/Parametres/DepSectionPage";
import Admin from "./Admin";
import Profile from "./Components/registration/Profile";
import "react-image-crop/dist/ReactCrop.css";
import MainAA from "./Pages/Parametres/AgendaAnnuelle/MainAA";
import SemestreAA from "./Pages/Parametres/AgendaAnnuelle/SemestreAA";
import ExamsAA from "./Pages/Parametres/AgendaAnnuelle/ExamsAA";
import StagesAA from "./Pages/Parametres/AgendaAnnuelle/StagesAA";
import VacanceAA from "./Pages/Parametres/AgendaAnnuelle/VacanceAA";
import FerieAA from "./Pages/Parametres/AgendaAnnuelle/FerieAA";
import Details from "./Pages/Parametres/DetailsDePaie/Details";
import ParametreEtablisement from "./Components/admin/pages/ParametreEtablisement";
import Emploi from "./Emploi";
import Paiment from "./Paiment";
import ModifierAdmin from "./Components/admin/pages/ModifierAdmin";
import ConsulterEmploi from "./Components/ConsulterEmploi";
import { setLicenseKey } from '@syncfusion/ej2-react-base'; // Import setLicenseKey function from Syncfusion
import DepSectionPage from "./Pages/Parametres/DepSectionPage";
import DepGroupePagee from "./Pages/Parametres/DepGroupePage";
import FicheDePaie from "./Components/admin/pages/FicheDePaie (1)";
import ConsulterAbsance from "./Components/admin/pages/ConsulterAbsance";
import VisitorInterface from "./Components/vititor/VisitorInterface";
import ConsultermonEmploi from "./Components/vititor/pages/ConsultermonEmplo";
import ConsulterFicheDePaie from "./Components/ConsulterFicheDePaie (1)";
import SchedulePage from "./Components/SchedulePage";
import AffichageFicheDePaieTotal from "./Components/AffichageFicheDePaieTotal";



function App() {
  // Include your Syncfusion license key here
//setLicenseKey('Ngo9BigBOggjHTQxAR8/V1NBaF1cWGhPYVRpR2Nbe05xdV9HYlZQTWYuP1ZhSXxXdkBhWH9XcnNRRmRVWEU=');
  const navigate = useNavigate();
  


  useEffect(
    () => {
      const token = localStorage.getItem("access_token") || "";
      const role = localStorage.getItem('role') || "";
      if (token !== "" && role !== "") {
        if (role === 'Admin') {
        //  navigate("/admin");
        } else {
         //  navigate('/enseignant');

        }

      }
    }
    , []
  );

  return (
    <div className="App">
      <Routes>
        {/* pour la racine */}
        <Route path="/" element={<Pagedacceuille />} >

        </Route>
        {/* pour admin */}
        <Route path="/admin" element={<AdminInteface />} >
          <Route path="/admin/emploi" element={<FormreplirEmploi/>} />
          <Route path="/admin/consulteremploi" element={<Emploi/>} />
          <Route path='/admin/consulterEmploi/:teacherId' element={<ConsulterEmploi/>}/>









          <Route path="/admin/register" element={<Register/>}/>
          <Route  path="/admin/enseignants/comptes" element={<User/>}     />
          <Route path='/admin/enseignants/comptes/update/:id' element={<Modifiercomptes/>}/>

          <Route path='/admin/enseignants/comptes/admin/update/:id' element={<ModifierAdmin/>}/>


          <Route  path="/admin/enseignants/absences" element={<ConsulterAbsance/>}     />

          <Route  path="/admin/enseignants/paiement" element={<Paiment/>}     />
          <Route  path="/admin/enseignants/paiement/paimentTotale" element={<AffichageFicheDePaieTotal/>}     />
          <Route  path="/admin/enseignants/paiement/:teacherId" element={<FicheDePaie/>}     />
         

          <Route path="/admin/enseignants/paiement/:teacherId/fichedepaie/" element={<SchedulePage/>}     />
          
          
          <Route  path="/admin/parametres/etablissement" element={<ParametreEtablisement/>}     />



          
          <Route  path="/admin/parametres/département" element={<Main/>}     />
          {/* <Route  path="/admin/parametres/département/salle" element={<DepSallePage/>}     /> */}
          <Route path="/admin/parametres/département/salle/:departmentId" element={<DepSallePage />} />

          <Route  path="/admin/parametres/département/spec/:departmentId" element={<DepSpecialitePage/>}     />
          <Route  path="/admin/parametres/département/promo/:departmentId" element={<DepPromoPage/>}     />
          <Route  path="/admin/parametres/département/matiere/:departmentId" element={<DepMatierePage/>}     />
          <Route  path="/admin/parametres/département/section/:departmentId" element={<DepSectionPage/>}     />
          <Route  path="/admin/parametres/département/groupe/:departmentId" element={<DepGroupePagee/>}     />




          <Route  path="/admin/parametres/agenda annuelle" element={<MainAA/>}     />
          <Route  path="/admin/parametres/agenda annuelle/semestre" element={<SemestreAA/>}     />
          <Route  path="/admin/parametres/agenda annuelle/exam" element={<ExamsAA/>}     />
          <Route  path="/admin/parametres/agenda annuelle/stg" element={<StagesAA/>}     />
          <Route  path="/admin/parametres/agenda annuelle/vac" element={<VacanceAA/>}     />
          <Route  path="/admin/parametres/agenda annuelle/fer" element={<FerieAA/>}     />







          <Route  path="/admin/parametres/gestion des admins" element={<Admin/>}     />
          <Route  path="/admin/parametres/détails de paiement" element={<Details/>}     />






          {/* <Route  path="/admin/enseignants/absences/consulterabs" element={<ConsulterAbs/>}     /> */}

          <Route  path="/admin/enseignants/absences/consulterabs" element={<ConsulterAbs/>}     />


        </Route>
        {/* pour enseignant */}
        <Route path="/enseignant" element={<VisitorInterface />} >
        <Route path='/enseignant/consulterEmploi/:teacherId' element={<ConsultermonEmploi/>}/>
      
        </Route>
        {/* pour login */}
        <Route>
          <Route path="/login" element={<Login />} />
        </Route>
        {/* <Route path="*" element={<PagenotFound />} /> */}
      </Routes>

    </div>
  );
}

export default App;

