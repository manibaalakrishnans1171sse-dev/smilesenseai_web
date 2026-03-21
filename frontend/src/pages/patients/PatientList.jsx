import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PatientTable from '../../components/patients/PatientTable';
import { UserPlus, Loader2 } from 'lucide-react';
import { patientService } from '../../services/api';

const PatientList = () => {
    const navigate = useNavigate();
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const res = await patientService.getPatients();
                setPatients(res.data.data);
            } catch (error) {
                console.error("Failed to fetch patients", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPatients();
        fetchPatients();
    }, []);

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Patient Management</h1>
                    <p className="text-slate-500 mt-1">Manage all your registered patients</p>
                </div>
                <button
                    onClick={() => navigate('/patients/add')}
                    className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
                >
                    <UserPlus size={18} className="text-medical-500" />
                    Add New Patient
                </button>
            </div>

            {loading ? (
                <div className="flex h-64 justify-center items-center flex-col text-slate-500">
                    <Loader2 size={48} className="animate-spin text-medical-500 mb-4" />
                    <p>Loading your patients database...</p>
                </div>
            ) : (
                <PatientTable patients={patients} />
            )}
        </div>
    );
};
export default PatientList;
