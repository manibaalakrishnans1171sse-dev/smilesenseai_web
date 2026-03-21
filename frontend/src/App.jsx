import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AnalysisProvider } from './context/AnalysisContext';

// Layouts
import DashboardLayout from './components/layout/DashboardLayout';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
// Marketing Pages
import LandingPage from './pages/LandingPage';

// Dashboard
import Dashboard from './pages/dashboard/Dashboard';

// Patient Pages
import PatientList from './pages/patients/PatientList';
import AddPatient from './pages/patients/AddPatient';
import PatientDetail from './pages/patients/PatientDetail';
import PatientHistory from './pages/patients/PatientHistory';
import PatientSearch from './pages/patients/PatientSearch';

// Analysis Pages
import NewAnalysis from './pages/analysis/NewAnalysis';
import UploadImage from './pages/analysis/UploadImage';
import SmileCaptureGuidelines from './pages/analysis/SmileCaptureGuidelines';
import ImagePreview from './pages/analysis/ImagePreview';
import ImageQualityCheck from './pages/analysis/ImageQualityCheck';
import Processing from './pages/analysis/Processing';
import ResultsSummary from './pages/analysis/ResultsSummary';
import AnnotatedImage from './pages/analysis/AnnotatedImage';
import MetricsOverview from './pages/analysis/MetricsOverview';
import AnalysisDetail from './pages/analysis/AnalysisDetail';
import AnalysisComparison from './pages/analysis/AnalysisComparison';

// Reports Pages
import ReportsList from './pages/reports/ReportsList';
import ReportDetail from './pages/reports/ReportDetail';
import DownloadReport from './pages/reports/DownloadReport';

// Settings Page
import Settings from './pages/settings/Settings';

// Notifications and Help
import NotificationsPage from './pages/dashboard/Notifications';
import HelpDocumentation from './pages/dashboard/HelpDocumentation';

function App() {
    return (
        <AuthProvider>
            <AnalysisProvider>
                <BrowserRouter>
                    <Routes>
                        {/* Auth Routes */}
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/forgot-password" element={<ForgotPassword />} />
                        {/* Public Routes */}
                        <Route path="/" element={<LandingPage />} />

                        {/* Main Application Routes inside layout */}
                        <Route element={<DashboardLayout />}>
                            <Route path="/dashboard" element={<Dashboard />} />

                            <Route path="/patients" element={<PatientList />} />
                            <Route path="/patients/add" element={<AddPatient />} />
                            <Route path="/patients/search" element={<PatientSearch />} />
                            <Route path="/patients/:id" element={<PatientDetail />} />
                            <Route path="/patients/:id/history" element={<PatientHistory />} />

                            <Route path="/analysis/new" element={<NewAnalysis />} />
                            <Route path="/analysis/upload" element={<UploadImage />} />
                            <Route path="/analysis/guidelines" element={<SmileCaptureGuidelines />} />
                            <Route path="/analysis/preview" element={<ImagePreview />} />
                            <Route path="/analysis/quality-check" element={<ImageQualityCheck />} />
                            <Route path="/analysis/processing" element={<Processing />} />
                            <Route path="/analysis/results" element={<ResultsSummary />} />
                            <Route path="/analysis/annotated" element={<AnnotatedImage />} />
                            <Route path="/analysis/metrics" element={<MetricsOverview />} />
                            <Route path="/analysis/detail" element={<AnalysisDetail />} />
                            <Route path="/analysis/comparison" element={<AnalysisComparison />} />

                            <Route path="/reports" element={<ReportsList />} />
                            <Route path="/reports/:id" element={<ReportDetail />} />
                            <Route path="/reports/:id/download" element={<DownloadReport />} />

                            <Route path="/notifications" element={<NotificationsPage />} />
                            <Route path="/help" element={<HelpDocumentation />} />
                            <Route path="/settings" element={<Settings />} />
                        </Route>

                        <Route path="*" element={<Navigate to="/dashboard" replace />} />
                    </Routes>
                </BrowserRouter>
            </AnalysisProvider>
        </AuthProvider>
    );
}

export default App;
