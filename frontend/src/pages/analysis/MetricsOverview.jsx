import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Activity, Info } from 'lucide-react';

const MetricsOverview = () => {
    const navigate = useNavigate();

    const metrics = [
        { name: "Inter-Pupillary Distance", value: "62.4 mm", status: "normal", reference: "60-65 mm" },
        { name: "Smile Width (Commissure)", value: "48.2 mm", status: "normal", reference: "45-55 mm" },
        { name: "Midline Deviation", value: "1.0 mm L", status: "warning", reference: "< 2.0 mm" },
        { name: "Occlusal Cant", value: "2.5° R", status: "alert", reference: "< 1.5°" },
        { name: "Lip Deviation (Rest)", value: "0.5 mm", status: "normal", reference: "< 1.0 mm" },
        { name: "Max Gingival Exposure", value: "1.5 mm", status: "normal", reference: "1-2 mm" },
    ];

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex items-center gap-4 mb-4">
                <button onClick={() => navigate('/analysis/results')} className="p-2.5 text-slate-400 hover:text-slate-700 bg-white border border-slate-200 rounded-xl shadow-sm transition-all"><ArrowLeft size={20} /></button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Clinical Metrics</h1>
                    <p className="text-slate-500 mt-1 text-sm font-medium">Detailed millimeter and degree measurements from AI analysis</p>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center gap-3 text-slate-800 font-bold text-lg">
                    <Activity size={20} className="text-medical-600" />
                    Computed Parameters Table
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white border-b border-slate-100 text-slate-500 text-sm font-semibold uppercase tracking-wider">
                            <tr>
                                <th className="px-8 py-5">Measurement Name</th>
                                <th className="px-8 py-5">Value</th>
                                <th className="px-8 py-5">Status</th>
                                <th className="px-8 py-5 text-right">Reference Range</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {metrics.map((metric, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-8 py-5 font-semibold text-slate-800">{metric.name}</td>
                                    <td className="px-8 py-5 font-bold text-slate-900 text-lg">{metric.value}</td>
                                    <td className="px-8 py-5">
                                        {metric.status === 'normal' && <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold text-green-700 bg-green-100 border border-green-200 uppercase tracking-wide">Normal</span>}
                                        {metric.status === 'warning' && <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold text-amber-700 bg-amber-100 border border-amber-200 uppercase tracking-wide">Moderate</span>}
                                        {metric.status === 'alert' && <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold text-red-700 bg-red-100 border border-red-200 uppercase tracking-wide">Abnormal</span>}
                                    </td>
                                    <td className="px-8 py-5 text-right font-medium text-slate-500">{metric.reference}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 flex items-start gap-4">
                <Info className="flex-shrink-0 text-blue-500 mt-0.5" size={20} />
                <div>
                    <h4 className="font-semibold text-blue-900 mb-1">Clinical Interpretation Guideline</h4>
                    <p className="text-blue-800/80 text-sm leading-relaxed">
                        Measurements are AI-derived estimates based on the photo provided. Slight variations may exist depending on camera angle, distortion, and patient positioning. Always verify visually.
                    </p>
                </div>
            </div>
        </div>
    );
};
export default MetricsOverview;
