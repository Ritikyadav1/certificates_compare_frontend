
import React, { useState } from 'react';
import axios from 'axios';
import DiffViewer from './DiffViewer';

interface ComparisonViewProps {
    onComparisonComplete: () => void;
}

const ComparisonView: React.FC<ComparisonViewProps> = ({ onComparisonComplete }) => {
    const [file1, setFile1] = useState<File | null>(null);
    const [file2, setFile2] = useState<File | null>(null);
    const [result, setResult] = useState<{ isSame: boolean; message: string; diffData?: any[] } | null>(null);
    const [loading, setLoading] = useState(false);

    const handleCompare = async () => {
        if (!file1 || !file2) return;
        setLoading(true);
        const formData = new FormData();
        formData.append('certificate1', file1);
        formData.append('certificate2', file2);

        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/compare`, formData);
            setResult(res.data);
            onComparisonComplete();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex-1 bg-slate-950 relative overflow-y-auto flex flex-col items-center justify-start p-8">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

            <div className="max-w-3xl w-full z-10 space-y-12">
                <div className="text-center space-y-4">
                    <h1 className="text-5xl font-extrabold bg-gradient-to-tr from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                        Certificate Verification
                    </h1>
                    <p className="text-slate-400 text-lg">Securely compare digital certificates for authenticity.</p>
                </div>

                <div className="grid grid-cols-2 gap-8">
                    {/* Upload 1 */}
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                        <div className="relative bg-slate-900/80 backdrop-blur-xl p-8 rounded-2xl border border-white/5 hover:border-cyan-500/50 transition-all duration-300 flex flex-col items-center justify-center min-h-[200px] cursor-pointer group-hover:-translate-y-1">
                            <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
                                <span className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">📄</span>
                                <span className="text-slate-300 font-medium text-lg px-4 text-center break-words w-full">
                                    {file1 ? file1.name : "Upload Original"}
                                </span>
                                <span className="text-xs text-slate-500 mt-2">Click to browse</span>
                                <input type="file" className="hidden" onChange={(e) => setFile1(e.target.files?.[0] || null)} />
                            </label>
                        </div>
                    </div>

                    {/* Upload 2 */}
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                        <div className="relative bg-slate-900/80 backdrop-blur-xl p-8 rounded-2xl border border-white/5 hover:border-purple-500/50 transition-all duration-300 flex flex-col items-center justify-center min-h-[200px] cursor-pointer group-hover:-translate-y-1">
                            <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
                                <span className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">📑</span>
                                <span className="text-slate-300 font-medium text-lg px-4 text-center break-words w-full">
                                    {file2 ? file2.name : "Upload Comparison"}
                                </span>
                                <span className="text-xs text-slate-500 mt-2">Click to browse</span>
                                <input type="file" className="hidden" onChange={(e) => setFile2(e.target.files?.[0] || null)} />
                            </label>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center">
                    <button
                        onClick={handleCompare}
                        disabled={!file1 || !file2 || loading}
                        className={`w-full max-w-md py-4 rounded-xl font-bold text-lg shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] ${!file1 || !file2
                            ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700'
                            : 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white hover:shadow-blue-500/25 ring-1 ring-white/10'
                            }`}
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                Comparing...
                            </span>
                        ) : 'Compare Certificates'}
                    </button>
                </div>

                {result && (
                    <div className={`mt-8 p-6 rounded-2xl border backdrop-blur-md animate-in fade-in slide-in-from-bottom-4 duration-500 ${result.isSame
                        ? 'bg-green-500/10 border-green-500/20 shadow-lg shadow-green-500/10'
                        : 'bg-red-500/10 border-red-500/20 shadow-lg shadow-red-500/10'
                        }`}>
                        <div className="flex flex-col items-center justify-center text-center space-y-2">
                            <span className="text-4xl filter drop-shadow-md">{result.isSame ? '✅' : '❌'}</span>
                            <h3 className={`text-2xl font-bold bg-gradient-to-r bg-clip-text text-transparent ${result.isSame ? 'from-green-400 to-emerald-300' : 'from-red-400 to-rose-300'
                                }`}>
                                {result.isSame ? 'Match Confirmed' : 'Mismatch Detected'}
                            </h3>
                            <p className="text-slate-300 font-light">{result.message}</p>
                        </div>
                        {result.diffData && <DiffViewer diffData={result.diffData} />}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ComparisonView;
