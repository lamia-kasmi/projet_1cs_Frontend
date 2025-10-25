import React from "react";
import iconnext from "../photos/next icon.svg";
import DatePicker from "react-datepicker";
import { useState } from "react";
import backicon from "../photos/back icon.svg";

function FicheDePaieTotal() {
  const [date1, setDate1] = useState(null);

  return (
    <div className="w-full h-full  bg-mybabyblue2">
      <div className="text-md flex flex-row items-center pt-3 pl-3 ">
        <a href="#" className="text-mygrey flex  ">
          <h2 className="mr-2">Vos enseignants</h2>
          <img src={iconnext} alt="Vos enseignants" className="w-1" />
        </a>
        <a href="#" className="text-mypurple ml-2 ">
          Paiement
        </a>
      </div>
      <div className="w-full items-center  h-screen p-[1%]">
        <div className="w-[98%] h-full items-center bg-white m-[1%] border border-white rounded-md">
          <div className="grid grid-cols-3 gap-2  pl-10 p-2">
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
          </div>
          <div className="grid grid-cols-2 mt-[10%]">
            <button className="w-[30%] h-[40%] grid grid-cols-2 text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4">
              <img
                src={backicon}
                alt="Revenir au menu"
                className="p-2 w-[35%]"
              />
              Revenir au menu
            </button>
            <button className="w-[35%] h-[40%] grid grid-cols-2  flex-col gap-2 pl-5 p-2 pr-5 text-center border border-mybabygrey bg-white rounded-md hover:text-mypurple hover:border-mypurple">
              Générer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default FicheDePaieTotal;
