import React, { useEffect, useState } from 'react';
import axios from 'axios';
import axiosInstance from '../../../axios';

const ConsulterAbsance = () => {
    const [absences, setAbsences] = useState([]);

    useEffect(() => {
        axiosInstance.get('absences/')
            .then(response => setAbsences(response.data))
            .catch(error => console.error('Error fetching data:', error));
    }, []);

    return (
        <div className="p-4">
            <table className="min-w-full bg-white border border-gray-200">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="py-2 px-4 border-b">Nom et prénom</th>
                        <th className="py-2 px-4 border-b">Grade</th>
                        <th className="py-2 px-4 border-b">Abs justifiée</th>
                        <th className="py-2 px-4 border-b">Abs non justifiée</th>
                        <th className="py-2 px-4 border-b">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {absences.map((absence, index) => (
                        <tr key={index} className="border-b">
                            <td className="py-2 px-4 flex items-center">
                                <img src="/path/to/avatar.jpg" alt="avatar" className="w-10 h-10 rounded-full mr-2" />
                                <div>
                                    <div>{absence.enseignant}</div>
                                    <div className="text-sm text-gray-500">{absence.email}</div>
                                </div>
                            </td>
                            <td className="py-2 px-4">classB</td>
                            <td className="py-2 px-4">{absence.is_justified ? 1 : 0}</td>
                            <td className="py-2 px-4">{absence.is_justified ? 0 : 1}</td>
                            <td className="py-2 px-4 flex space-x-2">
                                <button className="px-2 py-1 text-blue-500 border border-blue-500 rounded">Consulter Abs</button>
                                <button className="px-2 py-1 text-green-500 border border-green-500 rounded">Ajouter abs</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="flex justify-between mt-4">
                <button className="px-4 py-2 text-gray-700 border border-gray-300 rounded">Précédent</button>
                <div className="space-x-1">
                    <button className="px-3 py-1 text-white bg-blue-500 rounded">1</button>
                    <button className="px-3 py-1 text-blue-500 border border-blue-500 rounded">2</button>
                    <button className="px-3 py-1 text-blue-500 border border-blue-500 rounded">3</button>
                </div>
                <button className="px-4 py-2 text-gray-700 border border-gray-300 rounded">Suivant</button>
            </div>
        </div>
    );
};

export default ConsulterAbsance;
