import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Scale, Download } from 'lucide-react';
import ComparisonTable from '../../components/analysis/ComparisonTable';

const AnalysisComparison = () => {
    const navigate = useNavigate();

    const previousAnalysis = {
        date: '2023-01-15',
        metrics: { clinicalScore: 71, smileArc: 165, lipSymmetry: 0.85, midline: 2.1, cant: 3.5, smileWidth: 46.0, gingival: 2.0 }
    };

    const currentAnalysis = {
        date: '2023-10-24',
        metrics: { clinicalScore: 82, smileArc: 145, lipSymmetry: 0.96, midline: 1.2, cant: 2.5, smileWidth: 48.2, gingival: 1.5 }
    };

    const comparisonMetrics = [
        { key: 'clinicalScore', label: 'Clinical Score', unit: '/ 100' },
        { key: 'smileArc', label: 'Smile Arc Angle', unit: '°' },
        { key: 'lipSymmetry', label: 'Lip Symmetry Ratio', unit: '' },
        { key: 'midline', label: 'Midline Deviation', unit: 'mm' },
        { key: 'cant', label: 'Occlusal Cant', unit: '°' },
        { key: 'smileWidth', label: 'Smile Width', unit: 'mm' },
        { key: 'gingival', label: 'Gingival Display', unit: 'mm' }
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-6 pb-12">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="p-2.5 text-slate-400 hover:text-slate-700 bg-white border border-slate-200 rounded-xl shadow-sm transition-all"><ArrowLeft size={20} /></button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Clinical Comparison</h1>
                        <p className="text-slate-500 mt-1 text-sm font-medium">Patient: Jane Doe • Comparing Base (Jan) vs Current (Oct)</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="bg-medical-600 hover:bg-medical-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-sm flex items-center gap-2">
                        <Download size={18} /> Export PDF
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Previous Image */}
                <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-sm aspect-video sm:aspect-square md:aspect-[4/3] relative group flex items-end p-4 border-2 border-slate-200">
                    <span className="bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-sm font-bold shadow-lg">Jan 15, 2023</span>
                </div>
                {/* Current Image */}
                <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-sm aspect-video sm:aspect-square md:aspect-[4/3] relative group flex items-end p-4 border-2 border-medical-500">
                    <span className="bg-black/60 backdrop-blur-sm text-medical-300 px-3 py-1.5 rounded-lg text-sm font-bold shadow-lg flex items-center gap-2"><Scale size={14} /> Oct 24, 2023</span>
                </div>
            </div>

            <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-800 tracking-tight">Metric Delta Analysis</h2>
                <p className="text-slate-500 text-sm font-medium">Tracking orthodontic progress and asymmetry reduction.</p>
            </div>

            <ComparisonTable
                previousAnalysis={previousAnalysis}
                currentAnalysis={currentAnalysis}
                metrics={comparisonMetrics}
            />

        </div>
    );
};

export default AnalysisComparison;
