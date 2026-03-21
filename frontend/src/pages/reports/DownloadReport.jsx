import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Download, CheckCircle2 } from 'lucide-react';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { reportService } from '../../services/api';

const windowOpenUrl = (url) => {
    // Helper to trigger download
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'SmileSense_Analysis_Report.pdf');
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
};

const DownloadReport = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [status, setStatus] = useState('generating');
    const [reportData, setReportData] = useState(null);

    useEffect(() => {
        const fetchAndGenerate = async () => {
            try {
                // Fetch report details to get the PDF URL
                const res = await reportService.getReportById(id);
                setReportData(res.data.data);

                // For safety, let's also ensure backend generate route was called if PDF is missing
                if (!res.data.data.reportUrl) {
                    const genRes = await reportService.generateReport(res.data.data.analysisId);
                    setReportData(genRes.data.data);
                }

                setStatus('ready');
            } catch (error) {
                console.error("Failed to prepare report data", error);
                // Fallback to error UI if you want, or just stay generating
            }
        };

        fetchAndGenerate();
    }, [id]);

    const handleDownload = () => {
        if (reportData?.reportUrl) {
            // Pointing to the backend static file serving route for the PDF
            windowOpenUrl(`http://localhost:5000${reportData.reportUrl}`);
        } else {
            alert('PDF URL not found. It might still be generating.');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20 text-center">
            {status === 'generating' ? (
                <div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-100">
                    <LoadingSpinner message="Generating PDF Report..." />
                </div>
            ) : (
                <div className="bg-white p-12 rounded-3xl shadow-lg border border-slate-100 space-y-6 flex flex-col items-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-green-500"></div>
                    <div className="inline-flex bg-green-50 text-green-500 p-5 rounded-full mb-2">
                        <CheckCircle2 size={48} strokeWidth={2.5} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Your PDF is ready!</h2>
                    <p className="text-slate-500 font-medium leading-relaxed">Report #{id.padStart(4, '0')} has been compiled and formatted for clinical printing.</p>

                    <div className="w-full pt-4">
                        <button
                            onClick={handleDownload}
                            className="w-full py-4 bg-medical-600 hover:bg-medical-700 text-white rounded-xl font-bold transition-all shadow-md flex justify-center items-center gap-2 hover:-translate-y-0.5"
                        >
                            <Download size={20} /> Download Now
                        </button>
                        <button
                            onClick={() => navigate('/reports')}
                            className="w-full py-3 mt-3 text-slate-500 hover:text-slate-800 font-semibold transition-colors rounded-xl hover:bg-slate-50"
                        >
                            Return to Reports
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
export default DownloadReport;
