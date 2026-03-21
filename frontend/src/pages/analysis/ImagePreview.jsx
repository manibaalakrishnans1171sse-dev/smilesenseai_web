import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '../../context/AnalysisContext';
import { ArrowLeft, Play, RefreshCw } from 'lucide-react';

const ImagePreview = () => {
    const navigate = useNavigate();
    const { uploadedImage, setUploadedImage } = useAnalysis();

    if (!uploadedImage) {
        navigate('/analysis/upload');
        return null;
    }

    const handleRetake = () => {
        setUploadedImage(null);
        navigate('/analysis/upload');
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-4 mb-2">
                <button onClick={handleRetake} className="p-2.5 text-slate-400 hover:text-slate-700 bg-white border border-slate-200 rounded-xl shadow-sm transition-all"><ArrowLeft size={20} /></button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Review Image</h1>
                    <p className="text-slate-500 mt-1 text-sm font-medium">Step 3: Confirm before analysis</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 bg-slate-900 flex justify-center items-center aspect-video relative">
                    <img src={uploadedImage} alt="Preview" className="max-h-full max-w-full object-contain rounded-xl shadow-lg ring-1 ring-white/10" />
                </div>
                <div className="px-6 py-5 flex justify-between items-center bg-white border-t border-slate-100">
                    <button
                        onClick={handleRetake}
                        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                        <RefreshCw size={18} /> Retake Image
                    </button>

                    <button
                        onClick={() => navigate('/analysis/processing')}
                        className="inline-flex items-center gap-2 bg-medical-600 hover:bg-medical-700 text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                    >
                        <Play size={18} className="fill-white" /> Confirm & Analyze
                    </button>
                </div>
            </div>
        </div>
    );
};
export default ImagePreview;
