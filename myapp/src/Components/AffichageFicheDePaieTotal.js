// import React from "react";
// import iconnext from "../images/next icon.svg";
// import DatePicker from "react-datepicker";
// import { useState, useRef } from "react";
// import backicon from "../images/back icon.svg";
// import printicon from '../images/imprimer.svg';
// import pdfdow from '../images/pdf tel.svg';
// import logo from "../images/horapay logo.svg";
// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";
// import { useReactToPrint } from "react-to-print";


// function AffichageFicheDePaieTotal() {
//   const [loader, setLoader] = useState(false);
//   const [dateStart, setDateStart] = useState(null);
//   const [dateEnd, setDateEnd] = useState(null);

//   const downloadPDF = () => {
//     const capture = document.querySelector('.paiement-table');
//     setLoader(true);

//     html2canvas(capture, { scale: 2 }).then((canvas) => {
//       const imgData = canvas.toDataURL('image/png');
//       const pdf = new jsPDF('p', 'mm', 'a4');
//       const pageWidth = pdf.internal.pageSize.getWidth();
//       const pageHeight = pdf.internal.pageSize.getHeight();

//       // Calculate the dimensions to fit the PDF page
//       const canvasWidth = canvas.width;
//       const canvasHeight = canvas.height;
//       const ratio = canvasWidth / canvasHeight;

//       let imgWidth = pageWidth;
//       let imgHeight = pageWidth / ratio;

//       if (imgHeight > pageHeight) {
//         imgHeight = pageHeight;
//         imgWidth = pageHeight * ratio;
//       }

//       // Center the image on the PDF page
//       const xOffset = (pageWidth - imgWidth) / 2;
//       const yOffset = (pageHeight - imgHeight) / 2;

//       pdf.addImage(imgData, 'PNG', xOffset, yOffset, imgWidth, imgHeight);

//       setLoader(false);
//       pdf.save('ficheDePaie.pdf');
//     });
//   };
//   const [date1, setDate1] = useState(null);
//   const teachersData = [
//     {
//       n: '1',
//       designation: 'Aced Mohammed Reda',
//       n_compte: '6489265',
//       qualification: 'MAA',
//       prix_unitaire: '750',
//       nbr_heure: '66',
//       total_final: '78704',
//       s_s: '0',
//       impot_sur_revenu_brut: '329890',
//       montant_debite: '6705',
//       montant_net: '852953',
//       duree: 'du 2017-09-17 au 2017-12-21'
//     },
//     {
//       n: '1',
//       designation: 'Aced Mohammed Reda',
//       n_compte: '6489265',
//       qualification: 'MAA',
//       prix_unitaire: '750',
//       nbr_heure: '66',
//       total_final: '78704',
//       s_s: '0',
//       impot_sur_revenu_brut: '329890',
//       montant_debite: '6705',
//       montant_net: '852953',
//       duree: 'du 2017-09-17 au 2017-12-21'
//     },
//   ]
//   const sum_total_final = teachersData.reduce((acc, item) => acc + item.total_final, 0);
//   const sum_impot_sur_revenu_brut = teachersData.reduce((acc, item) => acc + item.impot_sur_revenu_brut, 0);
//   const sum_montant_debite = teachersData.reduce((acc, item) => acc + item.montant_debite, 0);

//   const sum_montant_net = teachersData.reduce((acc, item) => acc + item.montant_net, 0);

//   const componentRef = useRef();
//   const handlePrint = useReactToPrint({
//     content: () => componentRef.current,
//     documentTitle: 'ficheDePaie',
//     onAfterPrint: () => alert('Impression success')
//   });



//   return (
//     <div className="w-full h-full  bg-mybabyblue2">
//       <div className="text-md flex flex-row items-center pt-3 pl-3 ">
//         <span className="text-mygrey flex  ">
//           <h2 className="mr-2">Vos enseignants</h2>
//           <img src={iconnext} alt="Vos enseignants" className="w-2" />
//         </span>
//         <span className="text-mypurple ml-2 ">
//           Paiement
//         </span>
//       </div>
//       <div className="w-full items-center  h-screen p-[1%]">
//         <div className="w-[98%] h-full items-center bg-white m-[1%] border border-white rounded-md">
//           {/* <div className="grid grid-cols-3 gap-2  pl-10 p-2">
//             <div className="w-[80%] grid grid-cols-3 gap-2 ">
//               <p className="pt-[10%]">Jour début</p>
//               <DatePicker
//                 selected={date1}
//                 onChange={(date) => setDate1(date)}
//                 dateFormat="dd/MM/yyyy"
//                 className="border border-mybabygrey rounded-md h-[60%] pb-4 w-[200%] bg-mybabyblue2"
//               />
//             </div>
//             <div className=" w-[80%] grid grid-cols-3 gap-2">
//               <p className="pt-[10%]">Jour fin</p>
//               <DatePicker
//                 selected={date1}
//                 onChange={(date) => setDate1(date)}
//                 dateFormat="dd/MM/yyyy"
//                 className="border border-mybabygrey rounded-md h-[60%] pb-4 w-[200%] bg-mybabyblue2"
//               />
//             </div>
//           </div> */}
//              <div className="flex justify-between">
//                 <div className="mt-[1rem] mb-[2rem] ml-[1rem]">
//                   <label>Jour début</label>
//                   <input
//                     type="date"
//                     value={dateStart}
//                     onChange={(e) => setDateStart(e.target.value)}
//                     className="appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md ml-[0.5rem] text-[#8C8CA1] outline-none"
//                   />
//                 </div>
//                 <div className="mt-[1rem] mb-[2rem] ml-[-2.5rem]">
//                   <label>Jour fin</label>
//                   <input
//                     type="date"
//                     value={dateEnd}
//                     onChange={(e) => setDateEnd(e.target.value)}
//                     className="ml-[1.5rem] appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md text-[#8C8CA1] outline-none"
//                   />
//                 </div>
//                 <div className="bg-purple-900 text-white w-[200px] h-[44px] border-2 rounded-md text-center hover:bg-white hover:text-mypurple hover:border-purple-900 mt-4 flex items-center justify-center mr-[2rem] ">
//                   <button onClick={console.log('genere')} className="my-[1rem]">Générer</button>
//                 </div>
//               </div>
//           {/*here the printed div starts */}
//           <div ref={componentRef} className="top-[10%] ">
//             <div className="paiement-table" >
//               <div className="flex justify-center ">
//                 <div className="items-center p-[2%]">
//                   {/* <div className="flex-row flex py-[2%] px-[20%] items-center">
//                 <img src={logo} alt="logo" className="w-[15%] h-[15%] m-[5%]" />
//                 <div className="items-center flex-1 text-xl">
//                   <p>Republique Algerienne</p>
//                   <p className="text-right">الجمهورية الجزائرية</p>
//                   <p>Ministére d'enseignement sup</p>
//                   <p className="text-right">وزارة التعليم العالي</p>
//                 </div>
//               </div> */}
//                   {/* <div className="flex flex-row py-[2%] px-[30%] gap-10">
//                 <p>ecole superieure d'informatique 8 mai 1945</p>
//                 <p className="text-right">
//                   المدرسة العليا للاعلام الالي 8 ماي 1945
//                 </p>
//               </div> */}
//                   <div className=" ">
//                     <p className="text-center font-bold mb-[3rem]">Listes Des Salires des Enseignants </p>
//                   </div>
//                   <table className="border border-black">
//                     <thead className="border border-l-3 border-black">
//                       <tr>
//                         <th className="border border-l border-black">N</th>
//                         <th className="border border-l border-black">Designation du beneficataire</th>
//                         <th className="border border-l border-black">N compte</th>
//                         <th className="border border-l border-black">Qualification</th>
//                         <th className="border border-l border-black">Prix unitaire</th>
//                         <th className="border border-l border-black">Nombre d'heures</th>
//                         <th className="border border-l border-black">Total final</th>
//                         <th className="border border-l border-black">S.S</th>
//                         <th className="border border-l border-black">Impot sur le revenu brut</th>
//                         <th className="border border-l border-black">Montant debite</th>
//                         <th className="border border-l border-black">Montant net</th>
//                         <th className="border border-l border-black">Duree</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {teachersData.map((item, index) => (
//                         <tr className="border border-l border-black">
//                           <td className="text-center border border-l border-black">{item.n}</td>
//                           <td className="text-center border border-l border-black">{item.designation}</td>
//                           <td className="text-center border border-l border-black">{item.n_compte}</td>
//                           <td className="text-center border border-l border-black">{item.qualification}</td>
//                           <td className="text-center border border-l border-black">{item.prix_unitaire}</td>
//                           <td className="text-center border border-l border-black">{item.nbr_heure}</td>
//                           <td className="text-center border border-l border-black">{item.total_final}</td>
//                           <td className="text-center border border-l border-black">{item.s_s}</td>
//                           <td className="text-center border border-l border-black">{item.impot_sur_revenu_brut}</td>
//                           <td className="text-center border border-l border-black">{item.montant_debite}</td>
//                           <td className="text-center border border-l border-black">{item.montant_net}</td>
//                           <td className="text-center border border-l border-black">{item.duree}</td>
//                         </tr>
//                       ))}
//                       <tr className=" font-bold">

//                         <td className="py-2 px-4">Montant Total</td>
//                         <td className="py-2 px-4"></td>
//                         <td className="py-2 px-4"></td>
//                         <td className="py-2 px-4"></td>
//                         <td className="py-2 px-4"></td>
//                         <td className="py-2 px-4 border border-black">{sum_total_final}</td>

//                         <td className="py-2 px-4 ">{sum_impot_sur_revenu_brut}</td>
//                         <td className="py-2 px-4"></td>

//                         <td className="py-2 px-4 border border-black">{sum_montant_debite}</td>

//                         <td className="py-2 px-4 border border-black">{sum_montant_net}</td>
//                         <td className="py-2 px-4"></td>
//                       </tr>

//                     </tbody>
//                   </table>

//                 </div>
//               </div></div></div>
//           {/*here it ends */}
//           <div className="flex ml-[38%]">
//             <button className="flex w-[20%] text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4">
//               <img src={backicon} alt="Revenir au menu" className="p-2 w-[35%]" />
//               Revenir au menu
//             </button>
//             <button onClick={handlePrint}
//               className="flex flex-row  text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4">

//               <img src={printicon} alt="Imprimer" className="p-2 w-[55%]" />
//               Imprimer

//             </button>
//             <button
//               className="flex-col text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4"
//               onClick={downloadPDF}
//               disabled={loader}
//             >
//               <img src={pdfdow} alt="Telechargement" className="p-2 w-[35%]" />
//               {loader ? (
//                 <span>Telechargement</span>
//               ) : (
//                 <span>Telecharger</span>
//               )}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
// export default AffichageFicheDePaieTotal;
// import React, { useState, useRef } from 'react';
// import axios from 'axios';
// import iconnext from "../images/next icon.svg";
// import backicon from "../images/back icon.svg";
// import printicon from '../images/imprimer.svg';
// import pdfdow from '../images/pdf tel.svg';
// import logo from "../images/horapay logo.svg";
// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";
// import { useReactToPrint } from "react-to-print";
// import axiosInstance from '../axios';

// function AffichageFicheDePaieTotal() {
//   const [loader, setLoader] = useState(false);
//   const [dateStart, setDateStart] = useState(null);
//   const [dateEnd, setDateEnd] = useState(null);
//   const [teachersData, setTeachersData] = useState([]);
//   const [sumTotalFinal, setSumTotalFinal] = useState(0);
//   const [sumImpotSurRevenuBrut, setSumImpotSurRevenuBrut] = useState(0);
//   const [sumMontantDebite, setSumMontantDebite] = useState(0);
//   const [sumMontantNet, setSumMontantNet] = useState(0);

//   const downloadPDF = () => {
//     const capture = document.querySelector('.paiement-table');
//     setLoader(true);

//     html2canvas(capture, { scale: 2 }).then((canvas) => {
//       const imgData = canvas.toDataURL('image/png');
//       const pdf = new jsPDF('p', 'mm', 'a4');
//       const pageWidth = pdf.internal.pageSize.getWidth();
//       const pageHeight = pdf.internal.pageSize.getHeight();

//       const canvasWidth = canvas.width;
//       const canvasHeight = canvas.height;
//       const ratio = canvasWidth / canvasHeight;

//       let imgWidth = pageWidth;
//       let imgHeight = pageWidth / ratio;

//       if (imgHeight > pageHeight) {
//         imgHeight = pageHeight;
//         imgWidth = pageHeight * ratio;
//       }

//       const xOffset = (pageWidth - imgWidth) / 2;
//       const yOffset = (pageHeight - imgHeight) / 2;

//       pdf.addImage(imgData, 'PNG', xOffset, yOffset, imgWidth, imgHeight);

//       setLoader(false);
//       pdf.save('ficheDePaie.pdf');
//     });
//   };

//   const componentRef = useRef();
//   const handlePrint = useReactToPrint({
//     content: () => componentRef.current,
//     documentTitle: 'ficheDePaie',
//     onAfterPrint: () => alert('Impression success')
//   });

//   const fetchData = async () => {
//     if (!dateStart || !dateEnd) {
//       alert('Veuillez sélectionner les dates de début et de fin.');
//       return;
//     }

//     try {
//       const response = await axiosInstance.get(`generate-payment-total/?date_debut=${dateStart}&date_fin=${dateEnd}`);

//     console.log(response.data);
//       const data = response.data;
//       setTeachersData(data.teachers);
//       setSumTotalFinal(data.teachers.reduce((acc, item) => acc + item.total_final, 0));
//       setSumImpotSurRevenuBrut(data.teachers.reduce((acc, item) => acc + item.impot_sur_revenu_brut, 0));
//       setSumMontantDebite(data.teachers.reduce((acc, item) => acc + item.montant_debite, 0));
//       setSumMontantNet(data.teachers.reduce((acc, item) => acc + item.montant_net, 0));
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     }
//   };

//   return (
//     <div className="w-full h-full bg-mybabyblue2">
//       <div className="text-md flex flex-row items-center pt-3 pl-3">
//         <span className="text-mygrey flex">
//           <h2 className="mr-2">Vos enseignants</h2>
//           <img src={iconnext} alt="Vos enseignants" className="w-2" />
//         </span>
//         <span className="text-mypurple ml-2">
//           Paiement
//         </span>
//       </div>
//       <div className="w-full items-center h-screen p-[1%]">
//         <div className="w-[98%] h-full items-center bg-white m-[1%] border border-white rounded-md">
//           <div className="flex justify-between">
//             <div className="mt-[1rem] mb-[2rem] ml-[1rem]">
//               <label>Jour début</label>
//               <input
//                 type="date"
//                 value={dateStart}
//                 onChange={(e) => setDateStart(e.target.value)}
//                 className="appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md ml-[0.5rem] text-[#8C8CA1] outline-none"
//               />
//             </div>
//             <div className="mt-[1rem] mb-[2rem] ml-[-2.5rem]">
//               <label>Jour fin</label>
//               <input
//                 type="date"
//                 value={dateEnd}
//                 onChange={(e) => setDateEnd(e.target.value)}
//                 className="ml-[1.5rem] appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md text-[#8C8CA1] outline-none"
//               />
//             </div>
//             <div className="bg-purple-900 text-white w-[200px] h-[44px] border-2 rounded-md text-center hover:bg-white hover:text-mypurple hover:border-purple-900 mt-4 flex items-center justify-center mr-[2rem]">
//               <button onClick={fetchData} className="my-[1rem]">Générer</button>
//             </div>
//           </div>
//           <div ref={componentRef} className="top-[10%]">
//             <div className="paiement-table">
//               <div className="flex justify-center">
//                 <div className="items-center p-[2%]">
//                   <div className="">
//                     <p className="text-center font-bold mb-[3rem]">Listes Des Salaires des Enseignants</p>
//                   </div>
//                   <table className="border border-black">
//                     <thead className="border border-l-3 border-black">
//                       <tr>
//                         <th className="border border-l border-black">N</th>
//                         <th className="border border-l border-black">Designation du bénéficiaire</th>
//                         <th className="border border-l border-black">N compte</th>
//                         <th className="border border-l border-black">Qualification</th>
//                         <th className="border border-l border-black">Prix unitaire</th>
//                         <th className="border border-l border-black">Nombre d'heures</th>
//                         <th className="border border-l border-black">Total final</th>
//                         <th className="border border-l border-black">S.S</th>
//                         <th className="border border-l border-black">Impôt sur le revenu brut</th>
//                         <th className="border border-l border-black">Montant débité</th>
//                         <th className="border border-l border-black">Montant net</th>
//                         <th className="border border-l border-black">Durée</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {teachersData.map((item, index) => (
//                         <tr className="border border-l border-black" key={index}>
//                           <td className="text-center border border-l border-black">{item.n}</td>
//                           <td className="text-center border border-l border-black">{item.designation}</td>
//                           <td className="text-center border border-l border-black">{item.n_compte}</td>
//                           <td className="text-center border border-l border-black">{item.qualification}</td>
//                           <td className="text-center border border-l border-black">{item.prix_unitaire}</td>
//                           <td className="text-center border border-l border-black">{item.nbr_heure}</td>
//                           <td className="text-center border border-l border-black">{item.total_final}</td>
//                           <td className="text-center border border-l border-black">{item.s_s}</td>
//                           <td className="text-center border border-l border-black">{item.impot_sur_revenu_brut}</td>
//                           <td className="text-center border border-l border-black">{item.montant_debite}</td>
//                           <td className="text-center border border-l border-black">{item.montant_net}</td>
//                           <td className="text-center border border-l border-black">{item.duree}</td>
//                         </tr>
//                       ))}
//                       <tr className="font-bold">
//                         <td className="py-2 px-4">Montant Total</td>
//                         <td className="py-2 px-4"></td>
//                         <td className="py-2 px-4"></td>
//                         <td className="py-2 px-4"></td>
//                         <td className="py-2 px-4"></td>
//                         <td className="py-2 px-4"></td>
//                         <td className="py-2 px-4 border border-black">{sumTotalFinal}</td>
//                         <td className="py-2 px-4"></td>
//                         <td className="py-2 px-4">{sumImpotSurRevenuBrut}</td>
//                         <td className="py-2 px-4 border border-black">{sumMontantDebite}</td>
//                         <td className="py-2 px-4 border border-black">{sumMontantNet}</td>
//                         <td className="py-2 px-4"></td>
//                       </tr>
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="flex ml-[38%]">
//             <button className="flex w-[20%] text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4">
//               <img src={backicon} alt="Revenir au menu" className="p-2 w-[35%]" />
//               Revenir au menu
//             </button>
//             <button onClick={handlePrint} className="flex flex-row text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4">
//               <img src={printicon} alt="Imprimer" className="p-2 w-[55%]" />
//               Imprimer
//             </button>
//             <button className="flex-col text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4" onClick={downloadPDF} disabled={loader}>
//               <img src={pdfdow} alt="Téléchargement" className="p-2 w-[35%]" />
//               {loader ? (
//                 <span>Téléchargement</span>
//               ) : (
//                 <span>Télécharger</span>
//               )}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AffichageFicheDePaieTotal;

import React, { useState, useRef } from 'react';
import axios from 'axios';
import iconnext from "../images/next icon.svg";
import backicon from "../images/back icon.svg";
import printicon from '../images/imprimer.svg';
import pdfdow from '../images/pdf tel.svg';
import logo from "../images/horapay logo.svg";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useReactToPrint } from "react-to-print";
import axiosInstance from '../axios';

function AffichageFicheDePaieTotal() {
  const [loader, setLoader] = useState(false);
  const [dateStart, setDateStart] = useState(null);
  const [dateEnd, setDateEnd] = useState(null);
  const [teachersData, setTeachersData] = useState([]);
  const [sumTotalFinal, setSumTotalFinal] = useState(0);

  const downloadPDF = () => {
    const capture = document.querySelector('.paiement-table');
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

  const fetchData = async () => {
    if (!dateStart || !dateEnd) {
      alert('Veuillez sélectionner les dates de début et de fin.');
      return;
    }

    try {
      const response = await axiosInstance.get(`generate-payment-total/?date_debut=${dateStart}&date_fin=${dateEnd}`);
      console.log(response.data)
      const data = response.data;
      const teachers = data.filter(item => item.teacher_name != null);
      const totalFinal = teachers.reduce((acc, item) => acc + item.total, 0);

      setTeachersData(teachers);
      setSumTotalFinal(totalFinal);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <div className="w-full h-full bg-mybabyblue2">
      <div className="text-md flex flex-row items-center pt-3 pl-3">
        <span className="text-mygrey flex">
          <h2 className="mr-2">Vos enseignants</h2>
          <img src={iconnext} alt="Vos enseignants" className="w-2" />
        </span>
        <span className="text-mypurple ml-2">
          Paiement
        </span>
      </div>
      <div className="w-full items-center h-screen p-[1%]">
        <div className="w-[98%] h-full items-center bg-white m-[1%] border border-white rounded-md">
          <div className="flex justify-between">
            <div className="mt-[1rem] mb-[2rem] ml-[1rem]">
              <label>Jour début</label>
              <input
                type="date"
                value={dateStart}
                onChange={(e) => setDateStart(e.target.value)}
                className="appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md ml-[0.5rem] text-[#8C8CA1] outline-none"
              />
            </div>
            <div className="mt-[1rem] mb-[2rem] ml-[-2.5rem]">
              <label>Jour fin</label>
              <input
                type="date"
                value={dateEnd}
                onChange={(e) => setDateEnd(e.target.value)}
                className="ml-[1.5rem] appearance-none px-[2rem] py-[0.5rem] bg-[#ECF1F4] rounded-md text-[#8C8CA1] outline-none"
              />
            </div>
            <div className="bg-purple-900 text-white w-[200px] h-[44px] border-2 rounded-md text-center hover:bg-white hover:text-mypurple hover:border-purple-900 mt-4 flex items-center justify-center mr-[2rem]">
              <button onClick={fetchData} className="my-[1rem]">Générer</button>
            </div>
          </div>
          <div ref={componentRef} className="top-[10%]">
            <div className="paiement-table">
              <div className="flex justify-center">
                <div className="items-center p-[2%]">
                  <div className="">
                    <p className="text-center font-bold mb-[3rem]">Listes Des Salaires des Enseignants</p>
                  </div>
                  <table className="border border-black">
                    <thead className="border border-l-3 border-black">
                      <tr className='bg-mybabyblue'>
                        <th className="border border-l border-black ">N</th>
                        <th className="border border-l border-black">Designation du bénéficiaire</th>
                        <th className="border border-l border-black">N compte</th>
                        <th className="border border-l border-black">Qualification</th>
                        <th className="border border-l border-black">Prix unitaire</th>
                        <th className="border border-l border-black">Nombre d'heures</th>
                        <th className="border border-l border-black">Total final</th>
                        <th className="border border-l border-black">Durée</th>

                      </tr>
                    </thead>
                    <tbody>
                      {teachersData && teachersData.length > 0 ? (
                        teachersData.map((item, index) => (
                          <tr className="border border-l border-black" key={index}>
                            <td className="text-center border border-l border-black">{index + 1}</td>
                            <td className="text-center border border-l border-black">{item.teacher_name}</td>
                            <td className="text-center border border-l border-black">{item.ccp_cle}</td>
                            <td className="text-center border border-l border-black">{item.grade}</td>
                            <td className="text-center border border-l border-black">{item.prix_heure}</td>
                            <td className="text-center border border-l border-black">{item.total_duration_sup}</td>
                            <td className="text-center border border-l border-black">{item.total}</td>
                            <td className="text-center border border-l border-black">
                             du {`${item.date_debut} au ${item.date_fin}`}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="7" className="text-center py-4">Aucune donnée disponible</td>
                        </tr>
                      )}
                      <tr className="font-bold bg-green-300">
                        <td className="py-2 px-4">Total</td>
                        <td className="py-2 px-4"></td>
                        <td className="py-2 px-4"></td>
                        <td className="py-2 px-4"></td>
                        <td className="py-2 px-4"></td>
                        <td className="py-2 px-4 border border-black"></td>
                        <td className="py-2 px-4 border border-black ">{sumTotalFinal}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          <div className="flex ml-[38%]">
            <button className="flex w-[20%] text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4">
              <img src={backicon} alt="Revenir au menu" className="p-2 w-[35%]" />
              Revenir au menu
            </button>
            <button onClick={handlePrint} className="flex flex-row text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4">
              <img src={printicon} alt="Imprimer" className="p-2 w-[55%]" />
              Imprimer
            </button>
            <button className="flex-col text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4" onClick={downloadPDF} disabled={loader}>
              <img src={pdfdow} alt="Téléchargement" className="p-2 w-[35%]" />
              {loader ? (
                <span>Téléchargement</span>
              ) : (
                <span>Télécharger</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AffichageFicheDePaieTotal;
