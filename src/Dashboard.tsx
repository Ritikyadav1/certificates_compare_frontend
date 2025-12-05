
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import HistorySidebar from './HistorySidebar';
import FileListSidebar from './FileListSidebar';
import ComparisonView from './ComparisonView';

const Dashboard: React.FC = () => {
    const [history, setHistory] = useState<any[]>([]);
    const [files, setFiles] = useState<any[]>([]);

    const fetchData = async () => {
        try {
            const [historyRes, filesRes] = await Promise.all([
                axios.get(`${import.meta.env.VITE_API_URL}/history`),
                axios.get(`${import.meta.env.VITE_API_URL}/files`)
            ]);
            setHistory(historyRes.data);
            setFiles(filesRes.data);
        } catch (err) {
            console.error("Failed to fetch dashboard data", err);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 5000); // Poll every 5s for updates
        return () => clearInterval(interval);
    }, []);

    const handleClearHistory = async () => {
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/history/clear`);
            fetchData();
        } catch (err) { console.error(err); }
    };

    const handleClearFiles = async () => {
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/files/clear`);
            fetchData();
        } catch (err) { console.error(err); }
    };

    return (
        <div className="flex h-screen bg-slate-900 overflow-hidden">
            <HistorySidebar history={history} onClear={handleClearHistory} />
            <ComparisonView onComparisonComplete={fetchData} />
            <FileListSidebar files={files} onClear={handleClearFiles} />
        </div>
    );
};

export default Dashboard;
