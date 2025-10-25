import React, { useState } from 'react';

function Text({ onDataSubmit }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [date, setDate] = useState(null);

  const handleOptionChange = (event) => {
    const optionValue = event.target.value;
    setSelectedOption(optionValue);
    console.log('hvxjscxsghxf',optionValue);

    // Reset day and date when option changes
    setSelectedDay(null);
    setDate(null);
  };

  const handleDayChange = (event) => {
    const value = event.target.value;

    if (selectedOption === "Que pour une semaine") {
      setDate(value);
      // Submit data with updated date
      onDataSubmit({
        selectedOption,
        date: value,
      });
    } else if (selectedOption === "Pour le semestre") {
      setSelectedDay(value);
      // Submit data with updated day
      onDataSubmit({
        selectedOption,
        selectedDay: value,
      });
    }
  };

  return (
    <div className='flex mt-[1.5rem]'>
      <div className="mb-[0.125rem] block min-h-[1.5rem] pl-[1.5rem]">
        <input
                  className="relative float-left -ml-[1.5rem] mr-1 mt-0.5 h-5 w-5  appearance-none rounded-full border-2 border-solid border-purple-900 before:pointer-events-none before:absolute before:h-4 before:w-4 before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-[0px_0px_0px_13px_transparent] before:content-[''] after:absolute after:z-[1] after:block after:h-4 after:w-4 after:rounded-full after:content-[''] checked:border-purple-900  checked:before:opacity-[0.16] checked:after:absolute checked:after:left-1/2 checked:after:top-1/2 checked:after:h-[0.625rem] checked:after:w-[0.625rem] checked:after:rounded-full checked:after:border-purple-900  checked:after:bg-purple-900  checked:after:content-[''] checked:after:[transform:translate(-50%,-50%)] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:shadow-none focus:outline-none focus:ring-0 focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:border-purple-900  checked:focus:before:scale-100 checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] dark:border-neutral-600 dark:checked:border-purple-900  dark:checked:after:border-purple-900  dark:checked:after:bg-purple-900  dark:focus:before:shadow-[0px_0px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:border-purple-900  dark:checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF]"
          type="radio"
          name="selectedOption"
          id="radioDefault01"
          value="Que pour une semaine"
          onChange={handleOptionChange}
        />
        <label
          className="mt-px inline-block pl-[0.15rem] hover:cursor-pointer"
          htmlFor="radioDefault01"
        >
          Que pour semaine
        </label>
      </div>
      <div
       className="mb-[0.125rem] block min-h-[1.5rem] pl-[1.5rem] ml-[2rem]">
        <input
                  className="relative float-left -ml-[1.5rem] mr-1 mt-0.5 h-5 w-5 appearance-none rounded-full border-2 border-solid border-purple-900 before:pointer-events-none before:absolute before:h-4 before:w-4 before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-[0px_0px_0px_13px_transparent] before:content-[''] after:absolute after:z-[1] after:block after:h-4 after:w-4 after:rounded-full after:content-[''] checked:border-purple-900 checked:before:opacity-[0.16] checked:after:absolute checked:after:left-1/2 checked:after:top-1/2 checked:after:h-[0.625rem] checked:after:w-[0.625rem] checked:after:rounded-full checked:after:border-purple-900 checked:after:bg-purple-900 checked:after:content-[''] checked:after:[transform:translate(-50%,-50%)] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:shadow-none focus:outline-none focus:ring-0 focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[0px_0px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:border-purple-900 checked:focus:before:scale-100 checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] dark:border-neutral-600 <dark:checked:border-purple-900></dark:checked:border-purple-900> <dark:checked:after:border-purple-900></dark:checked:after:border-purple-900> dark:checked:after:bg-purple-900 dark:focus:before:shadow-[0px_0px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:border-purple-900 dark:checked:focus:before:shadow-[0px_0px_0px_13px_#7D64FF]"
          type="radio"
          name="selectedOption"
          id="radioDefault02"
          value="Pour le semestre"
          onChange={handleOptionChange}
        />
        <label
          className="mt-px inline-block pl-[0.15rem] hover:cursor-pointer"
          htmlFor="radioDefault02">
          pour le semestre
        </label>
      </div>
      <div className='flex mt-[2rem] justify-start items-start'>
        {selectedOption === 'Pour le semestre' && (
          <div className='flex flex-row justify-center items-center relative'>
            <div><label htmlFor="selectJourSemaine">Jour</label></div>
            <select
              className='appearance-none bg-[#ECF1F4] px-[3rem] py-[0.5rem] rounded-md ml-[2rem] text-[#8C8CA1] outline-none'
              id="selectJourSemaine"
              name="selectJourSemaine"
              onChange={handleDayChange}
            >
              <option value="Samedi" className='option-style'>Samedi</option>
              <option value="Dimanche">Dimanche</option>
              <option value="Lundi">Lundi</option>
              <option value="Mardi">Mardi</option>
              <option value="Mercredi">Mercredi</option>
              <option value="Jeudi">Jeudi</option>
              <option value="Vendredi">Vendredi</option>
            </select>
          </div>
        )}
        {selectedOption === "Que pour une semaine" && (
          <div className='flex flex-row justify-center items-center relative'>
            <div><label htmlFor="inputSemaine">Jour</label></div>
            <input
              type="date"
              id="inputSemaine"
              name="inputSemaine"
              className='appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md ml-[1.5rem] text-[#8C8CA1] outline-none'
              onChange={handleDayChange}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Text;
