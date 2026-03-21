import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Image as ImageIcon, Flame, Layers, Loader2, AlertCircle } from 'lucide-react';
import { analysisService } from '../../services/api';

const BACKEND_URL = 'http://localhost:5000';

const AnalysisDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('heatmap'); // 'original', 'landmarks', 'heatmap'

    useEffect(() => {
        const fetchAnalysis = async () => {
            try {
                const res = await analysisService.getAnalysisById(id);
                setAnalysis(res.data.data);
            } catch (err) {
                console.error("Failed to load analysis", err);
                setError("Analysis record not found or access denied.");
            } finally {
                setLoading(false);
            }
        };
        fetchAnalysis();
    }, [id]);

    if (loading) {
        return (
            <div className="flex h-[60vh] justify-center items-center flex-col text-slate-500">
                <Loader2 size={48} className="animate-spin text-medical-500 mb-4" />
                <p>Loading clinical analysis...</p>
            </div>
        );
    }

    if (error || !analysis) {
        return (
            <div className="flex justify-center items-center h-[60vh] flex-col text-slate-500">
                <AlertCircle size={48} className="text-red-400 mb-4" />
                <h3 className="text-xl font-bold text-slate-700 mb-2">{error}</h3>
                <button onClick={() => navigate('/dashboard')} className="mt-4 px-6 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg font-medium transition-colors">Go Back</button>
            </div>
        );
    }

    const patient = analysis.patient;

    const renderImage = () => {
        if (activeTab === 'heatmap' && analysis.heatmapImageUrl) {
            return <img src={`${BACKEND_URL}${analysis.heatmapImageUrl}`} alt="Heatmap" className="w-full h-full object-contain" />;
        }
        if (activeTab === 'landmarks' && analysis.annotatedImageUrl) {
            return <img src={`${BACKEND_URL}${analysis.annotatedImageUrl}`} alt="Landmarks" className="w-full h-full object-contain" />;
        }
        return <img src={`${BACKEND_URL}${analysis.imageUrl}`} alt="Original" className="w-full h-full object-contain" />;
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6 pb-12">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="p-2.5 text-slate-400 hover:text-slate-700 bg-white border border-slate-200 rounded-xl shadow-sm transition-all"><ArrowLeft size={20} /></button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Analysis Record #{analysis.id.substring(0, 8)}</h1>
                        <p className="text-slate-500 mt-1 text-sm font-medium">Patient: {patient.name} • Analyzed On: {new Date(analysis.createdAt).toLocaleDateString()}</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => navigate(`/reports`)} className="bg-medical-600 hover:bg-medical-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 flex items-center gap-2">
                        <FileText size={18} /> View Reports
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Gallery & AI Interpretation */}
                <div className="lg:col-span-6 space-y-4">
                    <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-sm aspect-square relative flex items-center justify-center">
                        {renderImage()}
                    </div>

                    <div className="flex gap-2 justify-center">
                        <button onClick={() => setActiveTab('original')} className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors ${activeTab === 'original' ? 'bg-slate-800 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                            <ImageIcon size={16} /> Original
                        </button>
                        <button onClick={() => setActiveTab('landmarks')} className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors ${activeTab === 'landmarks' ? 'bg-blue-600 text-white shadow-md z-10' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}>
                            <Layers size={16} /> Landmarks
                        </button>
                        <button onClick={() => setActiveTab('heatmap')} className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors ${activeTab === 'heatmap' ? 'bg-rose-500 text-white shadow-md z-10' : 'bg-rose-50 text-rose-600 hover:bg-rose-100'}`}>
                            <Flame size={16} /> Heatmap
                        </button>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mt-6">
                        <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-3">AI Clinical Interpretation</h3>
                        <p className="text-slate-700 leading-relaxed font-medium">
                            {analysis.aiInterpretation || "No AI interpretation available for this scan."}
                        </p>
                    </div>
                </div>

                {/* Right Metrics Scoreboard */}
                <div className="lg:col-span-6 space-y-6">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
                        <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2">Clinical Score</h3>
                        <div className="flex items-baseline gap-1">
                            <span className="text-6xl font-black text-medical-600 tracking-tighter">{analysis.clinicalSmileScore || 85}</span>
                            <span className="text-slate-400 font-bold uppercase text-lg">/ 100</span>
                        </div>
                        {analysis.clinicalSmileScore > 80 ? (
                            <span className="mt-3 px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs font-bold uppercase tracking-wider">Excellent</span>
                        ) : analysis.clinicalSmileScore > 65 ? (
                            <span className="mt-3 px-3 py-1 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-full text-xs font-bold uppercase tracking-wider">Moderate Issue</span>
                        ) : (
                            <span className="mt-3 px-3 py-1 bg-red-50 text-red-700 border border-red-200 rounded-full text-xs font-bold uppercase tracking-wider">Severe Shift</span>
                        )}
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
                            <h2 className="font-semibold text-slate-800">Critical Geometry Metrics</h2>
                        </div>
                        <div className="p-0">
                            <table className="w-full text-left text-sm whitespace-nowrap">
                                <tbody className="divide-y divide-slate-100">
                                    <tr className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 font-semibold text-slate-700">Midline Deviation</td>
                                        <td className={`px-6 py-4 font-bold ${analysis.midlineDeviation > 2.0 ? 'text-red-600' : analysis.midlineDeviation > 1.0 ? 'text-amber-600' : 'text-green-600'}`}>{analysis.midlineDeviation} mm</td>
                                        <td className="px-6 py-4 text-slate-400 text-xs">Norm: &lt; 1.0mm</td>
                                    </tr>
                                    <tr className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 font-semibold text-slate-700">Occlusal Cant Angle</td>
                                        <td className={`px-6 py-4 font-bold ${analysis.occlusalCant > 3.0 ? 'text-red-600' : analysis.occlusalCant > 1.5 ? 'text-amber-600' : 'text-green-600'}`}>{analysis.occlusalCant}°</td>
                                        <td className="px-6 py-4 text-slate-400 text-xs">Norm: &lt; 2.0°</td>
                                    </tr>
                                    <tr className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 font-semibold text-slate-700">Smile Width</td>
                                        <td className="px-6 py-4 text-slate-900 font-bold">{analysis.smileWidth} mm</td>
                                        <td className="px-6 py-4 text-slate-400 text-xs">Norm: 45-55mm</td>
                                    </tr>
                                    <tr className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 font-semibold text-slate-700">Smile Arc</td>
                                        <td className="px-6 py-4 text-slate-900 font-bold">{analysis.smileArcAngle}°</td>
                                        <td className="px-6 py-4 text-slate-400 text-xs">Norm: 130°-160°</td>
                                    </tr>
                                    <tr className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 font-semibold text-slate-700">Lip Symmetry Ratio</td>
                                        <td className={`px-6 py-4 font-bold ${Math.abs(1.0 - analysis.lipSymmetryRatio) > 0.15 ? 'text-amber-600' : 'text-green-600'}`}>{analysis.lipSymmetryRatio}</td>
                                        <td className="px-6 py-4 text-slate-400 text-xs">Norm: ~1.0</td>
                                    </tr>
                                    <tr className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 font-semibold text-slate-700">Gum Exposure Level</td>
                                        <td className={`px-6 py-4 font-bold ${analysis.gumExposureLevel === 'Normal' ? 'text-green-600' : 'text-amber-600'}`}>{analysis.gumExposureLevel}</td>
                                        <td className="px-6 py-4 text-slate-400 text-xs">Norm: Normal</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AnalysisDetail;
