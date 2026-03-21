import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ShieldCheck, FileText, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
            {/* Navigation */}
            <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center gap-2">
                            <img src="/logo.png" alt="SmileSense AI Logo" className="h-8 w-auto object-contain" onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }} />
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-medical-700 to-medical-500">
                                SmileSense AI
                            </span>
                        </div>
                        <div className="flex gap-4">
                            <button
                                onClick={() => navigate('/login')}
                                className="text-slate-600 hover:text-medical-600 font-medium px-4 py-2 transition-colors"
                            >
                                Login
                            </button>
                            <button
                                onClick={() => navigate('/register')}
                                className="bg-medical-600 hover:bg-medical-700 text-white font-medium px-5 py-2 rounded-lg transition-all shadow-sm shadow-medical-500/30"
                            >
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-white pt-16 pb-32">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03]"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="inline-block py-1 px-3 rounded-full bg-medical-50 border border-medical-100 text-medical-700 text-sm font-semibold tracking-wide mb-6">
                            Next-Generation Dental Technology
                        </span>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-8">
                            AI Powered Smile Analysis for <span className="text-medical-600">Modern Dentistry</span>
                        </h1>
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                            Upload a smile photo and receive instant clinical insights including symmetry, midline deviation, smile arc, and comprehensive aesthetic analysis.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => navigate('/analysis/new')}
                                className="bg-medical-600 hover:bg-medical-700 text-white text-lg font-semibold px-8 py-4 rounded-xl transition-all shadow-lg shadow-medical-500/30 flex items-center justify-center gap-2"
                            >
                                Start Analysis <ArrowRight size={20} />
                            </button>
                            <button
                                onClick={() => navigate('/login')}
                                className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-lg font-semibold px-8 py-4 rounded-xl transition-all flex items-center justify-center"
                            >
                                Login as Dentist
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Clinical precision at your fingertips</h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">Equip your practice with state-of-the-art diagnostic tools powered by deep learning.</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-medical-100 text-medical-600 rounded-xl flex items-center justify-center mb-4">
                                <Activity size={24} />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-900 mb-2">AI Symmetry Detection</h3>
                            <p className="text-slate-600">Instantly quantify facial symmetry with high-precision landmark mapping.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                                <ShieldCheck size={24} />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-900 mb-2">Midline Analysis</h3>
                            <p className="text-slate-600">Detect millimeter-level deviations in dental and facial midlines effortlessly.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-4">
                                <FileText size={24} />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-900 mb-2">Clinical Reports</h3>
                            <p className="text-slate-600">Generate professional, printable PDF documentation for patient files and consultations.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                                <Users size={24} />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-900 mb-2">Patient Management</h3>
                            <p className="text-slate-600">Organize records, track progress over time, and compare historical analyses.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section className="py-24 bg-white border-y border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">How It Works</h2>
                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { step: '01', title: 'Upload Image', desc: 'Securely upload a patient smile photo via our portal or live webcam.' },
                            { step: '02', title: 'Landmark Detection', desc: 'Our AI maps 468 facial points using MediaPipe face mesh geometry.' },
                            { step: '03', title: 'Clinical Analysis', desc: 'Algorithms calculate smile arc, cant, and midline deviation in seconds.' },
                            { step: '04', title: 'Download Report', desc: 'Review the visual overlays and export the diagnostic PDF.' }
                        ].map((item, idx) => (
                            <div key={idx} className="relative">
                                <div className="text-5xl font-black text-slate-100 mb-4">{item.step}</div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                                <p className="text-slate-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section className="py-20 bg-slate-900 text-white text-center">
                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-2xl font-bold mb-8 text-slate-300">Powered By Industry Standard AI</h2>
                    <div className="flex flex-wrap justify-center gap-8 items-center text-slate-400 font-medium font-mono text-xl">
                        <span className="flex items-center gap-2"><CheckCircle2 size={24} className="text-medical-500" /> MediaPipe</span>
                        <span className="flex items-center gap-2"><CheckCircle2 size={24} className="text-medical-500" /> OpenCV</span>
                        <span className="flex items-center gap-2"><CheckCircle2 size={24} className="text-medical-500" /> Deep Learning</span>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-50 py-12 border-t border-slate-200">
                <div className="max-w-7xl mx-auto px-4 text-center text-slate-500">
                    <div className="flex items-center justify-center gap-2 mb-6">
                        <img src="/logo.png" alt="SmileSense AI Logo" className="h-6 w-auto object-contain grayscale opacity-60" onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }} />
                        <span className="text-lg font-bold text-slate-700">SmileSense AI</span>
                    </div>
                    <div className="flex justify-center gap-6 mb-8 text-sm font-medium">
                        <a href="#" className="hover:text-medical-600">Contact</a>
                        <a href="#" className="hover:text-medical-600">Privacy Policy</a>
                        <a href="#" className="hover:text-medical-600">About</a>
                        <a href="#" className="hover:text-medical-600">Terms of Service</a>
                    </div>
                    <p className="text-sm">© {new Date().getFullYear()} SmileSense AI. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
