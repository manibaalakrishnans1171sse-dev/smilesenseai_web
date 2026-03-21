import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

const ComparisonTable = ({ previousAnalysis, currentAnalysis, metrics }) => {
    // previousAnalysis = { date: '...', metrics: { metricKey: value } }

    const getChangeIcon = (prev, curr) => {
        if (prev === curr) return <Minus size={16} className="text-slate-400" />;
        if (curr > prev) return <ArrowUpRight size={16} className="text-red-500" />;
        return <ArrowDownRight size={16} className="text-green-500" />; // Assuming lower deviation is better usually
    };

    const getChangeLabel = (prev, curr) => {
        if (typeof prev !== 'number' || typeof curr !== 'number') return '-';
        const diff = Math.abs(curr - prev).toFixed(1);
        return diff;
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                        <tr>
                            <th className="px-6 py-4">Clinical Metric</th>
                            <th className="px-6 py-4">Previous ({previousAnalysis?.date || 'N/A'})</th>
                            <th className="px-6 py-4">Current ({currentAnalysis?.date || 'N/A'})</th>
                            <th className="px-6 py-4">Change Δ</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100/80 text-slate-700">
                        {metrics.map((metric, idx) => {
                            const prevValue = previousAnalysis?.metrics?.[metric.key];
                            const currValue = currentAnalysis?.metrics?.[metric.key];

                            return (
                                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-semibold text-slate-900">{metric.label}</td>
                                    <td className="px-6 py-4 text-slate-600 font-medium">{prevValue !== undefined ? `${prevValue}${metric.unit}` : '--'}</td>
                                    <td className="px-6 py-4 font-bold text-medical-700">{currValue !== undefined ? `${currValue}${metric.unit}` : '--'}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-1.5 font-semibold">
                                            {getChangeIcon(prevValue, currValue)}
                                            <span>{getChangeLabel(prevValue, currValue)} {metric.unit}</span>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ComparisonTable;
