import React from 'react';
import { Activity, Clock } from 'lucide-react';

const AnalysisCard = ({ title, date, score, status, onActionClick, actionLabel = "View Details" }) => {
    const getStatusColor = (s) => {
        switch (s?.toLowerCase()) {
            case 'completed': return 'bg-green-100 text-green-700 border-green-200';
            case 'processing': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'failed': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-slate-100 text-slate-700 border-slate-200';
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-5">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
                        <div className="flex items-center text-sm text-slate-500 mt-1 gap-1.5">
                            <Clock size={14} />
                            <span>{date}</span>
                        </div>
                    </div>
                    {status && (
                        <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider border ${getStatusColor(status)}`}>
                            {status}
                        </span>
                    )}
                </div>

                <div className="flex items-end justify-between mt-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-medical-50 rounded-lg text-medical-600">
                            <Activity size={24} />
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-0.5">Symmetry Score</p>
                            <div className="flex items-baseline gap-1">
                                <span className="text-3xl font-bold text-slate-900 leading-none">{score || '--'}</span>
                                <span className="text-sm font-bold text-slate-400">/ 100</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {onActionClick && (
                <div className="bg-slate-50 px-5 py-3 border-t border-slate-100">
                    <button
                        onClick={onActionClick}
                        className="w-full text-center text-sm font-semibold text-medical-600 hover:text-medical-800 transition-colors"
                    >
                        {actionLabel}
                    </button>
                </div>
            )}
        </div>
    );
};

export default AnalysisCard;
