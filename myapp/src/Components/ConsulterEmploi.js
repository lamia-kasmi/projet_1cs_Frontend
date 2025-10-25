import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axiosInstance from '../axios';
import { ScheduleComponent, Day, Week, WorkWeek, Month, Agenda, Inject, Resize, DragAndDrop } from '@syncfusion/ej2-react-schedule';
import './ConsulterEmploi.css'

function ConsulterEmploi() {
  const { teacherId } = useParams();
  const [name, setName] = useState('');
  const [selectedSemester, setSelectedSemester] = useState(null);
  const [events, setEvents] = useState([]);
  const [semesters, setSemesters] = useState([]);

  const handleButtonClick = async (semesterNumber) => {
    setSelectedSemester(semesterNumber);
    
    const selectedSemesterData = semesters.find(semester => semester.numero_de_semestre === semesterNumber);
    console.log(selectedSemesterData)
    if (selectedSemesterData) {
      try {
        const sessionsResponse = await axiosInstance.get(`get_sessions/?date_debut=${selectedSemesterData.date_debut}&date_fin=${selectedSemesterData.date_fin}&teacher_id=${teacherId}`);
        console.log(sessionsResponse.data)
        const sessions = sessionsResponse.data.sessions.map(session => ({
          Id: session.id,
          Subject: session.module,
          StartTime: new Date(session.date + ' ' + session.heure_debut),
          EndTime: new Date(session.date + ' ' + session.heure_fin),
          Location: session.salle,
          IsAllDay: false,
          IsHeureSup: session.is_heure_sup,
          IsPartiallyHeureSup: session.is_partially_heure_sup,
          Description: getDescription(session),
        }));
        setEvents(sessions);
      } catch (error) {
        console.error('Error fetching sessions:', error);
      }
    }
  };

  const getDescription = (session) => {
    if (session.is_heure_sup) {
      return 'Type: heure_sup';
    } else if (session.is_partially_heure_sup) {
      return 'Type: partiellement_heure_sup';
    } else {
      return 'Type: charge';
    }
  };
  const onEventRendered = (args) => {
    const eventType = args.data.Description
    ;
    console.log('Event type:', eventType, args.data); // Debugging statement to check eventType

    if (eventType === 'Type: heure_sup') {
      args.element.classList.add('event-heure-sup');
    } else if (eventType === 'Type: partiellement_heure_sup') {
      args.element.classList.add('event-partiellement-heure-sup');
    } else {
      args.element.classList.add('event-charge');
    }
  };

  const onPopupOpen = (args) => {
    console.log('dbjfhd',args.data)
    if (args.type === 'QuickInfo') {
      const eventType = args.Description;
    //  console.log('Popup Event type:', eventType, args.data); // Debugging statement to check eventType
      if (eventType === 'Type: heure_sup') {
        args.element.classList.add('popup-heure-sup');
      } else if (eventType === 'Type: partiellement_heure_sup') {
        args.element.classList.add('popup-partiellement-heure-sup');
      } else if (eventType === 'charge') {
        args.element.classList.add('popup-charge');
      }
    }
  };
  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        const teacherResponse = await axiosInstance.get(`users/${teacherId}`);
        setName(teacherResponse.data.full_name);

        const semestersResponse = await axiosInstance.get('semestres/current/');
        setSemesters(semestersResponse.data);
        console.log(semestersResponse.data)
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchTeacherData();
  }, [teacherId]);
 
  return (
    <div className="w-full h-full">
      <div className="w-full h-[90%] bg-mybabyblue2 justify-center">
        <div className="w-[96%] h-[96%] bg-white m-4 items-center justify-center">
          <div className="flex flex-row pt-8 pl-8 pb-2">
            <h2 className="font-bold text-black">Consulter les emplois du temps de</h2>
            <p className="font-bold text-mypurple ml-2">{name}</p>
          </div>
          <p className="pl-8 pb-2">Vous pouvez modifier une séance, Sélectionnez une case et cliquez sur modifier</p>
          <div className="flex-col mt-[5%]">
            {semesters.map(semester => (
              <button
                key={semester.id}
                onClick={() => handleButtonClick(semester.numero_de_semestre)}
                className={`px-4 py-2 rounded-full focus:outline-none ml-[10%] ${
                  selectedSemester === semester.numero_de_semestre ? "bg-mypurple text-white" : "bg-white text-mygrey"
                }`}
              >
                {`Semestre ${semester.numero_de_semestre}: ${semester.date_debut} - ${semester.date_fin}`}
              </button>
            ))}
            <div className='m-[5%]'>
              <ScheduleComponent eventSettings={{ dataSource: events }}  eventRendered={onEventRendered}  popupOpen={onPopupOpen}>
                <Inject
                  services={[
                    Day,
                    Week,
                    WorkWeek,
                    Month,
                    Agenda,
                    Resize,
                    DragAndDrop,
                  ]}
                />
              </ScheduleComponent>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConsulterEmploi;
