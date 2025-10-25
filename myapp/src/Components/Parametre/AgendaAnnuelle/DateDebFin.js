import React, { useState, useEffect, useRef } from 'react';
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { Calendar } from 'react-date-range';
import { DateRangePicker, DateRange } from 'react-date-range';
import { format } from 'date-fns'; // to create the format that we will display in the Date Range picker button
import CalenderIcon from '../../../assets/img/icons/calender.svg';
import { fr } from 'date-fns/locale'; // import French locale

const DateDebFin = ({ onModification , onDateDebChange, onDateFinChange }) => {
  
  const [openDate, setOpenDate] = useState(false);
  const [date, setDate] = useState({
    startDate: new Date(),
    endDate: new Date(),
    key: 'selection',
  });

  const handleChange = (ranges) => {
    setDate(ranges.selection);
    onModification();
  };

  useEffect(()=> {
    onDateDebChange(`${format(date.startDate, "dd-MM-yyyy", { locale: fr })}`)
    onDateFinChange(`${format( date.endDate,"dd-MM-yyyy",{ locale: fr })}  `)
  }, [date])






  const handleClick = () => {
    setOpenDate((prev) => !prev);
  };

  const dateRangeRef = useRef(null);
  const calendarSpanRef = useRef(null);

  const handleClickOutside = (event) => {
    // Check if clicked outside the date range picker and calendar span
    if (
      dateRangeRef.current &&
      !dateRangeRef.current.contains(event.target) &&
      !calendarSpanRef.current.contains(event.target)
    ) {
      setOpenDate(false);
    }
  };

  useEffect(() => {
    if (openDate) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDate]);

  return (
   

      <div style={{ position: 'relative' }}>
         <span
        ref={calendarSpanRef}
        onClick={handleClick}
        className="calender flex items-center gap-3 p-[20px] cursor-pointer text-[16px] font-medium text-[#41414B] bg-[#F6F9FF] border border-[#DBDBDB] rounded-lg px-4 py-2 hover:bg-[#E7EEFF] focus:outline-none"
      >
        <img src={CalenderIcon} alt="calendar" />
        <span>{`${format(date.startDate, "dd-MM-yyyy", { locale: fr })}`}</span>
        <span className="mx-1">à</span>
        <span>{`${format(date.endDate, "dd-MM-yyyy", { locale: fr })}`}</span>
      </span>

        {openDate && (
          <div
            ref={dateRangeRef}
            style={{
              position: 'absolute',
              top: 'calc(100% + 10px)', // Adjust the vertical position as needed
              left: 0, // Adjust the horizontal position as needed
              zIndex: 999, // Ensure the date range picker appears above other content
            }}
          >
            <DateRange
              className="border rounded-lg px-3 py-2"
              ranges={[date]}
              locale={fr}
              minDate={new Date()}
              onChange={handleChange}
            />
          </div>
        )}
      </div>
    // </div>
  );
};

export default DateDebFin;







// import React, { useState } from 'react'
// import 'react-date-range/dist/styles.css'; // main style file
// import 'react-date-range/dist/theme/default.css'; // theme css file
// import { Calendar } from 'react-date-range';

// import { DateRangePicker, DateRange } from 'react-date-range';
// import { format } from 'date-fns'; // to create the format that we will display in the Date Range picker button
// import CalenderIcon from '../../../assets/img/icons/calender.svg'
// import { fr } from 'date-fns/locale'; // import French locale




// const DateDebFin = () => {
//   const [openDate, setOpenDate] = useState(false);

//   const [date, setDate] = useState({
//     startDate: new Date(),
//     endDate: new Date(),
//     key: 'selection',
//   })
//   const [state, setState] = useState([
//     {
//       startDate: new Date(),
//       endDate: null,
//       key: 'selection'
//     }
//   ]);

//   const handleChange = (ranges) => {
//     setDate(ranges.selection)
//   }

//   const handleClick = () => {
//     setOpenDate((prev) => !prev)
//   }

//   return (
//     <div className="flex items-start ">

//       <p className="text-[16px] pt-[10px] font-['Avenir LT Pro']  text-[#41414B]"
//         style={{ fontWeight: 600 }}
//       >Jour début - Jour fin </p>



//       <div className='container  flex  flex-col ml-10 w-auto '>


//         <span
//           onClick={handleClick}
//           className='calender w-fit flex items-center gap-3  cursor-pointer text-[16PX] text-medium text-[#41414B] bg-[#F6F9FF] border border-[#DBDBDB] rounded-lg pl-4 pr-[30px] py-2 hover:bg-[#E7EEFF] focus:outline-none
//            '>

//           <img
//             src={CalenderIcon}
//             alt='calender'
//             className=''
//           />

//           {/* startDate to endDate */}
//           {
//             // `${format(date.startDate, "MMM-dd-yyyy ")} to ${format(date.endDate, "MMM-dd-yyyy ")}`
//             `${format(date.startDate, "dd-MM-yyyy", { locale: fr })} à ${format(date.endDate, "dd-MM-yyyy", { locale: fr })}`

//           }
//         </span>

//         {openDate &&
//           // <DateRangePicker
//           //   className=' top-[120px] mt-2 border rounded-lg px-3 py-2 bg-white'
//           //   ranges={[date]}
//           //   onChange={handleChange}
//           //   minDate={new Date()}
//           //   locale={fr}
//           // />
//           <DateRange
//             className=' shadow-[#7D64FF]/25 top-[120px] mt-2  border rounded-lg px-3 py-2'
//             ranges={[date]}
//             locale={fr}
//             minDate={new Date()}
//             onChange={handleChange}
//             // moveRangeOnFirstSelection={false}
//           />
//         }

//       </div>

//     </div>
//   );

// }



// export default DateDebFin