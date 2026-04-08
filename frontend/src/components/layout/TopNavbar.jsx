import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, LogOut, LayoutTemplate } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TopNavbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="bg-white border-b border-medical-100 flex items-center justify-between px-6 py-4 shadow-sm h-16 shrink-0">
            <div className="flex items-center gap-2 text-medical-700">
                <img src="/logo.png" alt="SmileSense AI Logo" className="h-8 max-w-full object-contain" onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }} />
                <h1 className="text-xl font-bold tracking-tight">SmileSense AI</h1>
            </div>
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/settings')}
                    className="flex items-center gap-2 text-slate-600 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100 hover:bg-medical-50 hover:border-medical-200 hover:text-medical-700 transition-all cursor-pointer group"
                >
                    <User size={16} className="text-medical-500 group-hover:scale-110 transition-transform" />
                    <span className="font-medium text-sm">{user?.name || 'Guest'}</span>
                </button>
                <button
                    onClick={handleLogout}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    title="Logout"
                >
                    <LogOut size={18} />
                </button>
            </div>
        </div>
    );
};
export default TopNavbar;
