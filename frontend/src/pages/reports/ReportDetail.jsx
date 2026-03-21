import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Printer, Loader2, AlertCircle } from 'lucide-react';
import { reportService } from '../../services/api';

const ReportDetail = () => {
    const { id } = useParams(); // actually analysisId based on routing
    const navigate = useNavigate();
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const res = await reportService.getReportById(id);
                setReport(res.data.data);
            } catch (err) {
                console.error(err);
                setError('Failed to load report');
            } finally {
                setLoading(false);
            }
        };
        fetchReport();
    }, [id]);

    if (loading) {
        return (
            <div className="flex h-[60vh] justify-center items-center flex-col text-slate-500">
                <Loader2 size={48} className="animate-spin text-medical-500 mb-4" />
                <p>Loading clinical report...</p>
            </div>
        );
    }

    if (error || !report) {
        return (
            <div className="flex justify-center items-center h-[60vh] flex-col text-slate-500">
                <AlertCircle size={48} className="text-red-400 mb-4" />
                <h3 className="text-xl font-bold text-slate-700 mb-2">Report Not Found</h3>
                <button onClick={() => navigate('/reports')} className="mt-4 px-6 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg font-medium transition-colors">Go Back to Library</button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-12">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/reports')} className="p-2.5 text-slate-400 hover:text-slate-700 bg-white border border-slate-200 rounded-xl shadow-sm transition-all"><ArrowLeft size={20} /></button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Report Review</h1>
                        <p className="text-slate-500 mt-1 text-sm font-medium">Report #{id.padStart(4, '0')}</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="p-2.5 text-slate-600 hover:bg-slate-100 bg-white border border-slate-200 rounded-xl shadow-sm transition-all"><Printer size={18} /></button>
                    <button
                        onClick={() => navigate(`/reports/${id}/download`)}
                        className="inline-flex items-center gap-2 bg-medical-600 hover:bg-medical-700 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                    >
                        <Download size={18} /> Download
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden print:shadow-none print:border-none">
                {/* Mock Report Header */}
                <div className="bg-slate-900 text-white p-10 flex flex-col sm:flex-row justify-between sm:items-end gap-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-medical-900/40 to-transparent"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold tracking-tight mb-2">SmileSense Analysis</h2>
                        <p className="text-medical-200 font-medium tracking-wide">Clinical Symmetry Report</p>
                    </div>
                    <div className="relative z-10 text-left sm:text-right text-sm text-slate-300 space-y-1.5 opacity-90">
                        <p><strong className="text-medical-200">Date:</strong> {new Date(report.createdAt).toLocaleDateString()}</p>
                        <p><strong className="text-medical-200">ID Reference:</strong> ...{report.id.substring(report.id.length - 6)}</p>
                    </div>
                </div>

                {/* Report Content Live Data */}
                <div className="p-10 space-y-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-b border-slate-100 pb-10">
                        <div>
                            <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-4 border-b border-slate-100 pb-2">Patient Details</h3>
                            <p className="font-bold text-slate-800 text-xl">{report.analysis?.patient?.name}</p>
                            <p className="text-slate-500 mt-1 font-medium">Age: {report.analysis?.patient?.age || 'N/A'} | {report.analysis?.patient?.gender || 'N/A'}</p>
                        </div>
                        <div>
                            <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-4 border-b border-slate-100 pb-2">Clinical Smile Score</h3>
                            <div className="inline-flex items-baseline gap-2">
                                <span className="text-5xl font-bold text-medical-600 tracking-tighter">
                                    {report.analysis?.clinicalSmileScore !== undefined ? report.analysis.clinicalSmileScore : report.analysis?.symmetryScore}
                                </span>
                                <span className="text-slate-400 font-bold uppercase text-sm tracking-widest">/ 100</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-5 border-b border-slate-100 pb-2">AI Clinical Summary</h3>
                        <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100/50 text-slate-700 leading-relaxed font-medium">
                            {report.ai_summary || "Automated breakdown not available for this legacy record."}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-5 border-b border-slate-100 pb-2">Treatment Recommendations</h3>
                        <div className="bg-amber-50/50 rounded-2xl p-6 border border-amber-100/50 text-slate-700 leading-relaxed font-medium">
                            {report.recommendations || "Review manual clinical judgment."}
                        </div>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 shadow-inner mt-8">
                        <div className="relative aspect-[21/9] bg-white rounded-xl flex items-center justify-center border border-slate-300 overflow-hidden shadow-sm">
                            {report.analysis?.annotatedImageUrl ? (
                                <img src={`http://localhost:5000${report.analysis.annotatedImageUrl}`} alt="Annotated Output" className="w-full h-full object-contain" />
                            ) : (
                                <span className="text-slate-500 font-medium">Image Not Available</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default ReportDetail;
