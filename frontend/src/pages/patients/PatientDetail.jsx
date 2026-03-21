import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Activity, Clock, Loader2, AlertCircle } from 'lucide-react';
import { patientService, analysisService } from "../../services/api";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PatientDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [patient, setPatient] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPatientData = async () => {
            try {
                const [patientRes, historyRes] = await Promise.all([
                    patientService.getPatientById(id),
                    analysisService.getAnalysesByPatient(id)
                ]);
                setPatient(patientRes.data.data);
                setHistory(historyRes.data.data.reverse()); // Chronological for graph
            } catch (err) {
                console.error("Failed to load patient:", err);
                setError("Patient not found or unauthorized");
            } finally {
                setLoading(false);
            }
        };

        fetchPatientData();
    }, [id]);

    if (loading) {
        return (
            <div className="flex h-[60vh] justify-center items-center flex-col text-slate-500">
                <Loader2 size={48} className="animate-spin text-medical-500 mb-4" />
                <p>Loading patient record...</p>
            </div>
        );
    }

    if (error || !patient) {
        return (
            <div className="flex justify-center items-center h-[60vh] flex-col text-slate-500">
                <AlertCircle size={48} className="text-red-400 mb-4" />
                <h3 className="text-xl font-bold text-slate-700 mb-2">{error}</h3>
                <button onClick={() => navigate('/patients')} className="mt-4 px-6 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg font-medium transition-colors">Go Back</button>
            </div>
        );
    }

    // Prepare chart data
    const chartData = history.map((a, i) => ({
        visit: `Visit ${i + 1}`,
        date: new Date(a.createdAt).toLocaleDateString(),
        score: a.clinicalSmileScore || a.symmetryScore
    }));

    return (
        <div className="max-w-5xl mx-auto space-y-6 pb-12">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/patients')}
                        className="p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 bg-white border border-slate-200 rounded-xl shadow-sm transition-all"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{patient.name}</h1>
                        <p className="text-slate-500 mt-1 text-sm font-medium">Recorded ID: {patient.id}</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => navigate('/analysis/new', { state: { patientId: patient.id } })}
                        className="inline-flex items-center gap-2 bg-medical-600 hover:bg-medical-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-sm hover:-translate-y-0.5"
                    >
                        <Activity size={18} />
                        New Analysis
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="p-6">
                            <h2 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-3">Demographics</h2>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Age</p>
                                    <p className="text-lg font-bold text-slate-900">{patient.age} years</p>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Gender</p>
                                    <p className="text-lg font-bold text-slate-900">{patient.gender}</p>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Added On</p>
                                    <p className="text-lg font-medium text-slate-700">{new Date(patient.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <div className="mt-6 pt-4 border-t border-slate-100">
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Clinical Notes</p>
                                <p className="text-slate-700 bg-slate-50 p-4 rounded-xl text-sm leading-relaxed border border-slate-100">
                                    {patient.notes || 'No pre-existing clinical notes recorded.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold text-slate-800">Symmetry Score History</h2>
                            <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold">{history.length} Records</span>
                        </div>

                        {chartData.length > 0 ? (
                            <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                        <XAxis dataKey="visit" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                                        <YAxis domain={['auto', 100]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                        <Tooltip
                                            labelFormatter={(l) => <span className="font-bold text-slate-700">{l}</span>}
                                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        />
                                        <Line type="monotone" dataKey="score" name="Smile Score" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        ) : (
                            <div className="h-64 flex items-center justify-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                                <p className="text-slate-400 font-medium">No analyses performed yet.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default PatientDetail;
