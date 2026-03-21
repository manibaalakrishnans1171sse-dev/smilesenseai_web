import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import TopNavbar from './TopNavbar';
import SidebarNavigation from './SidebarNavigation';
import { useAuth } from '../../context/AuthContext';

const DashboardLayout = () => {
    const { user } = useAuth();

    // Basic route protection
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="h-screen flex flex-col overflow-hidden bg-slate-50">
            <TopNavbar />
            <div className="flex flex-1 overflow-hidden">
                <SidebarNavigation />
                <main className="flex-1 overflow-y-auto p-6 md:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
export default DashboardLayout;
