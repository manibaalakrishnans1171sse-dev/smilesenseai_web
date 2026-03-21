import React, { useState } from 'react';
import NotificationCard from '../../components/common/NotificationCard';
import { Settings, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NotificationsPage = () => {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'success', title: 'Analysis Complete', message: 'The AI symmetry analysis for patient Tarun Kumar has finished processing.', time: '2 mins ago', read: false },
        { id: 2, type: 'alert', title: 'Report Ready', message: 'A printable PDF report is now available for download for Jane Doe.', time: '1 hour ago', read: false },
        { id: 3, type: 'warning', title: 'Quality Check Failed', message: 'The image uploaded for John Smith was too dark. Please request a retake.', time: '3 hours ago', read: true },
        { id: 4, type: 'info', title: 'System Update', message: 'SmileSense AI models were updated to version 2.1 last night. Precision improved by 4%.', time: '1 day ago', read: true },
        { id: 5, type: 'info', title: 'Weekly Summary', message: 'You have analyzed 14 patients this week. Your average processing time is 4.2 seconds.', time: '3 days ago', read: true },
    ]);

    const markAllRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-12">
            <div className="flex items-end justify-between mb-8">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">System Notifications</h1>
                        {unreadCount > 0 && (
                            <span className="bg-medical-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                {unreadCount} New
                            </span>
                        )}
                    </div>
                    <p className="text-slate-500 mt-1 font-medium">Alerts, analysis updates, and system messages</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={markAllRead}
                        disabled={unreadCount === 0}
                        className="text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors disabled:opacity-50 flex items-center gap-1.5"
                    >
                        <CheckCircle2 size={16} /> Mark all read
                    </button>
                    <button onClick={() => navigate('/settings')} className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-colors">
                        <Settings size={18} />
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
                {notifications.length === 0 ? (
                    <div className="text-center py-12 text-slate-400 font-medium">You have no notifications.</div>
                ) : (
                    notifications.map(notification => (
                        <NotificationCard key={notification.id} {...notification} />
                    ))
                )}
            </div>
        </div>
    );
};

export default NotificationsPage;
