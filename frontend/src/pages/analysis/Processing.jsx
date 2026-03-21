import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '../../context/AnalysisContext';
import { analysisService } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const Processing = () => {
    const navigate = useNavigate();
    const { currentAnalysis, uploadedFile, setCurrentAnalysis } = useAnalysis();
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const processImage = async () => {
            try {
                if (!uploadedFile || !currentAnalysis?.patient?.id) {
                    if (isMounted) navigate('/analysis/new');
                    return;
                }

                // 1. Upload image
                const formData = new FormData();
                formData.append('image', uploadedFile);

                const uploadRes = await analysisService.uploadImage(formData);
                const imageUrl = uploadRes.data.data.imageUrl;

                // 2. Run analysis
                const analysisRes = await analysisService.runAnalysis({
                    patientId: currentAnalysis.patient.id,
                    imageUrl
                });

                if (isMounted) {
                    // Update context with full analysis data
                    setCurrentAnalysis(prev => ({
                        ...prev,
                        analysisResult: analysisRes.data.data.analysis,
                        reportResult: analysisRes.data.data.report
                    }));
                    navigate('/analysis/results');
                }

            } catch (err) {
                console.error("Processing error:", err);
                if (isMounted) {
                    setError(err.response?.data?.error || "Failed to process image. Please try again.");
                }
            }
        };

        processImage();

        return () => {
            isMounted = false;
        };
    }, []); // Run once on mount

    return (
        <div className="h-full flex items-center justify-center min-h-[70vh]">
            <div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-center max-w-md w-full">
                {error ? (
                    <div>
                        <div className="text-red-500 mb-6 font-medium bg-red-50 p-4 rounded-xl border border-red-100">{error}</div>
                        <button
                            onClick={() => navigate('/analysis/upload')}
                            className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-2.5 rounded-xl font-medium transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                ) : (
                    <>
                        <LoadingSpinner message="Analyzing smile using AI..." />
                        <p className="mt-8 text-sm text-slate-500 leading-relaxed font-medium">
                            Please wait while SmileSense AI identifies facial landmarks and calculates symmetry metrics.
                        </p>
                    </>
                )}
            </div>
        </div>
    );
};
export default Processing;
