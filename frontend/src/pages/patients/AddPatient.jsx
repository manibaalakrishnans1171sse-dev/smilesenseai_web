import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '../../context/AnalysisContext';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import { patientService } from '../../services/api';

const AddPatient = () => {
    const navigate = useNavigate();
    const { patients, setPatients } = useAnalysis();

    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: 'Male',
        notes: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            await patientService.createPatient(formData);
            navigate('/patients');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to create patient');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center gap-4 mb-2">
                <button
                    onClick={() => navigate('/patients')}
                    className="p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 bg-white border border-slate-200 rounded-xl shadow-sm transition-all"
                >
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Add New Patient</h1>
                    <p className="text-slate-500 mt-1 text-sm">Enter patient clinical details</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-10">
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-2">
                        <span className="font-medium">{error}</span>
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Patient Full Name</label>
                            <input type="text" required placeholder="e.g. John Doe"
                                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:bg-white focus:border-medical-500 focus:ring-4 focus:ring-medical-500/10 outline-none transition-all"
                                value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Age</label>
                            <input type="number" required placeholder="e.g. 34" min="1" max="150"
                                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:bg-white focus:border-medical-500 focus:ring-4 focus:ring-medical-500/10 outline-none transition-all"
                                value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Gender</label>
                            <select
                                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:bg-white focus:border-medical-500 focus:ring-4 focus:ring-medical-500/10 outline-none transition-all"
                                value={formData.gender} onChange={e => setFormData({ ...formData, gender: e.target.value })}
                            >
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Clinical Notes (Optional)</label>
                            <textarea
                                rows="4" placeholder="Add any relevant dental history or clinical notes..."
                                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:bg-white focus:border-medical-500 focus:ring-4 focus:ring-medical-500/10 outline-none transition-all resize-none"
                                value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="flex justify-end pt-6 border-t border-slate-100">
                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex items-center gap-2 bg-medical-600 hover:bg-medical-700 disabled:bg-medical-400 text-white px-8 py-3 rounded-xl font-medium transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 disabled:hover:translate-y-0"
                        >
                            {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                            {loading ? 'Saving...' : 'Save Patient Record'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
export default AddPatient;
