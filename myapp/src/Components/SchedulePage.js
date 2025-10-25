// import React from 'react';

// const SchedulePage = () => {
//   const data = {
//     "id": 3,
//     "teacher": 4,
//     "module": null,
//     "education": "De école",
//     "teacher_name": "jehgcfjvz ezbfkhef",
//     "grade": "lecteur a",
//     "weeks": [
//       {
//         "id": 145,
//         "week_number": 1,
//         "month": 4,
//         "start_date": "2024-04-01",
//         "end_date": "2024-04-06",
//         "Duration_sup": "4.00",
//         "sessions": [
//           {
//             "id": 1395,
//             "heure_debut": "14:00",
//             "heure_fin": "16:00",
//             "selectedDay": "Lundi",
//             "date": "2024-04-01",
//             "is_heure_sup": false,
//             "is_partially_heure_sup": false,
//             "duration_charge": null,
//             "duration_sup": null,
//             "enseignant": 4,
//             "semestre": 45,
//             "Departement": 2,
//             "Promo": 2,
//             "Section": 1,
//             "group": 1,
//             "module": 5,
//             "type_session": 1,
//             "salle": 1
//           },
//           {
//             "id": 1396,
//             "heure_debut": "16:00",
//             "heure_fin": "18:00",
//             "selectedDay": "Mardi",
//             "date": "2024-04-02",
//             "is_heure_sup": true,
//             "is_partially_heure_sup": false,
//             "duration_charge": null,
//             "duration_sup": "2.00",
//             "enseignant": 4,
//             "semestre": 45,
//             "Departement": 2,
//             "Promo": 2,
//             "Section": 1,
//             "group": 1,
//             "module": 5,
//             "type_session": 1,
//             "salle": 1
//           },
//           {
//             "id": 1397,
//             "heure_debut": "08:00",
//             "heure_fin": "10:00",
//             "selectedDay": "Mercredi",
//             "date": "2024-04-03",
//             "is_heure_sup": false,
//             "is_partially_heure_sup": true,
//             "duration_charge": null,
//             "duration_sup": "2.00",
//             "enseignant": 4,
//             "semestre": 45,
//             "Departement": 2,
//             "Promo": 2,
//             "Section": 1,
//             "group": 1,
//             "module": 5,
//             "type_session": 1,
//             "salle": 1
//           }
//           // Add other sessions here...
//         ]
//       },
//       {
//         "id": 145,
//         "week_number": 1,
//         "month": 5,
//         "start_date": "2024-05-01",
//         "end_date": "2024-05-06",
//         "Duration_sup": "4.00",
//         "sessions": [
//           {
//             "id": 1395,
//             "heure_debut": "14:00",
//             "heure_fin": "16:00",
//             "selectedDay": "Lundi",
//             "date": "2024-05-01",
//             "is_heure_sup": false,
//             "is_partially_heure_sup": false,
//             "duration_charge": null,
//             "duration_sup": null,
//             "enseignant": 4,
//             "semestre": 45,
//             "Departement": 2,
//             "Promo": 2,
//             "Section": 1,
//             "group": 1,
//             "module": 5,
//             "type_session": 1,
//             "salle": 1
//           },
//           {
//             "id": 1396,
//             "heure_debut": "16:00",
//             "heure_fin": "18:00",
//             "selectedDay": "Mardi",
//             "date": "2024-05-02",
//             "is_heure_sup": true,
//             "is_partially_heure_sup": false,
//             "duration_charge": null,
//             "duration_sup": "2.00",
//             "enseignant": 4,
//             "semestre": 45,
//             "Departement": 2,
//             "Promo": 2,
//             "Section": 1,
//             "group": 1,
//             "module": 5,
//             "type_session": 1,
//             "salle": 1
//           },
//           {
//             "id": 1397,
//             "heure_debut": "08:00",
//             "heure_fin": "10:00",
//             "selectedDay": "Mercredi",
//             "date": "2024-05-03",
//             "is_heure_sup": false,
//             "is_partially_heure_sup": true,
//             "duration_charge": null,
//             "duration_sup": "2.00",
//             "enseignant": 4,
//             "semestre": 45,
//             "Departement": 2,
//             "Promo": 2,
//             "Section": 1,
//             "group": 1,
//             "module": 5,
//             "type_session": 1,
//             "salle": 1
//           }
//           // Add other sessions here...
//         ]
//       },

//       // Add other weeks here...
//     ],
//     "date_debut": "2024-04-01",
//     "date_fin": "2024-04-10",
//     "total_duration_sup": "20.00",
//     "monthly_duration_sup": {
//       "4": 16.0
//     }
//   };

//   const groupedByMonth = data.weeks.reduce((acc, week) => {
//     const month = week.month;
//     if (!acc[month]) {
//       acc[month] = { weeks: [], totalHours: 0 };
//     }
//     acc[month].weeks.push(week);
//     acc[month].totalHours += parseFloat(week.Duration_sup);
//     return acc;
//   }, {});

//   // Helper function to get dates where is_heure_sup or is_partially_heure_sup is true, showing only the day
//   const getSupDates = (sessions) => {
//     return sessions
//       .filter(session => session.is_heure_sup || session.is_partially_heure_sup)
//       .map(session => session.date.substring(8, 10)); // Extracting the day part from the date string
//   };

//   return (
//     <div className="p-4">
//       <div className="flex justify-between items-center mb-4">
//         <img src="logo.png" alt="Logo" className="h-12" />
//         <div className="text-center">
//           <h1 className="text-xl font-bold">République Algérienne Démocratique et Populaire</h1>
//           <h2 className="text-lg">Ministère de l'Enseignement Supérieur et de la Recherche Scientifique</h2>
//         </div>
//         <div className="text-center">
//           <h3 className="text-lg font-bold">Ecole Supérieure en Informatique 08 Mai 1945</h3>
//           <p>de Sidi Bel Abbes</p>
//         </div>
//       </div>

//       <div className="text-center mb-4">
//         <h4 className="text-lg font-bold">برنامج التدريس للسداسي الثالث ماستر أكاديمي</h4>
//         <p>تخصص نظام المعلومات و نظم دعم القرار</p>
//       </div>

//       <table className="w-full border bg-white">
//         <thead>
//           <tr>
//             <th className="border px-4 py-2 border-black bg-[#c9daf8]">Date et Jour</th>
//             <th className="border px-4 py-2 border-black bg-[#c9daf8]">Nombre des Heures</th>
//           </tr>
//         </thead>
//         <tbody>
//           {Object.keys(groupedByMonth).map((month, index) => (
//             <tr key={index}>
//               <td className="border px-4 py-2 border-black">
//                 <table className="w-full">
//                   <thead>
//                     <tr>
//                       <th className="bg-[#c9daf8] text-left px-2">Mois: {month}</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {groupedByMonth[month].weeks.map((week, weekIndex) => (
//                       <tr key={weekIndex}>
//                         <td className="flex flex-col gap-2 px-2 py-1">
//                           <p>Semaine {week.week_number}:</p>
//                           <p>{week.sessions.map(session => session.date.substring(8, 10)).join(', ')}</p>
//                           <p className="text-red-500">Heures Sup: {getSupDates(week.sessions).join(', ')}</p>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </td>
//               <td className="border border-black px-4 py-2">
//                 <table className="w-full">
//                   <thead>
//                     <tr>
//                       <th className="bg-[#c9daf8] text-left px-2">Heures</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {groupedByMonth[month].weeks.map((week, weekIndex) => (
//                       <tr key={weekIndex}>
//                         <td className="flex gap-2 px-2 py-1">
//                           <p>{week.Duration_sup}</p>
//                           <p>h</p>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </td>
//             </tr>
//           ))}
//           {/* Adding the new row for the monthly total duration */}
//           <tr>
//             <td className="border border-black px-4 py-2 font-bold bg-green-300 text-center" colSpan={1}>
//               Total mensuel des heures supplémentaires
//             </td>
//             <td className="border border-black px-4 py-2 font-bold bg-green-300">
//               {Object.values(data.total_duration_sup).reduce((total, total_duration_sup) => total + total_duration_sup, 0)} h
//             </td>
//           </tr>
//         </tbody>
//       </table>

//       <div className="mt-4 flex justify-between">
//         <button className="bg-blue-500 text-white px-4 py-2 rounded">Revenir au menu</button>
//         <button className="bg-blue-500 text-white px-4 py-2 rounded">Imprimer</button>
//         <div>
//           <span>Télécharger pdf</span>
//           <span>2.4 MB</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SchedulePage;



// _________________________________________________kljevherjbfcuegrbfzkevlcjeh
// import React from 'react';

// const SchedulePage = () => {
//   const data = {
//     "id": 3,
//     "teacher": 4,
//     "module": null,
//     "education": "De école",
//     "teacher_name": "jehgcfjvz ezbfkhef",
//     "grade": "lecteur a",
//     "weeks": [
//       {
//         "id": 145,
//         "week_number": 1,
//         "month": 4,
//         "start_date": "2024-04-01",
//         "end_date": "2024-04-06",
//         "Duration_sup": "4.00",
//         "sessions": [
//           {
//             "id": 1395,
//             "heure_debut": "14:00",
//             "heure_fin": "16:00",
//             "selectedDay": "Lundi",
//             "date": "2024-04-01",
//             "is_heure_sup": false,
//             "is_partially_heure_sup": false,
//             "duration_charge": null,
//             "duration_sup": null,
//             "enseignant": 4,
//             "semestre": 45,
//             "Departement": 2,
//             "Promo": 2,
//             "Section": 1,
//             "group": 1,
//             "module": 5,
//             "type_session": 1,
//             "salle": 1
//           },
//           // Add other sessions here...
//         ]
//       },
//       // Add other weeks here...
//     ],
//     "date_debut": "2024-04-01",
//     "date_fin": "2024-04-10",
//     "total_duration_sup": "16.00",
//     "monthly_duration_sup": {
//       "4": 16.0
//     }
//   };

//   const groupedByMonth = data.weeks.reduce((acc, week) => {
//     const month = week.month;
//     if (!acc[month]) {
//       acc[month] = { weeks: [], totalHours: 0 };
//     }
//     acc[month].weeks.push(week);
//     acc[month].totalHours += parseFloat(week.Duration_sup);
//     return acc;
//   }, {});

//   return (
//     <div className="p-4">
//       <div className="flex justify-between items-center mb-4">
//         <img src="logo.png" alt="Logo" className="h-12" />
//         <div className="text-center">
//           <h1 className="text-xl font-bold">République Algérienne Démocratique et Populaire</h1>
//           <h2 className="text-lg">Ministère de l'Enseignement Supérieur et de la Recherche Scientifique</h2>
//         </div>
//         <div className="text-center">
//           <h3 className="text-lg font-bold">Ecole Supérieure en Informatique 08 Mai 1945</h3>
//           <p>de Sidi Bel Abbes</p>
//         </div>
//       </div>

//       <div className="text-center mb-4">
//         <h4 className="text-lg font-bold">برنامج التدريس للسداسي الثالث ماستر أكاديمي</h4>
//         <p>تخصص نظام المعلومات و نظم دعم القرار</p>
//       </div>

//       <table className="w-full border bg-white">
//         <thead>
//           <tr>
//             <th className="border px-4 py-2 border-black bg-[#c9daf8]">Date et Jour</th>
//             <th className="border px-4 py-2 border-black bg-[#c9daf8]">Nombre des Heures</th>
//           </tr>
//         </thead>
//         <tbody>
//           {Object.keys(groupedByMonth).map((month, index) => (
//             <tr key={index}>
//               <td className="border px-4 py-2 border-black">
//                 <table className="w-full">
//                   <thead>
//                     <tr>
//                       <th className="bg-[#c9daf8] text-left px-2">Mois: {month}</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {groupedByMonth[month].weeks.map((week, weekIndex) => (
//                       <tr key={weekIndex}>
//                         <td className="flex gap-2 px-2 py-1">
//                           <p>Semaine {week.week_number}:</p>
//                           <p>{week.sessions.map(session => session.date).join(', ')}</p>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </td>
//               <td className="border border-black px-4 py-2">
//                 <table className="w-full">
//                   <thead>
//                     <tr>
//                       <th className="bg-[#c9daf8] text-left px-2">Heures</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {groupedByMonth[month].weeks.map((week, weekIndex) => (
//                       <tr key={weekIndex}>
//                         <td className="flex gap-2 px-2 py-1">
//                           <p>{week.Duration_sup}</p>
//                           <p>h</p>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </td>
//             </tr>
//           ))}
//           {/* Adding the new row for the monthly total duration */}
//           <tr>
//             <td className=" ml-1 border border-black px-4 py-2 text-left font-bold bg-green-300" colSpan={1}>
//               Total
//             </td>
//             <td className="border border-black px-4 py-2 font-bold bg-green-300">
//               {Object.values(data.total_duration_sup).reduce((total, total_duration_sup) => total + total_duration_sup, 0)} h
//             </td>
//           </tr>
//         </tbody>
//       </table>

//       <div className="mt-4 flex justify-between">
//         <button className="bg-blue-500 text-white px-4 py-2 rounded">Revenir au menu</button>
//         <button className="bg-blue-500 text-white px-4 py-2 rounded">Imprimer</button>
//         <div>
//           <span>Télécharger pdf</span>
//           <span>2.4 MB</span>
//         </div>
//       </div>
//     </div>
//   );
// };

//  export default SchedulePage;
// _____________________________zebcjdhv

// import React from 'react';

// const SchedulePage = () => {
//   const data = {
//     "id": 3,
//     "teacher": 4,
//     "module": null,
//     "education": "De école",
//     "teacher_name": "jehgcfjvz ezbfkhef",
//     "grade": "lecteur a",
//     "weeks": [
//       {
//         "id": 145,
//         "week_number": 1,
//         "month": 4,
//         "start_date": "2024-04-01",
//         "end_date": "2024-04-06",
//         "Duration_sup": "4.00",
//         "sessions": [
//           {
//             "id": 1395,
//             "heure_debut": "14:00",
//             "heure_fin": "16:00",
//             "selectedDay": "Lundi",
//             "date": "2024-04-01",
//             "is_heure_sup": false,
//             "is_partially_heure_sup": false,
//             "duration_charge": null,
//             "duration_sup": null,
//             "enseignant": 4,
//             "semestre": 45,
//             "Departement": 2,
//             "Promo": 2,
//             "Section": 1,
//             "group": 1,
//             "module": 5,
//             "type_session": 1,
//             "salle": 1
//           },
//           // Add other sessions here...
//         ]
//       },
//       // Add other weeks here...
//     ],
//     "date_debut": "2024-04-01",
//     "date_fin": "2024-04-10",
//     "total_duration_sup": "16.00",
//     "monthly_duration_sup": {
//       "4": 16.0
//     }
//   };

//   const groupedByMonth = data.weeks.reduce((acc, week) => {
//     const month = week.month;
//     if (!acc[month]) {
//       acc[month] = { weeks: [], totalHours: 0 };
//     }
//     acc[month].weeks.push(week);
//     acc[month].totalHours += parseFloat(week.Duration_sup);
//     return acc;
//   }, {});

//   const getDayFromDate = (dateString) => {
//     return dateString.substring(8, 10); // Extract the day part (last two characters)
//   };

//   return (
//     <div className="p-4">
//       <div className="flex justify-between items-center mb-4">
//         <img src="logo.png" alt="Logo" className="h-12" />
//         <div className="text-center">
//           <h1 className="text-xl font-bold">République Algérienne Démocratique et Populaire</h1>
//           <h2 className="text-lg">Ministère de l'Enseignement Supérieur et de la Recherche Scientifique</h2>
//         </div>
//         <div className="text-center">
//           <h3 className="text-lg font-bold">Ecole Supérieure en Informatique 08 Mai 1945</h3>
//           <p>de Sidi Bel Abbes</p>
//         </div>
//       </div>

//       <div className="text-center mb-4">
//         <h4 className="text-lg font-bold">برنامج التدريس للسداسي الثالث ماستر أكاديمي</h4>
//         <p>تخصص نظام المعلومات و نظم دعم القرار</p>
//       </div>

//       <table className="w-full border bg-white">
//         <thead>
//           <tr>
//             <th className="border px-4 py-2 border-black bg-[#c9daf8]">Date et Jour</th>
//             <th className="border px-4 py-2 border-black bg-[#c9daf8]">Nombre des Heures</th>
//           </tr>
//         </thead>
//         <tbody>
//           {Object.keys(groupedByMonth).map((month, index) => (
//             <tr key={index}>
//               <td className="border px-4 py-2 border-black">
//                 <table className="w-full">
//                   <thead>
//                     <tr>
//                       <th className="bg-[#c9daf8] text-left px-2">Mois: {month}</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {groupedByMonth[month].weeks.map((week, weekIndex) => (
//                       <tr key={weekIndex}>
//                         <td className="flex gap-2 px-2 py-1">
//                           <p>Semaine {week.week_number}:</p>
//                           <p>[{week.sessions.map(session => getDayFromDate(session.date)).join(', ')}]</p>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </td>
//               <td className="border border-black px-4 py-2">
//                 <table className="w-full">
//                   <thead>
//                     <tr>
//                       <th className="bg-[#c9daf8] text-left px-2">Heures</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {groupedByMonth[month].weeks.map((week, weekIndex) => (
//                       <tr key={weekIndex}>
//                         <td className="flex gap-2 px-2 py-1">
//                           <p>{week.Duration_sup}</p>
//                           <p>h</p>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </td>
//             </tr>
//           ))}
//           {/* Adding the new row for the monthly total duration */}
//           <tr>
//             <td className=" ml-1 border border-black px-4 py-2 text-left font-bold bg-green-300" colSpan={1}>
//               Total
//             </td>
//             <td className="border border-black px-4 py-2 font-bold bg-green-300">
//               {Object.values(data.total_duration_sup).reduce((total, total_duration_sup) => total + total_duration_sup)} h
//             </td>
//           </tr>
//         </tbody>
//       </table>

//       <div className="mt-4 flex justify-between">
//         <button className="bg-blue-500 text-white px-4 py-2 rounded">Revenir au menu</button>
//         <button className="bg-blue-500 text-white px-4 py-2 rounded">Imprimer</button>
//         <div>
//           <span>Télécharger pdf</span>
//           <span>2.4 MB</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SchedulePage;

// _________________________eknfgrhg
import React from 'react';
import { useLocation } from 'react-router-dom';
import logo from '../images/download.jpeg'
import { useState, useEffect } from 'react';
import axiosInstance from '../axios';
import { useParams } from 'react-router-dom';
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useReactToPrint } from "react-to-print";
import iconnext from "../images/next icon.svg";
import backicon from "../images/back icon.svg";
import printicon from '../images/imprimer.svg';
import pdfdow from '../images/pdf tel.svg';
import { useRef } from 'react';



const SchedulePage = () => {
  const location = useLocation();
  const { schedulerData } = location.state || {};
  const [name, setName] = useState('');
  const { teacherId } = useParams();
  const [loader, setLoader] = useState(false);



  const downloadPDF = () => {
    const capture = document.querySelector('.total');
    setLoader(true);

    html2canvas(capture, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const ratio = canvasWidth / canvasHeight;

      let imgWidth = pageWidth;
      let imgHeight = pageWidth / ratio;

      if (imgHeight > pageHeight) {
        imgHeight = pageHeight;
        imgWidth = pageHeight * ratio;
      }

      const xOffset = (pageWidth - imgWidth) / 2;
      const yOffset = (pageHeight - imgHeight) / 2;

      pdf.addImage(imgData, 'PNG', xOffset, yOffset, imgWidth, imgHeight);

      setLoader(false);
      pdf.save('ficheDePaie.pdf');
    });
  };

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'ficheDePaie',
    onAfterPrint: () => alert('Impression success')
  });



  console.log(teacherId)

  console.log('lamia', schedulerData)
  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        const teacherResponse = await axiosInstance.get(`users/${teacherId}`);
        setName(teacherResponse.data.full_name);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchTeacherData();
  }, [teacherId]);


  const groupedByMonth = schedulerData.weeks_with_sessions.reduce((acc, week) => {
    const month = week.month;
    if (!acc[month]) {
      acc[month] = { weeks: [], totalHours: 0 };
    }
    acc[month].weeks.push(week);
    acc[month].totalHours += parseFloat(week.Duration_sup);
    return acc;
  }, {});

  const getDayFromDate = (dateString) => {
    return dateString.substring(8, 10); // Extract the day part (last two characters)
  };
  const [userName, setUserName] = useState('');
  const [profilePhoto, setProfilePhoto] = useState('');
  const [role, setrole] = useState('');

  useEffect(() => {
    const name = localStorage.getItem('user_name');
    const photo = localStorage.getItem('profile_photo');
    const role = localStorage.getItem('role');
    if (name) setUserName(name);
    if (photo) setProfilePhoto(photo);
    if (role) setrole(role);
  }, []);

  return (
    <div  className='flex flex-col'>

      <div  className='header h-[10%] w-[82%] bg-white flex items-center justify-between fixed  '>
        <div className='ml-10 font-medium'> Vos enseignants</div>
        <div className='flex justify-between items-center  '>

          <div>
            <img src={profilePhoto} alt="Profile" className="h-[60px] w-[60px] rounded-full mr-2" />
          </div>
          <div className='mr-10 flex flex-col'>
            <div className='font-bold'>{userName}</div>
            <p className='text-purple-700 text-center font-medium'>{role}</p>

          </div>
        </div>
      </div>

      <div className="p-4 bg-white m-4 mt-[5rem] rounded-md">
        <div className="flex flex-row pt-8 pl-8 pb-2">
          <h2 className="font-bold text-black">
            Générer la fiche de paie de{" "}
          </h2>
          <p className="font-bold text-mypurple ml-2">{name}</p>
        </div>

        {/* <div className="text-center mb-4">
        <h4 className="text-lg font-bold">برنامج التدريس للسداسي الثالث ماستر أكاديمي</h4>
        <p>تخصص نظام المعلومات و نظم دعم القرار</p>
      </div> */}
       <div   ref={componentRef} className='total'>
       <div className="  mb-5 mt-[4.5rem] w-full">
          <img src={logo} alt="Logo" className="h-[100px] w-full " />


        </div>
        {/* <div>
          <p>nom:</p>
          <p>penom:</p>
        </div> */}
        <table className="w-full border bg-white">
          <thead>
            <tr>
              <th className="border px-4 py-2 border-black bg-[#c9daf8]">Date et Jour</th>
              <th className="border px-4 py-2 border-black bg-[#c9daf8]">Nombre des Heures</th>
            </tr>
          </thead>
          <tbody>
            {Object.keys(groupedByMonth).map((month, index) => (
              <tr key={index}>
                <td className="border px-4 py-2 border-black">
                  <table className="w-full mt-[-1.5rem] ">
                    <thead>
                      <tr>
                        <th className="bg-[#c9daf8] text-left px-2">Mois: {month}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {groupedByMonth[month].weeks.map((week, weekIndex) => (
                        <tr key={weekIndex}>
                          <td className="flex gap-2 px-2 py-1">
                            <p>Semaine {week.week_number}:</p>
                            <p>[ {week.sessions.map(session => getDayFromDate(session.date)).join(', ')} ]</p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </td>
                <td className="border border-black px-4 py-2">
                  <table className="w-full ">
                    <thead>
                      <tr>
                        <th className="bg-[#c9daf8] text-left px-2">Heures</th>
                      </tr>
                    </thead>
                    <tbody>
                      {groupedByMonth[month].weeks.map((week, weekIndex) => (
                        <tr key={weekIndex}>
                          <td className="flex gap-2 px-2 py-1">
                            <p>{week.Duration_sup}</p>
                            <p>h</p>
                          </td>
                        </tr>
                      ))}
                      <tr className='flex '>
                        {/* <td className="border border-black px-4 py-2 text-left font-bold bg-green-300">
                        Durée mensuelle
                      </td> */}
                        <p className='font-bold '> Durée mensuelle : </p>
                        <p className="">
                          {/* {Object.values(schedulerData.monthly_duration_sup).reduce((total, monthly_duration_sup) => total + monthly_duration_sup)} h */}
                          {groupedByMonth[month].totalHours} h
                        </p>
                      </tr>

                    </tbody>
                  </table>
                </td>
              </tr>
            ))}
            {/* Adding the new row for the monthly total duration */}
            <tr>
              <td className=" ml-1 border border-black px-4 py-2 text-left font-bold bg-green-300" colSpan={1}>
                Total
              </td>
              <td className="border border-black px-4 py-2 font-bold bg-green-300">
                {/* {Object.values(schedulerData.total_duration_sup).reduce((total, total_duration_sup) => total + total_duration_sup)} h */}
                {schedulerData.weeks_with_sessions.reduce((total, week) => total + week.Duration_sup, 0)} h

              </td>
            </tr>
          </tbody>
        </table>
       </div>

        {/* <div className="mt-4 flex justify-between">
          <button className="bg-blue-500 text-white px-4 py-2 rounded">Revenir au menu</button>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">Imprimer</button>
          <div>
            <span>Télécharger pdf</span>
            <span>2.4 MB</span>
          </div>
        </div> */}
      </div>
      <div className="flex ml-[15rem]">
            <button className="flex w-[20%] text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4 items-center">
              <img src={backicon} alt="Revenir au menu" className="p-2 w-[35%]" />
              Revenir au menu
            </button>
            <button onClick={handlePrint} className="flex flex-row text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4 items-center">
              <img src={printicon} alt="Imprimer" className="p-2 w-[55%]" />
              Imprimer
            </button>
            <button className="flex-col text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4 items-center" onClick={downloadPDF} disabled={loader}>
              <img src={pdfdow} alt="Téléchargement" className="p-2 w-[35%]" />
              {loader ? (
                <span>Téléchargement</span>
              ) : (
                <span>Télécharger</span>
              )}
            </button>
          </div>
    </div>

  );
};

export default SchedulePage;


