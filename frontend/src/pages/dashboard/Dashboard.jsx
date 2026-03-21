import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Activity, Clock, PlusCircle, CheckCircle2, TrendingUp, UserPlus, Image as ImageIcon, FileText } from 'lucide-react';
import { dashboardService, patientService } from '../../services/api';
import { useAuth } from "../../context/AuthContext";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const MetricCard = ({ title, value, icon: Icon, subtitle }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4">
        <div className="p-3 bg-medical-50 text-medical-600 rounded-xl">
            <Icon size={24} />
        </div>
        <div>
            <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
            <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{value}</h3>
            {subtitle && <p className="text-xs font-semibold text-emerald-600 mt-2">{subtitle}</p>}
        </div>
    </div>
);

const Dashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [stats, setStats] = useState({
        totalPatients: 0,
        totalAnalyses: 0,
        analysesToday: 0,
        avgSymmetryScore: 0,
        aiSuccessRate: 0,
        weeklyTrend: [],
        scoreDistribution: []
    });

    const [recentAnalyses, setRecentAnalyses] = useState([]);
    const [recentPatients, setRecentPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboardData = async () => {
            try {
                const [statsRes, analysesRes, patientsRes] = await Promise.all([
                    dashboardService.getStats(),
                    dashboardService.getRecentAnalyses(),
                    patientService.getPatients() // Slice top 5
                ]);

                setStats(statsRes.data.data);
                setRecentAnalyses(analysesRes.data.data);

                // Sort patients by newest first and take 5
                const sortedPatients = patientsRes.data.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
                setRecentPatients(sortedPatients);
            } catch (error) {
                console.error("Failed to load dashboard data", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) loadDashboardData();
    }, [user]);

    const trendData = stats.weeklyTrend || [];
    const distributionData = stats.scoreDistribution || [];

    if (loading) {
        return <div className="flex h-[60vh] items-center justify-center text-medical-600 font-medium">Loading Dashboard Data...</div>;
    }

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-12">
            {/* Header & Quick Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome back, {user?.name}</h1>
                    <p className="text-slate-500 mt-2 text-base font-medium">Here's your clinical overview for today.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <button onClick={() => navigate('/patients/add')} className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold transition-colors">
                        <UserPlus size={18} /> Add Patient
                    </button>
                    <button onClick={() => navigate('/analysis/new')} className="inline-flex items-center gap-2 bg-medical-600 hover:bg-medical-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-shadow shadow-sm hover:shadow-md hover:-translate-y-0.5">
                        <PlusCircle size={18} /> Start Analysis
                    </button>
                </div>
            </div>

            {/* Top Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <MetricCard title="Total Patients" value={stats.totalPatients} icon={Users} />
                <MetricCard title="Total Analyses" value={stats.totalAnalyses} icon={Activity} />
                <MetricCard title="Analyses Today" value={stats.analysesToday} icon={Clock} subtitle="↑ Active now" />
                <MetricCard title="Avg Score" value={`${stats.avgSymmetryScore}/100`} icon={TrendingUp} />
                <MetricCard title="AI Success" value={`${stats.aiSuccessRate}%`} icon={CheckCircle2} />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Weekly Analysis Trend</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorAnalyses" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                <Tooltip cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Area type="monotone" dataKey="analyses" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorAnalyses)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Symmetry Score Distribution</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={distributionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Bar dataKey="count" fill="#4f46e5" radius={[6, 6, 0, 0]} maxBarSize={50} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Tables Row */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Recent Patients */}
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h3 className="text-lg font-bold text-slate-800">Recent Patients</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-white border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                                <tr>
                                    <th className="px-6 py-4">Patient Name</th>
                                    <th className="px-6 py-4">Added</th>
                                    <th className="px-6 py-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 text-slate-700 font-medium">
                                {recentPatients.map(p => (
                                    <tr key={p.id} className="hover:bg-slate-50/80 cursor-pointer" onClick={() => navigate(`/patients/${p.id}`)}>
                                        <td className="px-6 py-4 font-bold text-slate-900">{p.name}</td>
                                        <td className="px-6 py-4 text-slate-500">{new Date(p.createdAt).toLocaleDateString()}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2.5 py-1 bg-emerald-50 text-emerald-600 rounded-md text-xs font-bold">Active</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Analyses */}
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h3 className="text-lg font-bold text-slate-800">Recent Analyses</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-white border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                                <tr>
                                    <th className="px-6 py-4">Patient</th>
                                    <th className="px-6 py-4">Date</th>
                                    <th className="px-6 py-4 text-center">Score</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 text-slate-700 font-medium">
                                {recentAnalyses.map(a => (
                                    <tr key={a.id} className="hover:bg-slate-50/80">
                                        <td className="px-6 py-4 font-bold text-slate-900">{a.patient?.name}</td>
                                        <td className="px-6 py-4 text-slate-500">{new Date(a.createdAt).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="font-extrabold text-medical-600">{a.clinicalSmileScore || a.symmetryScore}</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button onClick={() => navigate(`/analysis/detail`)} className="text-medical-600 hover:text-medical-800 font-bold text-xs">
                                                VIEW
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
