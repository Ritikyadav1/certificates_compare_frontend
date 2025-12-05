
import React from 'react';

interface FileListProps {
    files: any[];
    onClear: () => void;
}

const FileListSidebar: React.FC<FileListProps> = ({ files, onClear }) => {
    return (
        <div className="w-1/4 bg-slate-800 p-4 border-l border-slate-700 h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-300 bg-clip-text text-transparent">Files</h2>
                <button onClick={onClear} className="text-xs text-red-400 hover:text-red-300">Delete All</button>
            </div>
            <div className="space-y-2">
                {files.length === 0 && <p className="text-slate-500 text-sm">No files stored.</p>}
                {files.map((file, idx) => (
                    <div key={idx} className="bg-slate-700/30 p-2 rounded flex justify-between items-center group hover:bg-slate-700/50">
                        <div className="overflow-hidden">
                            <div className="text-sm text-slate-200 truncate" title={file.name}>{file.name}</div>
                            <div className="text-[10px] text-slate-500">{(file.size / 1024).toFixed(1)} KB</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FileListSidebar;
