import React from "react";
import Users from "../pages/Users";
import iconnext from "../../../images/next icon.svg";
import SearchBar from "../../../Components/SearchBar";
import { useState } from "react";
import FilterBar from "../../../Components/FilterBar";

function Abs() {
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

  return (
    <div>
   
          {/* hna tbda la bage  */}
          <div className="w-full h-[90%] bg-mybabyblue2 justify-center">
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
                  Tous les utilisateures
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
            <Users p-4 />
            <div className="flex justify-center items-center">
              <button className=" text-mypurple py-2 px-2 mx-1">
                Précédent
              </button>
              <button className=" text-mygrey hover:border hover:border-mybabygrey hover:bg-white hover:text-mypurple font-bold py-2 px-4 rounded mx-1">
                1
              </button>
              <button className=" text-mygrey hover:border hover:border-mybabygrey hover:bg-white hover:text-mypurple font-bold py-2 px-4 rounded mx-1">
                2
              </button>
              <button className=" text-mygrey hover:border hover:border-mybabygrey hover:bg-white hover:text-mypurple font-bold py-2 px-4 rounded mx-1">
                3
              </button>
              <button className="text-mypurple py-2 px-2 mx-1">Suivant</button>
            </div>
          </div>
          {/* nna tekmel */}
          </div>
  );
}

export default Abs;
