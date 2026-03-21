import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ message = "Loading...", fullScreen = false }) => {
    const content = (
        <div className="flex flex-col items-center justify-center space-y-4 text-medical-600">
            <Loader2 className="animate-spin text-medical-500" size={48} strokeWidth={2.5} />
            <p className="text-lg tracking-wide font-medium animate-pulse text-slate-600">{message}</p>
        </div>
    );

    if (fullScreen) {
        return (
            <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
                {content}
            </div>
        );
    }

    return <div className="p-8 w-full flex items-center justify-center h-full min-h-[50vh]">{content}</div>;
};
export default LoadingSpinner;
