import React from "react";
import DatePicker from "react-datepicker";
import { useState } from "react";
import "react-datepicker/dist/react-datepicker.module.css";
import iconDelete from '../../../images/supprimer.svg';
import backicon from '../../../images/back icon.svg';
import iconnext from '../../../images/next icon.svg';

function FicheDePaie() {
  const [date1, setDate1] = useState(null);
  const usersData=[
    {
        n_compte:'0986928620',
        type_recrutement:'vacataire',
        qualification:'magic',
        prix_unitaire:'1000',
        nombre_heures:'23',
        date_debut:'22/3/2002',
        date_fin:'22/6/2002',
        dimanche:'2',
        lundi:'3',
        mardi:'3',
        mercredi:'3',
        jeudi:'3',
    },
  ];


  return (
    <div className="w-screen h-[100%]   ">
      
          {/* hna tbda la bage  */}
          <div className="text-md flex flex-row items-center pt-3 pl-3 ">
                <a href="#" className="text-mygrey flex  ">
                  <h2 className="mr-2">Vos enseignants</h2>
                  <img src={iconnext} alt="Vos enseignants" className="w-[0.25rem]" />
                </a>
                <a href="#" className="text-mypurple ml-2 ">
                  Paiement
                </a>
              </div>
          <div className="w-full h-[90%] bg-mybabyblue2 justify-center rounded-md">

            <div className="w-[96%] h-[96%]  bg-white m-4 items-center justify-center rounded-md">
            
              <div className="flex flex-row pt-8 pl-8 pb-2">
                <h2 className="font-bold text-black">
                  Générer la fiche de paie de{" "}
                </h2>
                <p className="font-bold text-mypurple ml-2">Mokaddem Sara</p>
              </div>
              <div>
                <div className="grid grid-cols-3 gap-2 pl-10 p-2">
                  <div className="w-[80%] grid grid-cols-3 gap-2 ">
                    <p className="pt-[10%]">Jour début</p>
                    <DatePicker
                      selected={date1}
                      onChange={(date) => setDate1(date)}
                      dateFormat="dd/MM/yyyy"
                      className="border border-mybabygrey rounded-md h-[60%] pb-4 w-[200%] bg-mybabyblue2"
                    />
                  </div>
                  <div className=" w-[80%] grid grid-cols-3 gap-2">
                    <p className="pt-[10%]">Jour fin</p>
                    <DatePicker
                      selected={date1}
                      onChange={(date) => setDate1(date)}
                      dateFormat="dd/MM/yyyy"
                      className="border border-mybabygrey rounded-md h-[60%] pb-4 w-[200%] bg-mybabyblue2"
                    />
                  </div>
                  <button className="w-[55%] grid grid-cols-3 gap-2 pl-5 p-2 pr-5 text-center border border-mybabygrey bg-white rounded-md hover:text-mypurple hover:border-mypurple">Générer</button>
                </div>
                <table className="w-full text-black mt-4 m-2 border border-black">
                    <thead>
                        <tr className="bg-mybabyblue ">
                            <th className="pl-6 py-2">N° de compte</th>
                            <th className="pl-6 py-2 border-l border-mybabygrey">Type de recrutement</th>
                            <th className="pl-6 py-2 border-l border-mybabygrey">Qualification</th>
                            <th className="pl-6 py-2 border-l border-mybabygrey">Prix unitaire</th>
                            <th className="pl-6 py-2 border-l border-mybabygrey">Nombre d’heures</th>
                            <th className="pl-6 py-2 border-l border-mybabygrey">Date de début</th>
                            <th className="pl-6 py-2 border-l border-mybabygrey">Date de fin</th>
                            <th className="pl-6 py-2 border-l border-mybabygrey">Dimanche</th>
                            <th className="pl-6 py-2 border-l border-mybabygrey">Lundi</th>
                            <th className="pl-6 py-2 border-l border-mybabygrey">Mardi</th>
                            <th className="pl-6 py-2 border-l border-mybabygrey">Mercredi</th>
                            <th className="pl-6 py-2 border-l border-mybabygrey">Jeudi</th>
                            <th className="pl-6 py-2 border-l border-mybabygrey">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usersData.map((user, index) => (
                            <tr key={index} className="border-t border-mybabygrey ">
                                <td className="pl-6 py-2 items-center">{user.n_compte}</td>
                                <td className="pl-6 py-2 items-center">{user.type_recrutement}</td>
                                <td className="pl-6 py-2 items-center">{user.qualification}</td>
                                <td className="pl-6 py-2 items-center">{user.prix_unitaire}</td>
                                <td className="pl-6 py-2 items-center">{user.nombre_heures}</td>
                                <td className="pl-6 py-2 items-center">{user.date_debut}</td>
                                <td className="pl-6 py-2 items-center">{user.date_fin}</td>
                                <td className="pl-6 py-2 items-center">{user.dimanche}</td>
                                <td className="pl-6 py-2 items-center">{user.lundi}</td>
                                <td className="pl-6 py-2 items-center">{user.mardi}</td>
                                <td className="pl-6 py-2 items-center">{user.mercredi}</td>
                                <td className="pl-6 py-2 items-center">{user.jeudi}</td>
                                <td className="pl-6 py-2 flex justify-center items-center">
                                  <a href="#" className="flex items-center" >
                                            <img src={iconDelete} alt="Supprimer" className="w-5 h-5 mr-1" />
                                            <span>Supprimer</span>
                                        </a>
                                   
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <button className="flex  text-mygrey bg-white border border-mygrey rounded-md mt-14 ml-8 pl-4 pr-4">
                    <img src={backicon} alt="Revenir au menu" className="p-2"/>
                    Revenir au menu</button>
              </div>
            </div>
          </div>
          {/* nna tekmel */}
        </div>
     
  );
}

export default FicheDePaie;
