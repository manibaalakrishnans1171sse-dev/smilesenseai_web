import React, { useCallback, useRef, useState } from 'react';
import { UploadCloud, Camera, X } from 'lucide-react';
import Webcam from 'react-webcam';

const ImageUploadComponent = ({ onUpload, selectedImage }) => {
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const webcamRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    }, []);

    const handleChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (file) => {
        if (file.type === 'image/jpeg' || file.type === 'image/png') {
            const imageUrl = URL.createObjectURL(file);
            onUpload(file, imageUrl);
        } else {
            alert('Please upload a JPG or PNG image.');
        }
    };

    const capturePhoto = useCallback(() => {
        const imageSrc = webcamRef.current.getScreenshot();
        if (imageSrc) {
            // Convert base64 to File object for consistency
            fetch(imageSrc)
                .then(res => res.blob())
                .then(blob => {
                    const file = new File([blob], "webcam-capture.jpg", { type: "image/jpeg" });
                    onUpload(file, imageSrc);
                    setIsCameraOpen(false);
                });
        }
    }, [webcamRef, onUpload]);

    if (selectedImage) {
        return (
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-900 flex items-center justify-center shadow-inner group">
                <img src={selectedImage} alt="Uploaded Smile" className="w-full h-full object-contain" />
            </div>
        );
    }

    if (isCameraOpen) {
        return (
            <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-inner p-2">
                <div className="flex justify-between items-center mb-3 px-2">
                    <span className="text-white font-medium text-sm">Align face in center</span>
                    <button
                        onClick={() => setIsCameraOpen(false)}
                        className="p-1.5 bg-slate-800 hover:bg-red-500 text-white rounded-lg transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>
                <div className="relative rounded-xl overflow-hidden bg-black aspect-video flex items-center justify-center">
                    <Webcam
                        audio={false}
                        ref={webcamRef}
                        screenshotFormat="image/jpeg"
                        className="w-full h-full object-cover"
                        videoConstraints={{ facingMode: "user" }}
                    />
                    {/* Alignment guide overlay */}
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-50">
                        <div className="w-1/3 h-2/3 border-2 border-dashed border-white rounded-[100px]"></div>
                    </div>
                </div>
                <div className="mt-4 flex justify-center pb-2">
                    <button
                        onClick={capturePhoto}
                        className="bg-white text-medical-600 hover:bg-medical-50 px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 transition-all hover:scale-105"
                    >
                        <Camera size={20} />
                        Capture Photo
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Upload Option */}
            <div
                className="w-full border-2 border-dashed border-medical-200 bg-medical-50/50 hover:bg-medical-50 hover:border-medical-400 rounded-2xl p-8 text-center transition-all cursor-pointer group flex flex-col items-center justify-center min-h-[220px]"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => document.getElementById('file-upload').click()}
            >
                <input
                    id="file-upload"
                    type="file"
                    accept="image/jpeg, image/png"
                    className="hidden"
                    onChange={handleChange}
                />
                <div className="p-4 bg-white rounded-full shadow-sm text-medical-500 group-hover:text-medical-600 transition-colors group-hover:scale-110 duration-200 mb-4">
                    <UploadCloud size={32} />
                </div>
                <p className="text-lg font-semibold text-slate-800">Upload Image</p>
                <p className="text-sm text-slate-500 mt-1 px-4">Drag & drop or browse from clinical files</p>
            </div>

            {/* Camera Option */}
            <div
                onClick={() => setIsCameraOpen(true)}
                className="w-full border-2 border-dashed border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-400 rounded-2xl p-8 text-center transition-all cursor-pointer group flex flex-col items-center justify-center min-h-[220px]"
            >
                <div className="p-4 bg-slate-100 rounded-full shadow-sm text-slate-600 group-hover:text-slate-900 transition-colors group-hover:scale-110 duration-200 mb-4">
                    <Camera size={32} />
                </div>
                <p className="text-lg font-semibold text-slate-800">Take Photo</p>
                <p className="text-sm text-slate-500 mt-1 px-4">Use device camera to capture directly</p>
            </div>
        </div>
    );
};
export default ImageUploadComponent;
