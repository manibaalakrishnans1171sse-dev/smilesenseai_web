import React, { useState } from 'react';
import SearchBar from '../../components/common/SearchBar';
import PatientTable from '../../components/patients/PatientTable';
import { Filter, Users } from 'lucide-react';

const PatientSearch = () => {
    const [searchQuery, setSearchQuery] = useState('');

    // Mock patients data to search against
    const allPatients = [
        { id: 1, name: 'Jane Doe', age: 28, gender: 'Female', lastAnalysis: '2023-11-20' },
        { id: 2, name: 'John Smith', age: 34, gender: 'Male', lastAnalysis: '2023-11-18' },
        { id: 3, name: 'Sarah Connor', age: 41, gender: 'Female', lastAnalysis: '2023-11-15' },
        { id: 4, name: 'Michael Kyle', age: 19, gender: 'Male', lastAnalysis: '2023-10-02' },
        { id: 5, name: 'Emily Rose', age: 52, gender: 'Female', lastAnalysis: '2023-09-22' }
    ];

    const filteredPatients = allPatients.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.lastAnalysis.includes(searchQuery)
    );

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Patient Search</h1>
                <p className="text-slate-500 mt-1 font-medium">Find patient records quickly by name or date</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-8">
                    <div className="w-full sm:max-w-md">
                        <SearchBar
                            placeholder="Type a patient's name or date..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 text-slate-600 rounded-xl font-semibold hover:bg-slate-100 transition-colors">
                        <Filter size={16} /> Filters
                    </button>
                </div>

                {searchQuery && (
                    <div className="mb-4 text-sm font-bold text-medical-600 flex items-center gap-2">
                        <Users size={16} /> Found {filteredPatients.length} matching patients
                    </div>
                )}

                {filteredPatients.length > 0 ? (
                    <PatientTable patients={filteredPatients} />
                ) : (
                    <div className="py-20 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 mb-4">
                            <Users size={32} className="text-slate-400" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-1">No Results Found</h3>
                        <p className="text-slate-500">We couldn't find any patients matching "{searchQuery}"</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PatientSearch;
