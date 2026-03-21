import React from 'react';
import { BookOpen, Camera, ShieldAlert, FileSearch, MailQuestion } from 'lucide-react';

const HelpDocumentation = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-12">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Help & Documentation</h1>
                <p className="text-slate-500 mt-1 font-medium">Learn how to use SmileSense AI effectively in your practice</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <a href="#quickstart" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-medical-200 hover:shadow-md transition-all group block">
                    <div className="w-12 h-12 bg-medical-50 text-medical-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><BookOpen size={24} /></div>
                    <h3 className="font-bold text-slate-800 text-lg mb-2">Quick Start Guide</h3>
                    <p className="text-slate-500 text-sm font-medium leading-relaxed">Learn the basics of adding patients, uploading images, and reading your first AI analysis report.</p>
                </a>

                <a href="#capture" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-medical-200 hover:shadow-md transition-all group block">
                    <div className="w-12 h-12 bg-medical-50 text-medical-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><Camera size={24} /></div>
                    <h3 className="font-bold text-slate-800 text-lg mb-2">Image Capture Mastery</h3>
                    <p className="text-slate-500 text-sm font-medium leading-relaxed">Detailed technical requirements for lighting, framing, and standardized dental photography.</p>
                </a>

                <a href="#metrics" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-medical-200 hover:shadow-md transition-all group block">
                    <div className="w-12 h-12 bg-medical-50 text-medical-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><FileSearch size={24} /></div>
                    <h3 className="font-bold text-slate-800 text-lg mb-2">Understanding AI Metrics</h3>
                    <p className="text-slate-500 text-sm font-medium leading-relaxed">A deep dive into how SmileSense calculates Midline Deviation, Occlusal Cant, and Symmetry Scores.</p>
                </a>

                <a href="#hipaa" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-medical-200 hover:shadow-md transition-all group block">
                    <div className="w-12 h-12 bg-medical-50 text-medical-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><ShieldAlert size={24} /></div>
                    <h3 className="font-bold text-slate-800 text-lg mb-2">Data Privacy & HIPAA</h3>
                    <p className="text-slate-500 text-sm font-medium leading-relaxed">Documentation regarding cloud storage, auto-deletion policies, and clinical data compliance.</p>
                </a>

            </div>

            <div className="mt-12 bg-slate-900 rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-medical-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-2">Still need help?</h2>
                        <p className="text-slate-400 font-medium max-w-md">Our clinical support team is available 24/7 to assist with technical issues or AI interpretation questions.</p>
                    </div>
                    <button className="flex-shrink-0 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-medical-500 hover:bg-medical-400 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-medical-500/25">
                        <MailQuestion size={20} /> Contact Support
                    </button>
                </div>
            </div>

        </div>
    );
};

export default HelpDocumentation;
