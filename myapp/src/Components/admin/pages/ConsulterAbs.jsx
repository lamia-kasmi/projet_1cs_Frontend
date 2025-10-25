import React from "react";
import iconnext from "../../../images/next icon.svg";
import SearchBar from "../../SearchBar";
import { useState } from "react";
import FilterBar from "../../FilterBar";
import iconedit from "../../../images/edit icon.svg";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.module.css";
import dragtrans from '../../../images/drag transparent.svg';
import dragcolor from '../../../images/drag colored.svg';


function ConsulterAbs() {
  const [isChecked, setIsChecked] = useState(false);

  const handleCheckboxChange = (event) => {
    setIsChecked(event.target.checked);
  };

  const [date1, setDate1] = useState(null);
  
  const MyModal = ({ visible, onClose }) => {
    const [isChecked, setIsChecked] = useState(false); // Moved useState outside of the conditional rendering
  
    const handleOnClose = (e) => {
      if (e.target.id === 'container') onClose();
    };

    const handleCheckboxChange = () => {
      setIsChecked(!isChecked);
    };
    const handleCloseModal = () => {
      onClose();
    };
    return (
      <>
      {visible && (
      <div
        id="container"
        onClick={handleOnClose}
        className="fixed inset-0 bg-black bg-opacity-30 shadow-md flex justify-center items-center"
      >
        <div className="flex flex-col bg-white h-[85%] w-[65%] p-4 rounded-lg">
          <h2 className="justify-center items-center top-5 pl-[40%] font-bold p-8">
            Ajouter une absence
          </h2>
          <div className="grid grid-cols-2 gap-4 p-8">
            <div className="w-1/2 grid grid-cols-2 gap-4 ">
              <p className="pt-[10%]">Jour début</p>
              <DatePicker
                selected={date1}
                onChange={(date) => setDate1(date)}
                dateFormat='dd/MM/yyyy'
                className="border border-mybabygrey rounded-md h-[60%] pb-4 w-[200%] bg-mybabyblue2"
              />
            </div>
            <div className="w-1/2 grid grid-cols-2 gap-4">
              <p className="pt-[10%]">Jour fin</p>
              <DatePicker
                selected={date1}
                onChange={(date) => setDate1(date)}
                dateFormat='dd/MM/yyyy'
                className="border border-mybabygrey rounded-md h-[60%] pb-4 w-[200%] bg-mybabyblue2"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 p-8">
            <div className="w-1/2 grid grid-cols-2 gap-4 ">
              <p className="pt-[10%]">Heure debut</p>
              <div className="relative">
                <div className="absolute inset-y-0 end-0 top-0 flex items-center pe-3.5 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v4a1 1 0 0 0 .293.707l3 3a1 1 0 0 0 1.414-1.414L13 11.586V8Z" clipRule="evenodd"/>
                  </svg>
                </div>
                <input type="time" id="start-time" className="bg-mybabyblue2 border leading-none border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" min="09:00" max="18:00" value="00:00" required />
              </div>
            </div>
            <div className="w-1/2 grid grid-cols-2 gap-4 ">
              <p className="pt-[10%]">Heure fin</p>
              <div className="relative">
                <div className="absolute inset-y-0 end-0 top-0 flex items-center pe-3.5 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v4a1 1 0 0 0 .293.707l3 3a1 1 0 0 0 1.414-1.414L13 11.586V8Z" clipRule="evenodd"/>
                  </svg>
                </div>
                <input type="time" id="end-time" className="bg-mybabyblue2 border leading-none border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" min="09:00" max="18:00" value="00:00" required />
              </div>
            </div>
          </div>
          <div className="p-8">
            <label>
              <input
                type="checkbox"
                checked={isChecked}
                onChange={handleCheckboxChange}
                className="form-checkbox h-5 w-5 checked:bg-mypurple border border-mypurple rounded-sm "
              />
              Absence justifié
            </label>
            {isChecked ? (
              <div className="flex flex-col items-center ">
                <img src={dragcolor} alt="" className="flex-1 h-[20%] w-[30%]  m-5" />
                <div className="flex flex-1 justify-between items-center h-[50%] ">
                  <button onClick={handleCloseModal} className="text-mypurple flex-3 bg-white border border-mypurple rounded-md p-2 pl-8 pr-8 mr-6">Annuler</button>
                  <button onClick={handleCloseModal} className="text-white flex-3 bg-mypurple border border-mypurple rounded-md p-2 pl-8 pr-8 ml-6">Ajouter</button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center ">
                <img src={dragtrans} alt="" className="flex-1 h-[20%] w-[30%]  m-5" />
                <div className="flex flex-1 justify-between items-center h-[50%] ">
                  <button onClick={handleCloseModal} className="text-mypurple flex-3 bg-white border border-mypurple rounded-md p-2 pl-8 pr-8 mr-6">Annuler</button>
                  <button onClick={handleCloseModal} className="text-white flex-3 bg-mypurple border border-mypurple rounded-md p-2 pl-8 pr-8 ml-6">Ajouter</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      )}
      </>
    );
    
  };


  const [searchResults, setSearchResults] = useState([]);

  const handleSearch = (searchTerm) => {
    // Perform search operation based on the search term
    // For example, fetch data from an API based on the search term
    // Update the searchResults state with the search results
    console.log("Searching for:", searchTerm);
    // Example: setSearchResults([...]); // Update search results
  };
  const handleFilter = (filterTerm) => {
    // Perform filter operation based on the filter term
    console.log("Filtering by:", filterTerm);
    // Update filtered results if needed
  };

  const usersData = [
    {
      date_debut: "20-03-2024",
      date_fin: "20-03-2024",
      heure_debut: "10:00 am",
      heure_fin: "12:00 am",
      justifie: "true",
    },
    {
      date_debut: "20-03-2024",
      date_fin: "01-01-200",
      heure_debut: "10:00 am",
      heure_fin: "12:00 am",
      justifie: "true",
    },
    {
      date_debut: "20-03-2024",
      date_fin: "20-03-2024",
      heure_debut: "10:00 am",
      heure_fin: "12:00 am",
      justifie: "false",
    },
    {
      date_debut: "20-03-2024",
      date_fin: "20-03-2024",
      heure_debut: "10:00 am",
      heure_fin: "12:00 am",
      justifie: "true",
    },
    {
      date_debut: "20-03-2024",
      date_fin: "20-03-2024",
      heure_debut: "10:00 am",
      heure_fin: "12:00 am",
      justifie: "false",
    },
  ];
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="   ">
     
          {/* hna tbda la bage  */}
          <div className="w-full h-[100%] bg-mybabyblue2 justify-center">
            <div className="w-full h-[12%] p-5">
              <div className="text-md flex flex-row items-center pb-3 ">
                <a href="#" className="text-mygrey flex  ">
                  <h2 className="mr-2">Vos enseignants</h2>
                  <img src={iconnext} alt="Vos enseignants" className="w-[0.25rem]" />
                </a>
                <a href="#" className="text-mypurple ml-2 ">
                  Absences
                </a>
              </div>
              <div className="flex flex-row ">
                <a href="#" className="text-black text-xl pr-2 ">
                  Toutes les absences
                </a>
                <a href="#" className="text-mygrey mt-1">
                  12
                </a>
                <a href="#" className="ml-[40%] flex">
                  <SearchBar onSearch={handleSearch} />
                  {/* Display search results */}
                  <ul>
                    {searchResults.map((result, index) => (
                      <li key={index}>{result}</li>
                    ))}
                  </ul>
                  <FilterBar onFilter={handleFilter} />
                </a>
                <a></a>
              </div>
            </div>
            {/*here the table starts*/}
            <div className="bg-white  m-4  border border-mybabygrey border-md rounded-md ">
              <div className="overflow-x-auto">
                <table className="w-full text-black">
                  <thead>
                    <tr className="pl-[1%]">
                      <th className=" py-2">Date début</th>
                      <th className=" py-2 border-l  border-mybabygrey">
                        Date fin
                      </th>
                      <th className=" py-2 border-l border-mybabygrey">
                        Heure début
                      </th>
                      <th className=" py-2 border-l border-mybabygrey">
                        Heure fin
                      </th>
                      <th className=" py-2 border-l border-mybabygrey">
                        Justifié
                      </th>
                      <th className=" py-2 border-l border-mybabygrey">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersData.map((user, index) => (
                      <tr key={index} className="border-t border-mybabygrey ">
                        <td className="pl-10 py-2 items-center">
                          {user.date_debut}
                        </td>
                        <td className="pl-10 py-2 items-center">
                          {user.date_fin}
                        </td>
                        <td className="pl-10 py-2 items-center">
                          {user.heure_debut}
                        </td>
                        <td className="pl-10 py-2 items-center">
                          {user.heure_fin}
                        </td>
                        <td className="pl-10 py-2 items-center">
                          {user.justifie === "true" ? (
                            <span style={{ color: "green" }}>
                              <li>true</li>
                            </span>
                          ) : (
                            <span style={{ color: "red" }}>
                              <li>false</li>
                            </span>
                          )}
                        </td>

                        <td className="ml-3 py-2 flex justify-center items-center m-2">
                          <a
                            href="#"
                            className="flex items-center hover:text-mypurple"
                          >
                            <img
                              src={iconedit}
                              alt="Modifier"
                              className="w-5 h-5 mr-1"
                            />
                            <span>Modifier</span>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <button
              className="bg-mypurple items-center w-[20%] h-[20%] ml-[40%] mt-[5%] rounded-md text-white px-7 py-3"
              onClick={() => setShowModal(true)}
            >
              Ajouter une absence
            </button>
            <MyModal onClose={() => setShowModal(false)} visible={showModal} />
          </div>
          {/* nna tekmel */}
        </div>
      
  );
}

export default ConsulterAbs;
