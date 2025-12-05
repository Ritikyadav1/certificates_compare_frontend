
import React from 'react';

interface HistorySidebarProps {
    history: any[];
    onClear: () => void;
}

const HistorySidebar: React.FC<HistorySidebarProps> = ({ history, onClear }) => {
    return (
        <div className="w-1/4 bg-slate-800 p-4 border-r border-slate-700 h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">History</h2>
                <button onClick={onClear} className="text-xs text-red-400 hover:text-red-300">Clear</button>
            </div>
            <div className="space-y-3">
                {history.length === 0 && <p className="text-slate-500 text-sm">No history yet.</p>}
                {history.slice().reverse().map((item) => (
                    <div key={item.id} className="bg-slate-700/50 p-3 rounded-lg border border-slate-600 hover:border-blue-500/50 transition-all">
                        <div className={`text-xs font-bold mb-1 ${item.result === 'Match' ? 'text-green-400' : 'text-red-400'}`}>
                            {item.result.toUpperCase()}
                        </div>
                        <div className="text-xs text-slate-300 truncate" title={item.file1}>{item.file1.split('_').slice(1).join('_')}</div>
                        <div className="text-xs text-slate-300 truncate" title={item.file2}>{item.file2.split('_').slice(1).join('_')}</div>
                        <div className="text-[10px] text-slate-500 mt-2">{new Date(item.timestamp).toLocaleString()}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HistorySidebar;
