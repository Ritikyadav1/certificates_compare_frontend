
import React from 'react';

interface DiffViewerProps {
    diffData: any[];
}

const DiffViewer: React.FC<DiffViewerProps> = ({ diffData }) => {
    if (!diffData || diffData.length === 0) return null;

    return (
        <div className="w-full mt-8 bg-slate-900 rounded-xl overflow-hidden border border-slate-700 shadow-2xl">
            <div className="bg-slate-800 px-4 py-2 border-b border-slate-700 font-mono text-sm text-slate-400">
                File Difference
            </div>
            <div className="p-4 overflow-x-auto font-mono text-sm leading-relaxed max-h-[500px] overflow-y-auto">
                {diffData.map((part, index) => {
                    const color = part.added ? 'bg-green-500/20 text-green-300' :
                        part.removed ? 'bg-red-500/20 text-red-300' :
                            'text-slate-400';
                    const prefix = part.added ? '+ ' : part.removed ? '- ' : '  ';

                    return (
                        <div key={index} className={`${color} px-2 py-0.5 whitespace-pre-wrap border-l-2 ${part.added ? 'border-green-500' : part.removed ? 'border-red-500' : 'border-transparent'}`}>
                            <span className="select-none opacity-50 mr-2">{prefix}</span>
                            {part.value}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DiffViewer;
