import React from "react";
import iconnext from "../photos/next icon.svg";
import logo from "../photos/logoEsi.svg";
import backicon from '../photos/back icon.svg';
import printicon from '../photos/imprimer.svg';
import pdfdow from '../photos/pdf tel.svg';
import { useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function ConsulterFicheDePaie() {
  const days=[
    {
      week1:'2',
      week2:'9',
      week3:'7',
      week4:'3',
      week5:'5',
      week6:'4',
    }
  ]
  const hours=[
    {
      week1:'2.0',
      week2:'9.0',
      week3:'7.0',
      week4:'3.0',
      week5:'5.0',
      week6:'4.0',
    }
  ]
  const [loader, setLoader] = useState(false);
 
  const downloadPDF = () => {
    const capture = document.querySelector('.paiement-table');
    setLoader(true);
    html2canvas(capture).then((canvas) => {
      const imgData = canvas.toDataURL('img/png');
      const doc = new jsPDF('p', 'mm', 'a4');
      const componentWidth = doc.internal.pageSize.getWidth();
      const componentHeight = doc.internal.pageSize.getHeight();
      doc.addImage(imgData, 'PNG', 0, 0, componentWidth, componentHeight);
      setLoader(false);
      doc.save('ficheDePaie.pdf');
    });
  };
{/* const downloadPDF = () => {
    const capture = document.querySelector('.paiement-table');
    setLoader(true);

    html2canvas(capture, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      // Calculate the dimensions to fit the PDF page
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const ratio = canvasWidth / canvasHeight;
      
      let imgWidth = pageWidth;
      let imgHeight = pageWidth / ratio;

      if (imgHeight > pageHeight) {
        imgHeight = pageHeight;
        imgWidth = pageHeight * ratio;
      }

      // Center the image on the PDF page
      const xOffset = (pageWidth - imgWidth) / 2;
      const yOffset = (pageHeight - imgHeight) / 2;

      pdf.addImage(imgData, 'PNG', xOffset, yOffset, imgWidth, imgHeight);

      setLoader(false);
      pdf.save('ficheDePaie.pdf');
    }); 
  };

*/}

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
      <div className="w-full items-center  h-full p-[1%]">
        <div className="w-[98%] h-full items-center bg-white m-[1%] border border-white rounded-md">
          <div className="flex flex-row pt-8 pl-8 pb-2">
            <h2 className="font-bold text-black">
              Générer la fiche de paie de{" "}
            </h2>
            <p className="font-bold text-mypurple ml-2">Mokaddem Sara</p>
          </div>
          {/*here the printed pdf starts */}
          <div className="paiement-table" >
          <div className="flex justify-center w-1000px ">
            <div className="items-center p-[2%]">
              <div className="flex-row flex py-[2%] items-center">
                <img src={logo} alt="logo" className="w-[25%] h-[25%] m-[5%]" />
                <div className="items-center flex-1 text-xl">
                  <p>Republique Algerienne</p>
                  <p className="text-right">الجمهورية الجزائرية</p>
                  <p>Ministére d'enseignement sup</p>{/**here data */}
                  <p className="text-right">وزارة التعليم العالي</p>{/**here data */}
                </div>
              </div>
              <div className="flex flex-row py-[2%] gap-10">
                <p>ecole superieure d'informatique 8 mai 1945</p>{/**here data */}
                <p className="text-right">{/**here data */}
                  المدرسة العليا للاعلام الالي 8 ماي 1945
                </p>
              </div>
              <div className="py-[2%] text-center">
                <p>بطاقة التعليمات لتصفية تعويضاتىالساعات الاضافية </p>
                <p>للاساتذة الدائمين</p> {/* here you need to add data */}
              </div>
              <div dir="rtl" className="py-[10%] grid grid-cols-2">
                <div className=" grid grid-rows-3  px-[5%]">
                  <div className="flex ">
                    <div className="flex flex-row">
                      <p className="mr-2">الإسم:</p>
                      <p>سارة</p>{/**here data */}
                    </div>
                  </div>
                  <div className="flex ">
                    <div className="flex flex-row">
                      <p className="mr-2">الهيئة المستخدمة الأصلية:</p>
                      <p></p>{/**here data */}
                    </div>
                  </div>
                  <div className="flex ">
                    <div className="flex flex-row">
                      <p className="mr-2">نوع التدريس:</p>
                      <p></p>{/**here data */}
                    </div>
                  </div>
                </div>
                <div className=" grid grid-rows-3 px-[5%]">
                  <div className="flex ">
                    <div className="flex flex-row">
                      <p className="mr-2">اللقب:</p>
                      <p>مقدم</p>{/**here data */}
                    </div>
                  </div>
                  <div className="flex ">
                    <div className="flex flex-row">
                      <p className="mr-2">الرتبة:</p>
                      <p></p>{/**here data */}
                    </div>
                  </div>
                  <div className="flex ">
                    <div className="flex flex-row">
                      <p className="mr-2">المقياس المدرس:</p>
                      <p></p>{/**here data */}
                    </div>
                  </div>
                </div>
              </div>
              <div dir="rtl" className="flex w-full  ">
                <div>
                  <table className="gap-0 border border-black">
                    <thead className="border border-b border-black">
                      <tr>
                        <th className="w-[70%] border border-l border-black">اليوم والتاريخ</th>
                        <th className="w-[70%] border border-l border-black">عدد الساعات</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr >{/**we need to loop this <tr> in order to have multiple monthes */}
                        <td className="flex ">
                          <table>
                            <thead>
                              <tr>
                                <th className="flex">
                                  <p>شهر </p>
                                  <p>سبتمبر</p>{/**here data */}
                                  <p>:</p>
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {days.map((item, index) => (
                                <tr >
                                  <td className="flex">
                                    <p>الاسبوع 1 : </p>
                                    <p>{item.week1}</p>
                                  </td>
                                  <td className="flex">
                                    <p>الاسبوع 2 : </p>
                                    <p>{item.week2}</p>
                                  </td>
                                  <td className="flex">
                                    <p>الاسبوع 3 : </p>
                                    <p>{item.week3}</p>
                                  </td>
                                  <td className="flex">
                                    <p>الاسبوع 4 : </p>
                                    <p>{item.week4}</p>
                                  </td>
                                  <td className="flex">
                                    <p>الاسبوع 5 : </p>
                                    <p>{item.week5}</p>
                                  </td>
                                  <td className="flex">
                                    <p>الاسبوع 6 : </p>
                                    <p>{item.week6}</p>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </td>
                        <td className=" border-r border-black">
                          <table>
                            <thead>
                              <tr>
                                <th></th>
                              </tr>
                            </thead>
                            <tbody>
                              {hours.map((item, index) => (
                                <tr >
                                  <td className="flex">
                                    <p>{item.week1}</p>
                                    <p>ساعات</p>
                                  </td>
                                  <td className="flex">
                                    <p>{item.week2}</p>
                                    <p>ساعات</p>
                                  </td>
                                  <td className="flex">
                                    <p>{item.week3}</p>
                                    <p>ساعات</p>
                                  </td>
                                  <td className="flex">
                                    <p>{item.week4}</p>
                                    <p>ساعات</p>
                                  </td>
                                  <td className="flex">
                                    <p>{item.week5}</p>
                                    <p>ساعات</p>
                                  </td>
                                  <td className="flex">
                                    <p>{item.week6}</p>
                                    <p>ساعات</p>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <table className="gap-0  border border-black">
                    <thead className="border border-b border-black">
                      <tr>
                        <th className="w-[70%]">المجموع الكلي:</th>
                        <th className="w-[70%] flex">43.0 ساعة</th>
                      </tr>
                    </thead>
                    <tbody></tbody>
                  </table>
                </div>
                <table className="gap-0  border border-black ">
                  <thead className="border border-b border-black">
                    <tr>
                      <th className="w-[70%]">امضاء المعني بالامر</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td></td>
                    </tr>
                  </tbody>
                </table>

                <table className="gap-0 border border-black">
                  <thead className="border border-b border-black">
                    <tr>
                      <th className="w-[70%]">مدير الدراسات</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
                <table className="gap-0  border border-black">
                  <thead className="border border-b border-black">
                    <tr>
                      <th className="w-[70%]">مدير المدرسة</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          </div>
          {/*here it ends */}
          <div className="flex ml-[38%]">
            <button className="flex-col  text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4">
              <img src={backicon} alt="Revenir au menu" className="p-2 w-[35%]" />
              Revenir au menu
            </button>
            <button
             className="flex-col  text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4">
              
              <img src={printicon} alt="Imprimer" className="p-2 w-[35%]" />
              Imprimer
              
            </button>
            <button
      className="flex-col text-mygrey bg-white border border-mygrey rounded-md mt-8 ml-4 pl-4 pr-4"
      onClick={downloadPDF}
      disabled={loader}
    >
      <img src={pdfdow} alt="Telechargement" className="p-2 w-[35%]" />
      {loader ? (
        <span>Telechargement</span>
      ) : (
        <span>Telecharger</span>
      )}
    </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ConsulterFicheDePaie;
