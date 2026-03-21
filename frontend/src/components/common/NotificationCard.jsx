import React from 'react';
import { BellRing, CheckCircle, AlertTriangle, Info } from 'lucide-react';

const NotificationCard = ({ type = 'info', title, message, time, read = false }) => {
    const getIcon = () => {
        switch (type) {
            case 'success': return <CheckCircle size={20} className="text-green-500" />;
            case 'warning': return <AlertTriangle size={20} className="text-amber-500" />;
            case 'alert': return <BellRing size={20} className="text-medical-500" />;
            default: return <Info size={20} className="text-blue-500" />;
        }
    };

    const getBgColor = () => {
        if (read) return 'bg-white';
        switch (type) {
            case 'success': return 'bg-green-50/50';
            case 'warning': return 'bg-amber-50/50';
            case 'alert': return 'bg-medical-50/50';
            default: return 'bg-blue-50/50';
        }
    };

    return (
        <div className={`p-5 rounded-2xl border ${read ? 'border-slate-100 opacity-75' : 'border-slate-200 shadow-sm'} ${getBgColor()} flex gap-4 transition-all hover:opacity-100`}>
            <div className="mt-0.5 flex-shrink-0">
                {getIcon()}
            </div>
            <div className="flex-1">
                <div className="flex justify-between items-start gap-2">
                    <h4 className={`text-sm font-bold ${read ? 'text-slate-700' : 'text-slate-900'}`}>{title}</h4>
                    <span className="text-xs font-semibold text-slate-400 whitespace-nowrap">{time}</span>
                </div>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed pr-8">{message}</p>
            </div>
        </div>
    );
};

export default NotificationCard;
