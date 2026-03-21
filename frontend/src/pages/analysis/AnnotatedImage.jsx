import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ZoomIn, Download } from 'lucide-react';

const AnnotatedImage = () => {
    const navigate = useNavigate();

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/analysis/results')} className="p-2.5 text-slate-400 hover:text-slate-700 bg-white border border-slate-200 rounded-xl shadow-sm transition-all"><ArrowLeft size={20} /></button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Annotated Results</h1>
                        <p className="text-slate-500 mt-1 text-sm font-medium">AI detected landmarks and symmetry lines</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="p-2.5 text-slate-600 hover:bg-slate-100 bg-white border border-slate-200 rounded-xl shadow-sm transition-all"><ZoomIn size={18} /></button>
                    <button className="p-2.5 text-slate-600 hover:bg-slate-100 bg-white border border-slate-200 rounded-xl shadow-sm transition-all"><Download size={18} /></button>
                </div>
            </div>

            <div className="bg-slate-900 rounded-3xl shadow-lg border border-slate-800 overflow-hidden aspect-[16/9] relative flex items-center justify-center group">
                <div className="absolute inset-0 bg-gradient-to-tr from-medical-900/20 to-transparent"></div>
                {/* Mock annotations */}
                <div className="absolute w-1/2 h-0.5 bg-green-400 z-10 top-[30%] left-[25%] transform -rotate-2 mix-blend-screen shadow-[0_0_8px_rgba(74,222,128,0.8)]"></div>
                <div className="absolute h-1/2 w-0.5 bg-blue-400 z-10 top-[20%] left-1/2 mix-blend-screen shadow-[0_0_8px_rgba(96,165,250,0.8)]"></div>
                <div className="absolute w-[40%] h-0.5 bg-red-400 z-10 bottom-[30%] left-[30%] transform rotate-1 mix-blend-screen shadow-[0_0_8px_rgba(248,113,113,0.8)]"></div>

                {/* Mock dots */}
                <div className="absolute w-3 h-3 rounded-full bg-yellow-400 z-20 top-[30%] left-[25%] transform -translate-x-1.5 -translate-y-1.5 shadow-[0_0_12px_rgba(250,204,21,1)]"></div>
                <div className="absolute w-3 h-3 rounded-full bg-yellow-400 z-20 top-[32%] right-[25%] transform translate-x-1.5 -translate-y-1.5 shadow-[0_0_12px_rgba(250,204,21,1)]"></div>
                <div className="absolute w-3 h-3 rounded-full bg-yellow-400 z-20 bottom-[30%] left-[30%] transform -translate-x-1.5 -translate-y-1.5 shadow-[0_0_12px_rgba(250,204,21,1)]"></div>
                <div className="absolute w-3 h-3 rounded-full bg-yellow-400 z-20 bottom-[29%] right-[30%] transform translate-x-1.5 -translate-y-1.5 shadow-[0_0_12px_rgba(250,204,21,1)]"></div>

                <div className="z-30 absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm">
                    <p className="text-white font-semibold uppercase tracking-widest text-sm bg-black/60 px-8 py-3 rounded-full border border-white/20 shadow-2xl">
                        Interactive Image Viewer Simulated
                    </p>
                </div>
            </div>

            <div className="flex flex-wrap gap-4 p-5 bg-white rounded-2xl shadow-sm border border-slate-100 justify-center">
                <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-50 rounded-lg text-sm font-semibold text-slate-700 border border-slate-100"><div className="w-4 h-4 rounded-full bg-blue-400 shadow-sm border border-blue-500/20"></div>Facial Midline</div>
                <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-50 rounded-lg text-sm font-semibold text-slate-700 border border-slate-100"><div className="w-4 h-4 rounded-full bg-green-400 shadow-sm border border-green-500/20"></div>Pupillary Line</div>
                <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-50 rounded-lg text-sm font-semibold text-slate-700 border border-slate-100"><div className="w-4 h-4 rounded-full bg-red-400 shadow-sm border border-red-500/20"></div>Occlusal Plane</div>
                <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-50 rounded-lg text-sm font-semibold text-slate-700 border border-slate-100"><div className="w-4 h-4 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.5)] border border-yellow-500/20"></div>Landmark Points</div>
            </div>
        </div>
    );
};
export default AnnotatedImage;
