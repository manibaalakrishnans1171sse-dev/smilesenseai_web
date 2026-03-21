import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

const PatientHistory = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Dummy history data
    const history = [
        { id: 101, date: '2023-10-12', score: 92, status: 'Completed' },
        { id: 102, date: '2023-04-05', score: 88, status: 'Completed' },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-4 mb-2">
                <button
                    onClick={() => navigate(`/patients/${id}`)}
                    className="p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 bg-white border border-slate-200 rounded-xl shadow-sm transition-all"
                >
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Analysis History</h1>
                    <p className="text-slate-500 mt-1 text-sm font-medium">Patient ID: #{id}</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 border-b border-slate-100 text-slate-600 font-medium">
                        <tr>
                            <th className="px-6 py-4 font-semibold">Analysis Date</th>
                            <th className="px-6 py-4 font-semibold">Symmetry Score</th>
                            <th className="px-6 py-4 font-semibold">Result Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                        {history.map((record) => (
                            <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-medium">{record.date}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${record.score >= 90 ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-amber-100 text-amber-800 border border-amber-200'
                                        }`}>
                                        {record.score}%
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-medical-600 font-medium">
                                        <CheckCircle2 size={18} />
                                        {record.status}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default PatientHistory;
