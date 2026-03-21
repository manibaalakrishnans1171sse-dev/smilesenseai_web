import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutTemplate, ArrowLeft } from 'lucide-react';

const ForgotPassword = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <div className="flex flex-col items-center mb-6">
                    <img src="/logo.png" alt="SmileSense AI Logo" className="h-16 w-auto object-contain mb-4" onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }} />
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Reset Password</h1>
                    <p className="text-slate-500 mt-2 text-center">We'll send you instructions to reset your password</p>
                </div>

                {submitted ? (
                    <div className="bg-green-50 text-green-800 p-5 rounded-xl mb-6 text-center border border-green-100 flex flex-col items-center gap-2">
                        <div className="p-2 bg-green-100 text-green-600 rounded-full mb-2">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                        <p className="font-medium">Check your email for the reset link!</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
                            <input type="email" required className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-200 outline-none transition-all" placeholder="doctor@clinic.com" />
                        </div>
                        <button type="submit" className="w-full py-3 bg-medical-600 hover:bg-medical-700 text-white rounded-lg font-medium transition-all shadow-sm hover:shadow-md">
                            Send Reset Link
                        </button>
                    </form>
                )}

                <div className="mt-8 text-center text-sm">
                    <Link to="/login" className="font-medium text-slate-500 hover:text-slate-900 inline-flex items-center gap-2 transition-colors">
                        <ArrowLeft size={16} /> Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
};
export default ForgotPassword;
