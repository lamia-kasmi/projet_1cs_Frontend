import React, { useState } from "react";
import { Link } from "react-router-dom";

import icon3 from "../../../images/Consulter emplois icon.svg";

import icon1 from "../../../images/Reports icon.svg";

import iconLOGO from "../../../images/horapay logo.svg";
import iconLOGOUT from "../../../images/logout icon.svg";
import { useParams } from "react-router-dom";
function SideBarEnseignent() {
   const { teacherId } = useParams();

//  const teacherId = 1
  
  return (
    <div className="flex flex-col  w-[23%] fixed mr-0 mt-5 bg-gray h-[150vh] bg-white ">
      <div className="h-full ">
        <img src={iconLOGO} className=" flex  p-6 px-15 w-65 " />
        <ul className="flex flex-col  justify-center ml-6 w-62 ">
        <li className="flex w-full py-3 mb-1  rounded-md text-mygrey text-md  hover:text-white hover:bg-mypurple">
            <Link to={`/enseignant/consulterEmploi/${localStorage.getItem('teacherId')}`} className="flex w-full">
              <img src={icon3} className="mr-3 ml-3" />
              Consulter mon emploi du temps
            </Link>
          </li>
          <li className="flex w-full py-3 mb-1  rounded-md text-mygrey text-md hover:text-white hover:bg-mypurple">
            <Link className="flex items-center" to="/admin/emploi">
              <img src={icon1} className="mr-3 ml-3" />
              Consulter mes absences
            </Link>
          </li>

          <li className="flex w-full py-3 mb-1  rounded-md text-mygrey text-md hover:text-white hover:bg-mypurple">
            <Link className="flex items-center" to="/admin/emploi">
              <img src={icon1} className="mr-3 ml-3" />
              Paiement
            </Link>
          </li>
          

          

          <li className="">
            <div className="  bottom-10 left-12 p-2 rounded-md text-mypurple text-md ">
              <button className="flex items-center w-full p-2 rounded-md border border-mypurple ">
                <img
                  src={iconLOGOUT}
                  className=" w-8 h-8"
                  alt="logout icon"
                />
                Se Déconnecter
              </button>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default SideBarEnseignent;
