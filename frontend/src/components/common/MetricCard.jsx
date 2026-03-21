import React from 'react';

const MetricCard = ({ title, value, unit, status = 'default', icon: Icon }) => {
    const statusColors = {
        normal: 'text-green-600 bg-green-50 border-green-100',
        warning: 'text-amber-600 bg-amber-50 border-amber-100',
        alert: 'text-red-600 bg-red-50 border-red-100',
        default: 'text-medical-600 bg-medical-50 border-medical-100'
    };

    const colorClass = statusColors[status] || statusColors.default;

    return (
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
            {Icon && (
                <div className={`p-3 rounded-xl border ${colorClass}`}>
                    <Icon size={24} strokeWidth={2} />
                </div>
            )}
            <div>
                <h3 className="text-sm font-medium text-slate-500 mb-1">{title}</h3>
                <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-bold text-slate-800 tracking-tight">{value}</span>
                    {unit && <span className="text-sm font-medium text-slate-500">{unit}</span>}
                </div>
            </div>
        </div>
    );
};
export default MetricCard;
