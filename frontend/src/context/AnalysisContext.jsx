import React, { createContext, useState, useContext } from 'react';

const AnalysisContext = createContext(null);

export const AnalysisProvider = ({ children }) => {
    const [patients, setPatients] = useState([
        { id: 1, name: 'John Doe', age: 34, gender: 'Male', lastAnalysis: '2023-10-12', notes: 'Needs alignment check' },
        { id: 2, name: 'Jane Smith', age: 28, gender: 'Female', lastAnalysis: '2023-11-05', notes: 'Routine checkup' },
    ]);

    const [currentAnalysis, setCurrentAnalysis] = useState(null);
    const [uploadedImage, setUploadedImage] = useState(null);
    const [uploadedFile, setUploadedFile] = useState(null);

    return (
        <AnalysisContext.Provider value={{
            patients, setPatients,
            currentAnalysis, setCurrentAnalysis,
            uploadedImage, setUploadedImage,
            uploadedFile, setUploadedFile
        }}>
            {children}
        </AnalysisContext.Provider>
    );
};

export const useAnalysis = () => useContext(AnalysisContext);
