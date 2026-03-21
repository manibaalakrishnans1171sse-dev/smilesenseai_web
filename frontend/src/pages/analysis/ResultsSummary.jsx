import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '../../context/AnalysisContext';
import AnalysisResultCard from '../../components/analysis/AnalysisResultCard';
import { FileText, Image as ImageIcon, Ruler } from 'lucide-react';

const ResultsSummary = () => {
    const navigate = useNavigate();
    const { currentAnalysis } = useAnalysis();

    const result = currentAnalysis?.analysisResult;
    const report = currentAnalysis?.reportResult;

    // Use AI interpretation if available, otherwise fallback
    const findings = result?.aiInterpretation
        ? result.aiInterpretation.split('\n').filter(line => line.trim() !== '')
        : [
            "Slight occlusal cant detected (2.5 degrees downwards on the right side).",
            "Upper dental midline is shifted 1.0mm to the left relative to the facial midline.",
            "Lip symmetry during smiling is within normal functional parameters.",
            "Gingival display is within normal limits (1.5mm max, fairly symmetrical)."
        ];

    const score = result?.clinicalSmileScore ? Math.round(result.clinicalSmileScore) : 84;
    const imageUrl = result?.imageUrl ? `http://localhost:5000${result.imageUrl}` : null;

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Analysis Results</h1>
                    <p className="text-slate-500 mt-1 text-sm font-medium">Patient: {currentAnalysis?.patient?.name || 'Jane Doe'}</p>
                </div>
                <button
                    onClick={() => navigate(`/reports/${result?.id || 1}`)}
                    className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-5 py-2.5 rounded-lg font-semibold transition-colors shadow-sm hover:shadow-md"
                >
                    <FileText size={18} className="text-medical-500" />
                    Generate Report
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
                <div className="space-y-6">
                    <AnalysisResultCard score={score} findings={findings} />

                    <div className="grid grid-cols-2 gap-4">
                        <button
                            onClick={() => navigate('/analysis/annotated')}
                            className="bg-white border border-slate-200 hover:border-medical-300 hover:shadow-md transition-all rounded-2xl p-6 flex flex-col items-center justify-center gap-4 text-slate-700 hover:text-medical-600 group"
                        >
                            <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-medical-50 transition-colors">
                                <ImageIcon size={32} className="text-medical-500" />
                            </div>
                            <span className="font-semibold text-center leading-tight">View Annotated<br />Image</span>
                        </button>
                        <button
                            onClick={() => navigate('/analysis/metrics')}
                            className="bg-white border border-slate-200 hover:border-medical-300 hover:shadow-md transition-all rounded-2xl p-6 flex flex-col items-center justify-center gap-4 text-slate-700 hover:text-medical-600 group"
                        >
                            <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-medical-50 transition-colors">
                                <Ruler size={32} className="text-medical-500" />
                            </div>
                            <span className="font-semibold text-center leading-tight">View Detailed<br />Metrics</span>
                        </button>
                    </div>
                </div>

                <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-sm border-4 border-white aspect-[4/3] lg:aspect-auto h-full min-h-[400px] relative flex items-center justify-center">
                    {imageUrl ? (
                        <img src={imageUrl} alt="Original Image" className="w-full h-full object-contain" />
                    ) : (
                        <>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10"></div>
                            <div className="z-20 text-center relative border-2 border-dashed border-white/30 rounded-xl w-3/4 h-3/4 flex items-center justify-center bg-white/5 backdrop-blur-sm">
                                <span className="text-white/80 font-medium tracking-widest text-sm uppercase">Original Image View</span>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};
export default ResultsSummary;
