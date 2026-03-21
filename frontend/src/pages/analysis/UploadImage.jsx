import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '../../context/AnalysisContext';
import ImageUploadComponent from '../../components/analysis/ImageUploadComponent';
import { ArrowLeft } from 'lucide-react';

const UploadImage = () => {
    const navigate = useNavigate();
    const { currentAnalysis, setUploadedImage, setUploadedFile } = useAnalysis();

    const handleUpload = (file, url) => {
        setUploadedImage(url);
        setUploadedFile(file);
        navigate('/analysis/preview');
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center gap-4 mb-2">
                <button onClick={() => navigate('/analysis/new')} className="p-2.5 text-slate-400 hover:text-slate-700 bg-white border border-slate-200 rounded-xl shadow-sm transition-all"><ArrowLeft size={20} /></button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Upload Smile Image</h1>
                    <p className="text-slate-500 mt-1 text-sm font-medium">Step 2: Provide clinical photograph for {currentAnalysis?.patient?.name || 'Patient'}</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <ImageUploadComponent onUpload={handleUpload} selectedImage={null} />
            </div>
        </div>
    );
};
export default UploadImage;
