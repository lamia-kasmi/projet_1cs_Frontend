import React, { useState } from "react";
import { Link } from "react-router-dom";

import icon2 from "../../../images/Enseignants icon.svg";
import icon3 from "../../../images/Consulter emplois icon.svg";
import icon4 from "../../../images/parametre.svg";
import icon5 from "../../../images/Reports icon.svg";
import icon1 from "../../../images/RE.svg";
import icon6 from "../../../images/openSubMenu.svg";
import icon7 from "../../../images/closeSubMenu.svg";
import iconLOGO from "../../../images/horapay logo.svg";
import iconLOGOUT from "../../../images/logout icon.svg";

function Navbar() {
  const initialContent = {
    enseignants: ["Comptes", "Absences", "Paiement"],
    parametres: [
      "Etablissement",
      "Département",
      "Agenda annuelle",
      "Gestion des admins",
      "Détails de paiement"
    ]
  };

  const [expandEnseignants, setExpandEnseignants] = useState(false);
  const [expandParametres, setExpandParametres] = useState(false);

  const toggleExpandEnseignants = () => {
    setExpandEnseignants(!expandEnseignants);
  };

  const toggleExpandParametres = () => {
    setExpandParametres(!expandParametres);
  };

  return (
    <div className="flex flex-col  w-[18%] fixed mr-0 mt-5 bg-gray h-[150vh] bg-white ">
      <div className="h-full ">
        <img src={iconLOGO} className=" flex  p-6 px-15 w-65 " />
        <ul className="flex flex-col  justify-center ml-6 w-62 ">
          <li className="w-full mb-1  text-md">
            <a

              className={`flex w-full py-3 ${expandParametres
                  ? "rounded-md text-white bg-mypurple"
                  : "rounded-md text-mygrey"
                } hover:text-white hover:bg-mypurple `}
              onClick={toggleExpandParametres}
            >
              <img src={icon4} alt="icon" className="mr-3 ml-3" />
              Paramètres
              <button onClick={toggleExpandParametres}>
                {expandParametres ? (
                  <img src={icon7} alt="icon" className="w-5 ml-10 " />
                ) : (
                  <img src={icon6} alt="icon" className="w-5 ml-10" />
                )}
              </button>
            </a>

            {expandParametres && (
              <div className="flex flex-col w-full text-mygrey">
                {initialContent.parametres.map((item, index) => (
                  <Link to={`/admin/parametres/${item.toLowerCase()}`} key={index}>
                    <li
                      className={`flex flex-col p-2 ml-10 rounded-md ${expandParametres
                          ? "hover:text-mypurple hover:bg-mybabyblue"
                          : "hover:text-mypurple hover:bg-mybabyblue"
                        }`}
                    >
                      {item}
                    </li>
                  </Link>
                ))}
              </div>
            )}
          </li>
          <li className="flex w-full py-3 mb-1  rounded-md text-mygrey text-md hover:text-white hover:bg-mypurple">
            <Link className="flex items-center" to="/admin/emploi">
              <img src={icon1} className="mr-3 ml-3" />
              Remplir emploi
            </Link>
          </li>
          <li className="w-full mb-1  text-md">
            <a

              className={`flex w-full py-3 ${expandEnseignants
                  ? "rounded-md text-white bg-mypurple"
                  : "rounded-md text-mygrey"
                } hover:text-white hover:bg-mypurple `}
              onClick={toggleExpandEnseignants}
            >
              <img src={icon2} alt="icon" className="mr-2 ml-3" />
              Vos enseignants
              <button onClick={toggleExpandEnseignants}>
                {expandEnseignants ? (
                  <img src={icon7} alt="icon" className="w-5 ml-10 " />
                ) : (
                  <img src={icon6} alt="icon" className="w-5 ml-10" />
                )}
              </button>
            </a>
            {expandEnseignants && (
              <div className="flex flex-col w-full text-mygrey">
                {initialContent.enseignants.map((item, index) => (
                  <Link to={`/admin/enseignants/${item.toLowerCase()}`} key={index}>
                    <li
                      className={`flex flex-col p-2 ml-10 rounded-md ${expandEnseignants
                          ? "hover:text-mypurple hover:bg-mybabyblue"
                          : "hover:text-mypurple hover:bg-mybabyblue"
                        }`}
                    >
                      {item}
                    </li>
                  </Link>
                ))}
              </div>
            )}
          </li>

          <li className="flex w-full py-3 mb-1  rounded-md text-mygrey text-md  hover:text-white hover:bg-mypurple">
            <Link to="/admin/consulteremploi" className="flex w-full">
              <img src={icon3} className="mr-3 ml-3" />
              Consulter les emplois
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

export default Navbar;
