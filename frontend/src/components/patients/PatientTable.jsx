import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Activity } from 'lucide-react';

const PatientTable = ({ patients }) => {
    const navigate = useNavigate();

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 border-b border-slate-100 text-slate-600 font-medium">
                        <tr>
                            <th className="px-6 py-4">Patient Name</th>
                            <th className="px-6 py-4">Age</th>
                            <th className="px-6 py-4">Gender</th>
                            <th className="px-6 py-4">Last Analysis</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                        {patients.map((patient) => (
                            <tr key={patient.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-medium">{patient.name}</td>
                                <td className="px-6 py-4">{patient.age}</td>
                                <td className="px-6 py-4">{patient.gender}</td>
                                <td className="px-6 py-4 text-slate-500">{new Date(patient.createdAt).toLocaleDateString()}</td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button
                                        onClick={() => navigate(`/patients/${patient.id}`)}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-medical-600 bg-medical-50 hover:bg-medical-100 rounded-md transition-colors"
                                    >
                                        <Eye size={16} /> View
                                    </button>
                                    <button
                                        onClick={() => navigate(`/analysis/new`)}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-white bg-medical-500 hover:bg-medical-600 rounded-md transition-colors shadow-sm"
                                    >
                                        <Activity size={16} /> Analyze
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {patients.length === 0 && (
                            <tr>
                                <td colSpan="5" className="px-6 py-12 text-center text-slate-500">
                                    <div className="flex flex-col items-center justify-center space-y-3">
                                        <p className="text-lg">No patients found</p>
                                        <p className="text-sm">Add a new patient to get started.</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default PatientTable;
