import React from 'react';
import { CheckCircle2, AlertTriangle, Info } from 'lucide-react';

const AnalysisResultCard = ({ score, findings }) => {
    let statusIcon = <Info className="text-medical-500" />;
    let statusBg = "bg-medical-50";
    let statusText = "text-medical-700";

    if (score >= 90) {
        statusIcon = <CheckCircle2 className="text-green-500" />;
        statusBg = "bg-green-50";
        statusText = "text-green-700";
    } else if (score < 80) {
        statusIcon = <AlertTriangle className="text-amber-500" />;
        statusBg = "bg-amber-50";
        statusText = "text-amber-700";
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-100">
                <div>
                    <h2 className="text-lg font-semibold text-slate-800">Symmetry Score</h2>
                    <p className="text-slate-500 text-sm mt-1">Overall assessment of smile balance</p>
                </div>
                <div className={`text-4xl font-bold px-5 py-3 rounded-xl ${statusBg} ${statusText} flex items-center gap-3 shadow-inner border border-white/20`}>
                    {statusIcon}
                    {score}%
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="font-medium text-slate-800">Key Findings</h3>
                <ul className="space-y-3">
                    {findings.map((finding, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                            <div className="mt-2 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-medical-500" />
                            <span className="text-slate-600 leading-relaxed">{finding}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};
export default AnalysisResultCard;
