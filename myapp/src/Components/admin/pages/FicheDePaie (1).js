import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import axiosInstance from "../../../axios";
import iconDelete from '../../../images/supprimer.svg';
import backicon from '../../../images/back icon.svg';
import iconnext from '../../../images/next icon.svg';
import "react-datepicker/dist/react-datepicker.css";
import { useNavigate } from "react-router-dom";

function FicheDePaie() {
  const navigate = useNavigate();
  
  const [dateStart, setDateStart] = useState(null);
  const [dateEnd, setDateEnd] = useState(null);
  const { teacherId } = useParams();
  const [name, setName] = useState('');
  const [userName, setUserName] = useState('');
  const [profilePhoto, setProfilePhoto] = useState('');
  const [role, setRole] = useState('');
  const [isGenerated, setIsGenerated] = useState(false);
  const [fetchedData, setFetchedData] = useState(null);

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

  useEffect(() => {
    const storedName = localStorage.getItem('user_name');
    const storedPhoto = localStorage.getItem('profile_photo');
    const storedRole = localStorage.getItem('role');
    if (storedName) setUserName(storedName);
    if (storedPhoto) setProfilePhoto(storedPhoto);
    if (storedRole) setRole(storedRole);
  }, []);

  const handleGenerateClick = async () => {
    setIsGenerated(true);
    if (dateStart && dateEnd && teacherId) {
      try {
        const response = await axiosInstance.get(`paymentDetailedFor/?date_debut=${dateStart}&date_fin=${dateEnd}&teacher_id=${teacherId}`)
          // params: {
          //   date_debut: dateStart,
          //   date_fin: dateEnd,
          //   teacher_id: teacherId,
          // },
        
        setFetchedData(response.data);
        console.log(response.data)
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    }
  };


  
  const handleDetailsClick = async () => {
    if (isGenerated && dateStart && dateEnd && teacherId) {
      try {
        const responsee = await axiosInstance.get(`/paymentApproved/?date_debut=${dateStart}&date_fin=${dateEnd}&teacher_id=${teacherId}`);
        // Navigate to the scheduler page with fetched data
        console.log('azkfheigzf',responsee.data);
        navigate(`/admin/enseignants/paiement/${teacherId}/fichedepaie/`, { state: { schedulerData: responsee.data } });
      } catch (error) {
        console.error('Error fetching data for scheduler:', error);
      }
    }
  };

  return (
    <div className="flex flex-col">
      <div className='header h-[10%] w-[82%] bg-white flex items-center justify-between fixed '>
        <div className='ml-10 font-medium'> Gérer vos enseignants</div>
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
      <div className="w-full h-[150vh] mt-[5rem]">
        <div className="text-md flex flex-row items-center pt-3 pl-3">
          <span className="text-mygrey flex">
            <h2 className="mr-2">Vos enseignants</h2>
            <img src={iconnext} alt="Vos enseignants" className="w-2" />
          </span>
          <span className="text-mypurple ml-2">Paiement</span>
        </div>
        <div className="w-full h-[90%] bg-mybabyblue2 justify-center rounded-md">
          <div className="w-[97%] h-full ml-4 items-center justify-center rounded-md bg-white">
            <div className="flex flex-row pt-8 pl-8 pb-2">
              <h2 className="font-bold text-black ml-[-1rem]">Générer la fiche de paie de</h2>
              <p className="font-bold text-mypurple ml-2">{name}</p>
            </div>
            <div className="">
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
                <div className="bg-purple-900 text-white w-[200px] h-[44px] border-2 rounded-md text-center hover:bg-white hover:text-mypurple hover:border-purple-900 mt-4 flex items-center justify-center mr-[2rem] ">
                  <button onClick={handleGenerateClick} className="my-[1rem]">Générer</button>
                </div>
              </div>
              {fetchedData && (
                <table className="text-black mt-4 ml-4 border border-black w-[96%]">
                  <thead>
                    <tr className="bg-mybabyblue">
                      <th className="px-auto py-2" >N° de compte</th>
                      <th className="px-auto py-2 border-l border-black">Type de recrutement</th>
                      <th className="px-auto py-2 border-l border-black">Qualification</th>
                      <th className="px-auto py-2 border-l border-black">Prix unitaire</th>
                      <th className="px-auto py-2 border-l border-black">Nombre d’heures</th>
                      <th className="px-auto py-2 border-l border-black">Date de début</th>
                      <th className="px-auto py-2 border-l border-black">Date de fin</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-black">
                      <td className="px-auto py-2  border-l text-center border-black">{fetchedData.ccp_cle}</td>
                      <td className="px-auto py-2  border-l text-center border-black">{fetchedData.grade}</td>
                      <td className="px-auto py-2   border-l text-center border-black">{fetchedData.education}</td>
                      <td className="px-auto py-2  border-l text-center border-black">{fetchedData.prix_heure}</td>
                      <td className="px-auto py-2   border-l text-center border-black">{fetchedData.total_duration_sup}</td>
                      <td className="px-auto py-2   border-l text-center border-black">{fetchedData.date_debut}</td>
                      <td className="px-auto py-2   border-l text-center border-black">{fetchedData.date_fin}</td>
                    </tr>
                  </tbody>
                </table>
              )}
              <div className="flex items-center justify-between">
                <div>
                  <Link to='/admin/enseignants/paiement' className="flex items-center text-mygrey bg-white border border-mygrey rounded-md mt-14 ml-8 pl-4 pr-4 w-[200px]">
                    <img src={backicon} alt="Revenir au menu" className="p-2" />
                    Revenir au menu
                  </Link>
                </div>
                <div>
                  {/* {isGenerated && (
                    <div className="flex items-center text-mygrey bg-white border border-mygrey rounded-md mt-14  pl-4 pr-4 w-[200px] mr-[2rem] hover:bg-white hover:text-purple-900 hover:border-purple-900  ">
                      <Link to={`/admin/enseignants/paiement/${teacherId}/fichedepaie?start=${dateStart}&end=${dateEnd}`} className="p-[0.7rem] text-center">Details</Link>
                    </div>
                  )} */}
                  {isGenerated && (
        <div className="flex items-center text-mygrey bg-white border border-mygrey rounded-md mt-14  pl-4 pr-4 w-[200px] mr-[2rem] hover:bg-white hover:text-purple-900 hover:border-purple-900">
          <button onClick={handleDetailsClick} className="p-[0.7rem] text-center">Details</button>
        </div>
      )}

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FicheDePaie;
