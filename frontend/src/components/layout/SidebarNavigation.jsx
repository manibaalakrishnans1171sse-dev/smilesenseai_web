import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, ImagePlus, FileText, Settings } from 'lucide-react';

const SidebarNavigation = () => {
    const navItems = [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { label: 'Patients', path: '/patients', icon: Users },
        { label: 'New Analysis', path: '/analysis/new', icon: ImagePlus },
        { label: 'Reports', path: '/reports', icon: FileText },
        { label: 'Settings', path: '/settings', icon: Settings },
    ];

    return (
        <div className="w-64 bg-white border-r border-medical-100 flex flex-col h-full shadow-sm shrink-0">
            <nav className="flex-1 px-4 py-6 space-y-1.5">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                                ? 'bg-medical-50 text-medical-700 font-semibold shadow-sm'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-medical-600'
                            }`
                        }
                    >
                        <item.icon size={20} strokeWidth={2.5} />
                        <span className="tracking-wide">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-100 flex flex-col items-center justify-center gap-2">
                <img src="/logo.png" alt="SmileSense AI Logo" className="h-6 w-auto object-contain opacity-50 grayscale" onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }} />
                <div className="text-xs text-slate-400 text-center">
                    SmileSense AI v1.0.0<br />Clinical Analysis
                </div>
            </div>
        </div>
    );
};
export default SidebarNavigation;
