import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Settings as SettingsIcon, Shield, Bell, HardDrive, Cpu, Save, Key, Globe, Database, Trash2 } from 'lucide-react';

const Settings = () => {
    const { user, login } = useAuth();

    // Tab state
    const [activeTab, setActiveTab] = useState('profile');

    // Local state for settings form
    const [profile, setProfile] = useState({
        name: user?.name || '',
        role: user?.role || '',
        clinic: 'SmileSense Dental Care'
    });

    const [aiSettings, setAiSettings] = useState({
        sensitivity: 'medium', // low, medium, high
        autoGenerateReports: true,
        saveImagesLocally: true
    });

    const [notifications, setNotifications] = useState({
        emailAlerts: true,
        reportReady: true,
        weeklySummary: false,
        systemUpdates: true
    });

    const handleSave = () => {
        // Update simple auth context as a mock save
        if (activeTab === 'profile') {
            login({ ...user, name: profile.name, role: profile.role });
        }
        alert("Settings saved successfully!");
    };

    const renderTabs = () => {
        const tabs = [
            { id: 'profile', icon: SettingsIcon, label: 'General Profile' },
            { id: 'ai', icon: Cpu, label: 'AI Configuration' },
            { id: 'notifications', icon: Bell, label: 'Notifications' },
            { id: 'security', icon: Shield, label: 'Security' },
            { id: 'storage', icon: HardDrive, label: 'Data Storage' },
        ];

        return tabs.map((tab) => (
            <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 font-medium rounded-xl text-left transition-colors ${activeTab === tab.id
                        ? 'bg-medical-50 text-medical-700 font-semibold border border-medical-100'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                    }`}
            >
                <tab.icon size={18} /> {tab.label}
            </button>
        ));
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'profile':
                return (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
                            <h2 className="font-semibold text-slate-800">Clinic Profile</h2>
                        </div>
                        <div className="p-6 space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Clinician Name</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2.5 bg-slate-50 rounded-lg border border-slate-200 focus:bg-white focus:border-medical-500 outline-none transition-all"
                                    value={profile.name}
                                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Role/Title</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2.5 bg-slate-50 rounded-lg border border-slate-200 focus:bg-white focus:border-medical-500 outline-none transition-all"
                                        value={profile.role}
                                        onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Clinic Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2.5 bg-slate-50 rounded-lg border border-slate-200 focus:bg-white focus:border-medical-500 outline-none transition-all"
                                        value={profile.clinic}
                                        onChange={(e) => setProfile({ ...profile, clinic: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'ai':
                return (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                            <h2 className="font-semibold text-slate-800">Diagnostic AI Settings</h2>
                            <span className="text-xs bg-medical-100 text-medical-700 px-2 py-1 rounded font-bold uppercase tracking-wider">Pro</span>
                        </div>
                        <div className="p-6 space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-3">Landmark Detection Sensitivity</label>
                                <div className="flex flex-col sm:flex-row bg-slate-50 p-1 rounded-xl border border-slate-200 gap-1 sm:gap-0">
                                    <button
                                        onClick={() => setAiSettings({ ...aiSettings, sensitivity: 'low' })}
                                        className={`flex-1 py-2 px-4 text-sm font-medium rounded-lg transition-colors ${aiSettings.sensitivity === 'low' ? 'bg-white shadow border border-slate-200 text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
                                    >Low (Lenient)</button>
                                    <button
                                        onClick={() => setAiSettings({ ...aiSettings, sensitivity: 'medium' })}
                                        className={`flex-1 py-2 px-4 text-sm font-medium rounded-lg transition-colors ${aiSettings.sensitivity === 'medium' ? 'bg-white shadow border border-slate-200 text-medical-600' : 'text-slate-500 hover:text-slate-700'}`}
                                    >Medium (Standard)</button>
                                    <button
                                        onClick={() => setAiSettings({ ...aiSettings, sensitivity: 'high' })}
                                        className={`flex-1 py-2 px-4 text-sm font-medium rounded-lg transition-colors ${aiSettings.sensitivity === 'high' ? 'bg-white shadow border border-slate-200 text-amber-600' : 'text-slate-500 hover:text-slate-700'}`}
                                    >High (Strict)</button>
                                </div>
                                <p className="text-xs text-slate-500 mt-2">Strict mode will flag deviations as small as 0.5mm. Standard uses 1.5mm tolerance.</p>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800">Auto-Generate Reports</h3>
                                    <p className="text-xs text-slate-500 mt-0.5">Automatically compile a PDF upon analysis completion.</p>
                                </div>
                                <button
                                    onClick={() => setAiSettings({ ...aiSettings, autoGenerateReports: !aiSettings.autoGenerateReports })}
                                    className={`w-12 h-6 rounded-full transition-colors relative flex-shrink-0 ${aiSettings.autoGenerateReports ? 'bg-medical-500' : 'bg-slate-300'}`}
                                >
                                    <div className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${aiSettings.autoGenerateReports ? 'left-7' : 'left-1'}`}></div>
                                </button>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800">Save Images Locally</h3>
                                    <p className="text-xs text-slate-500 mt-0.5">Store uploaded patient images on this device.</p>
                                </div>
                                <button
                                    onClick={() => setAiSettings({ ...aiSettings, saveImagesLocally: !aiSettings.saveImagesLocally })}
                                    className={`w-12 h-6 rounded-full transition-colors relative flex-shrink-0 ${aiSettings.saveImagesLocally ? 'bg-medical-500' : 'bg-slate-300'}`}
                                >
                                    <div className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${aiSettings.saveImagesLocally ? 'left-7' : 'left-1'}`}></div>
                                </button>
                            </div>
                        </div>
                    </div>
                );
            case 'notifications':
                return (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
                            <h2 className="font-semibold text-slate-800">Alerts & Notifications</h2>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800">Email Alerts</h3>
                                    <p className="text-xs text-slate-500 mt-0.5">Receive email for clinical events.</p>
                                </div>
                                <button onClick={() => setNotifications({ ...notifications, emailAlerts: !notifications.emailAlerts })} className={`w-12 h-6 rounded-full transition-colors relative flex-shrink-0 ${notifications.emailAlerts ? 'bg-medical-500' : 'bg-slate-300'}`}>
                                    <div className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${notifications.emailAlerts ? 'left-7' : 'left-1'}`}></div>
                                </button>
                            </div>
                            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800">Report Ready Notification</h3>
                                    <p className="text-xs text-slate-500 mt-0.5">Alert when patient AI analysis is complete.</p>
                                </div>
                                <button onClick={() => setNotifications({ ...notifications, reportReady: !notifications.reportReady })} className={`w-12 h-6 rounded-full transition-colors relative flex-shrink-0 ${notifications.reportReady ? 'bg-medical-500' : 'bg-slate-300'}`}>
                                    <div className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${notifications.reportReady ? 'left-7' : 'left-1'}`}></div>
                                </button>
                            </div>
                            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800">Weekly Clinical Summary</h3>
                                    <p className="text-xs text-slate-500 mt-0.5">Summary of all patients analyzed this week.</p>
                                </div>
                                <button onClick={() => setNotifications({ ...notifications, weeklySummary: !notifications.weeklySummary })} className={`w-12 h-6 rounded-full transition-colors relative flex-shrink-0 ${notifications.weeklySummary ? 'bg-medical-500' : 'bg-slate-300'}`}>
                                    <div className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${notifications.weeklySummary ? 'left-7' : 'left-1'}`}></div>
                                </button>
                            </div>
                            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800">System Updates</h3>
                                    <p className="text-xs text-slate-500 mt-0.5">Alerts regarding platform maintenance or new features.</p>
                                </div>
                                <button onClick={() => setNotifications({ ...notifications, systemUpdates: !notifications.systemUpdates })} className={`w-12 h-6 rounded-full transition-colors relative flex-shrink-0 ${notifications.systemUpdates ? 'bg-medical-500' : 'bg-slate-300'}`}>
                                    <div className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${notifications.systemUpdates ? 'left-7' : 'left-1'}`}></div>
                                </button>
                            </div>
                        </div>
                    </div>
                );
            case 'security':
                return (
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                                <Key size={18} className="text-slate-500" />
                                <h2 className="font-semibold text-slate-800">Password Management</h2>
                            </div>
                            <div className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Current Password</label>
                                    <input type="password" placeholder="••••••••" className="w-full px-4 py-2 bg-slate-50 rounded-lg border border-slate-200 focus:bg-white focus:border-medical-500 outline-none transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">New Password</label>
                                    <input type="password" placeholder="••••••••" className="w-full px-4 py-2 bg-slate-50 rounded-lg border border-slate-200 focus:bg-white focus:border-medical-500 outline-none transition-all" />
                                </div>
                                <button className="mt-2 bg-slate-800 hover:bg-slate-900 text-white px-6 py-2 rounded-lg font-medium transition-colors text-sm">Update Password</button>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                                <Globe size={18} className="text-slate-500" />
                                <h2 className="font-semibold text-slate-800">Active Sessions</h2>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center justify-between p-4 border border-medical-200 bg-medical-50 rounded-xl">
                                    <div>
                                        <p className="font-semibold text-slate-800">Windows PC - Chrome</p>
                                        <p className="text-xs text-medical-600 font-medium">Current Session (Chennai, India)</p>
                                    </div>
                                    <span className="h-2 w-2 bg-green-500 rounded-full"></span>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'storage':
                return (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                            <Database size={18} className="text-slate-500" />
                            <h2 className="font-semibold text-slate-800">Clinical Data Management</h2>
                        </div>
                        <div className="p-6">

                            <div className="mb-8">
                                <h3 className="text-sm font-semibold text-slate-800 mb-4">Storage Usage</h3>
                                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden mb-2">
                                    <div className="h-full bg-medical-500 w-[45%]"></div>
                                </div>
                                <div className="flex justify-between text-xs text-slate-500 font-medium tracking-wide">
                                    <span>2.4 GB Used (45%)</span>
                                    <span>5 GB Total</span>
                                </div>
                                <div className="mt-4 flex gap-4 text-xs">
                                    <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-medical-500"></span> Photos (1.8 GB)</div>
                                    <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span> Reports (0.6 GB)</div>
                                </div>
                            </div>

                            <div className="border-t border-slate-100 pt-6 space-y-4">
                                <div className="p-4 rounded-xl border border-amber-200 bg-amber-50">
                                    <div className="flex gap-3">
                                        <Trash2 className="text-amber-600 flex-shrink-0" size={20} />
                                        <div>
                                            <h4 className="font-bold text-amber-900 text-sm">Clear Analysis Cache</h4>
                                            <p className="text-xs text-amber-700/80 mt-1 leading-relaxed">Remove temporary processing files. This will not delete patient records or final reports.</p>
                                            <button className="mt-3 px-4 py-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg transition-colors">Clear Cache (80 MB)</button>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-4 rounded-xl border border-red-200 bg-red-50">
                                    <div className="flex gap-3">
                                        <Shield className="text-red-500 flex-shrink-0" size={20} />
                                        <div>
                                            <h4 className="font-bold text-red-900 text-sm">HIPAA Data Export</h4>
                                            <p className="text-xs text-red-700/80 mt-1 leading-relaxed">Download a complete structured JSON archive of all clinical records and patient data.</p>
                                            <button className="mt-3 px-4 py-1.5 bg-red-500 hover:bg-red-600 text-white text-xs font-bold rounded-lg transition-colors">Request Archive</button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-12">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Platform Settings</h1>
                <p className="text-slate-500 mt-1 font-medium">Manage your clinic profile and system configuration</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Sidebar Settings Nav */}
                <div className="md:col-span-1 space-y-2">
                    {renderTabs()}
                </div>

                {/* Settings Content Area */}
                <div className="md:col-span-3">
                    {renderContent()}

                    {/* Show save button globally at bottom for applicable sections */}
                    {(activeTab === 'profile' || activeTab === 'ai' || activeTab === 'notifications') && (
                        <div className="flex justify-end pt-6">
                            <button
                                onClick={handleSave}
                                className="inline-flex items-center gap-2 bg-medical-600 hover:bg-medical-700 text-white px-8 py-3 rounded-xl font-medium transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                            >
                                <Save size={18} /> Save Settings
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
export default Settings;
