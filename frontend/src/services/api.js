import axios from 'axios';

// Placeholder base API URL
const BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// JWT Interceptor
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authService = {
    login: (data) => api.post('/auth/login', data),
    register: (data) => api.post('/auth/register', data),
    getMe: () => api.get('/auth/me'),
};

export const patientService = {
    getPatients: () => api.get('/patients'),
    createPatient: (data) => api.post('/patients', data),
    getPatientById: (id) => api.get(`/patients/${id}`),
};

export const analysisService = {
    uploadImage: (formData) => api.post('/analysis/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    runAnalysis: (data) => api.post('/analysis/run', data),
    getAnalysisById: (id) => api.get(`/analysis/${id}`),
    getAnalysesByPatient: (patientId) => api.get(`/analysis/patient/${patientId}`),
};

export const reportService = {
    getAllReports: () => api.get('/reports'),
    getReportsByPatient: (patientId) => api.get(`/reports/patient/${patientId}`),
    getReportById: (id) => api.get(`/reports/${id}`),
    generateReport: (analysisId) => api.post(`/reports/generate/${analysisId}`),
};

export const dashboardService = {
    getStats: () => api.get('/dashboard/stats'),
    getRecentAnalyses: () => api.get('/dashboard/analyses/recent'),
};

export default api;
