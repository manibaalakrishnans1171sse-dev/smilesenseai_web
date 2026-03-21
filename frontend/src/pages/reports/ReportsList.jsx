import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Download, Eye, Loader2 } from 'lucide-react';
import { reportService } from "../../services/api";

const ReportsList = () => {
    const navigate = useNavigate();
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const res = await reportService.getAllReports();
                setReports(res.data.data);
            } catch (error) {
                console.error("Failed to fetch reports:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchReports();
    }, []);

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Clinical Reports</h1>
                <p className="text-slate-500 mt-1 font-medium">Access and download generated patient analysis reports</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                            <tr>
                                <th className="px-8 py-5">Report ID</th>
                                <th className="px-8 py-5">Patient Name</th>
                                <th className="px-8 py-5">Analysis Date</th>
                                <th className="px-8 py-5">Report Type</th>
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100/80 text-slate-700">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-8 py-12 text-center text-slate-500">
                                        <Loader2 size={32} className="animate-spin mx-auto text-medical-500 mb-4" />
                                        Loading reports...
                                    </td>
                                </tr>
                            ) : reports.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-8 py-12 text-center text-slate-500">
                                        No reports generated yet.
                                    </td>
                                </tr>
                            ) : (
                                reports.map((report) => (
                                    <tr key={report.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-8 py-5 font-mono font-medium text-slate-400">...{report.id.substring(report.id.length - 6)}</td>
                                        <td className="px-8 py-5 font-bold text-slate-900 text-base">{report.analysis?.patient?.name}</td>
                                        <td className="px-8 py-5 font-medium">{new Date(report.createdAt).toLocaleDateString()}</td>
                                        <td className="px-8 py-5">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-medical-50 text-medical-700 rounded-full text-xs font-bold tracking-wide border border-medical-100/50">
                                                <FileText size={14} /> AI Analysis
                                            </span>
                                        </td>
                                        <td className="px-8 py-5 text-right space-x-2">
                                            <button
                                                onClick={() => navigate(`/reports/${report.analysisId}`)}
                                                className="inline-flex items-center gap-1.5 px-4 py-2 text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors font-semibold shadow-sm"
                                            >
                                                <Eye size={16} /> View
                                            </button>
                                            {report.reportUrl && (
                                                <button
                                                    onClick={() => window.open(report.reportUrl, '_blank')}
                                                    className="inline-flex items-center gap-1.5 px-4 py-2 text-medical-700 bg-medical-50 border border-medical-100 hover:bg-medical-100 rounded-lg transition-colors font-semibold shadow-sm"
                                                >
                                                    <Download size={16} /> PDF
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
export default ReportsList;
