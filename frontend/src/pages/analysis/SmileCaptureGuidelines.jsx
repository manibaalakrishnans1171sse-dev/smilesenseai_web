import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Info, Check, X, Camera, ArrowRight, UserSquare2, Sun } from 'lucide-react';

const SmileCaptureGuidelines = () => {
    const navigate = useNavigate();

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-12">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Smile Capture Guidelines</h1>
                <p className="text-slate-500 mt-1 font-medium">Follow these instructions for accurate AI symmetry analysis</p>
            </div>

            <div className="bg-medical-50 border border-medical-200 p-6 rounded-2xl flex items-start gap-4 mb-8">
                <div className="p-3 bg-white rounded-xl shadow-sm text-medical-600">
                    <Info size={24} />
                </div>
                <div>
                    <h3 className="font-bold text-medical-900 text-lg mb-1">Why image quality matters</h3>
                    <p className="text-medical-800/80 leading-relaxed text-sm font-medium">Our AI relies on clear facial landmarks to calculate symmetry scores accurate to 0.5mm. Poor lighting or incorrect angles can significantly distort these measurements and lead to false positives.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Rule 1 */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                    <div className="w-12 h-12 bg-slate-50 flex items-center justify-center rounded-full text-slate-700 mb-4 border border-slate-100">
                        <UserSquare2 size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">1. Face Frontal & Centered</h3>
                    <p className="text-slate-500 text-sm mb-4">Patient must look directly into the camera. Ensure the head is not tilted up, down, or sideways.</p>
                    <ul className="space-y-2 text-sm font-medium">
                        <li className="flex items-center gap-2 text-green-700 bg-green-50 p-2 rounded-lg"><Check size={16} /> Both ears visible</li>
                        <li className="flex items-center gap-2 text-red-700 bg-red-50 p-2 rounded-lg"><X size={16} /> Avoid side profiles</li>
                    </ul>
                </div>

                {/* Rule 2 */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                    <div className="w-12 h-12 bg-slate-50 flex items-center justify-center rounded-full text-slate-700 mb-4 border border-slate-100">
                        <Camera size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">2. Natural Full Smile</h3>
                    <p className="text-slate-500 text-sm mb-4">The patient should demonstrate a natural, full (Duchenne) smile revealing both upper and lower teeth slightly.</p>
                    <ul className="space-y-2 text-sm font-medium">
                        <li className="flex items-center gap-2 text-green-700 bg-green-50 p-2 rounded-lg"><Check size={16} /> Teeth slightly parted</li>
                        <li className="flex items-center gap-2 text-red-700 bg-red-50 p-2 rounded-lg"><X size={16} /> Forced or asymmetrical resting face</li>
                    </ul>
                </div>

                {/* Rule 3 */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:col-span-2">
                    <div className="w-12 h-12 bg-slate-50 flex items-center justify-center rounded-full text-slate-700 mb-4 border border-slate-100">
                        <Sun size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">3. Even Lighting</h3>
                    <p className="text-slate-500 text-sm mb-4">Harsh shadows can obscure the midline and lip commissures. Use even, front-facing clinical ring lights if possible.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center gap-2 text-green-700 bg-green-50 p-2 rounded-lg text-sm font-medium"><Check size={16} /> Soft, diffuse lighting</div>
                        <div className="flex items-center gap-2 text-red-700 bg-red-50 p-2 rounded-lg text-sm font-medium"><X size={16} /> Side lighting creating deep shadows</div>
                    </div>
                </div>

            </div>

            <div className="mt-8 flex justify-end">
                <button
                    onClick={() => navigate('/analysis/upload')}
                    className="inline-flex items-center gap-2 bg-medical-600 hover:bg-medical-700 text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-md hover:-translate-y-0.5"
                >
                    Acknowledge & Continue <ArrowRight size={18} />
                </button>
            </div>
        </div>
    );
};

export default SmileCaptureGuidelines;
