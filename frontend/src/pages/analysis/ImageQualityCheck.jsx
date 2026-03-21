import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, AlertCircle, RefreshCw, ArrowRight } from 'lucide-react';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const ImageQualityCheck = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState('checking'); // checking, passed, failed

    useEffect(() => {
        // Simulate an AI quick-check
        const timer = setTimeout(() => {
            // Randomly pass or fail for mockup purposes, leaning towards pass
            if (Math.random() > 0.8) {
                setStatus('failed');
            } else {
                setStatus('passed');
            }
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const handleRetry = () => {
        setStatus('checking');
        setTimeout(() => setStatus('passed'), 1500); // Force pass on retry for UX flow
    };

    return (
        <div className="max-w-2xl mx-auto mt-12">

            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100 text-center relative overflow-hidden">

                {status === 'checking' && (
                    <div className="space-y-6">
                        <LoadingSpinner message="Scanning image quality..." />
                        <p className="text-slate-500 text-sm font-medium">Verifying face centering, lighting, and landmarks.</p>
                    </div>
                )}

                {status === 'passed' && (
                    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                        <div className="w-full h-1 bg-green-500 absolute top-0 left-0"></div>
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-50 text-green-500 mb-2">
                            <CheckCircle2 size={40} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Image Quality Approved</h2>
                        <ul className="text-sm font-medium text-slate-600 max-w-sm mx-auto space-y-3 text-left bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500" /> Face clearly detected</li>
                            <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500" /> Lighting is sufficient</li>
                            <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500" /> Smile landmarks visible</li>
                        </ul>
                        <div className="pt-4">
                            <button
                                onClick={() => navigate('/analysis/processing')}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-medical-600 hover:bg-medical-700 text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-md hover:-translate-y-0.5"
                            >
                                Run AI Analysis <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                )}

                {status === 'failed' && (
                    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                        <div className="w-full h-1 bg-amber-500 absolute top-0 left-0"></div>
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-50 text-amber-500 mb-2">
                            <AlertCircle size={40} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Image Needs Adjustment</h2>

                        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200/50 text-left max-w-sm mx-auto">
                            <p className="text-sm font-bold text-amber-900 mb-3">AI Pre-check found issues:</p>
                            <ul className="text-sm font-medium text-amber-800 space-y-3">
                                <li className="flex items-center gap-2"><X size={16} className="text-amber-500" /> Extensive shadowing detected</li>
                                <li className="flex items-center gap-2"><X size={16} className="text-amber-500" /> Head is tilted right by 4°</li>
                            </ul>
                        </div>

                        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                            <button
                                onClick={() => navigate('/analysis/upload')}
                                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 px-6 py-3.5 rounded-xl font-bold transition-all shadow-sm"
                            >
                                Upload New Image
                            </button>
                            <button
                                onClick={handleRetry}
                                className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-6 py-3.5 rounded-xl font-bold transition-all shadow-md"
                            >
                                <RefreshCw size={18} /> Re-evaluate
                            </button>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

// Local mockup import for the X icon since it was missed from lucide above
import { X } from 'lucide-react';
export default ImageQualityCheck;
