import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '../../context/AnalysisContext';
import { patientService } from '../../services/api';
import { ArrowLeft, ArrowRight, UserSquare2, Loader2 } from 'lucide-react';

const NewAnalysis = () => {
    const navigate = useNavigate();
    const { setCurrentAnalysis } = useAnalysis();
    const [selectedPatientId, setSelectedPatientId] = useState('');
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
    }, []);

    const handleContinue = () => {
        if (!selectedPatientId) return;
        const patient = patients.find(p => p.id === selectedPatientId); // id is a string from Prisma with UUID or CUID usually, so don't parseInt
        setCurrentAnalysis({ patient });
        navigate('/analysis/upload');
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center gap-4 mb-2">
                <button onClick={() => navigate(-1)} className="p-2.5 text-slate-400 hover:text-slate-700 bg-white border border-slate-200 rounded-xl shadow-sm transition-all"><ArrowLeft size={20} /></button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Start New Analysis</h1>
                    <p className="text-slate-500 mt-1 text-sm font-medium">Step 1: Select a patient</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 sm:p-12 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-medical-50 text-medical-600 mb-6 shadow-inner border border-white">
                    <UserSquare2 size={36} />
                </div>
                <h2 className="text-xl font-semibold text-slate-800 mb-8">Who is this analysis for?</h2>

                <div className="max-w-md mx-auto text-left">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Select Patient</label>
                    {loading ? (
                        <div className="flex items-center gap-2 text-slate-500 mb-6 py-4 px-1">
                            <Loader2 size={16} className="animate-spin" />
                            <span className="text-sm">Loading patients...</span>
                        </div>
                    ) : (
                        <select
                            className="w-full px-4 py-3.5 bg-slate-50 rounded-xl border border-slate-200 focus:bg-white focus:border-medical-500 focus:ring-4 focus:ring-medical-500/10 outline-none transition-all appearance-none cursor-pointer"
                            value={selectedPatientId}
                            onChange={(e) => setSelectedPatientId(e.target.value)}
                        >
                            <option value="" disabled>-- Select an existing patient --</option>
                            {patients.map(p => (
                                <option key={p.id} value={p.id}>{p.name} (Age: {p.age})</option>
                            ))}
                        </select>
                    )}

                    <button
                        onClick={handleContinue}
                        disabled={!selectedPatientId}
                        className={`w-full py-4 mt-8 rounded-xl font-semibold transition-all shadow-sm flex justify-center items-center gap-2
              ${selectedPatientId ? 'bg-medical-600 hover:bg-medical-700 text-white hover:-translate-y-0.5 hover:shadow-md' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                    >
                        Continue to Upload
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};
export default NewAnalysis;
