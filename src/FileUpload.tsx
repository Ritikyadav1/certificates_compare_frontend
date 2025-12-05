
import React, { useState } from 'react';
import axios from 'axios';

const FileUpload = () => {
    const [file1, setFile1] = useState<File | null>(null);
    const [file2, setFile2] = useState<File | null>(null);
    const [result, setResult] = useState<{ isSame: boolean; message: string } | null>(null);
    const [error, setError] = useState<string>('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setFile: React.Dispatch<React.SetStateAction<File | null>>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
        }
    };

    const handleCompare = async () => {
        if (!file1 || !file2) {
            setError('Please select both files.');
            return;
        }

        const formData = new FormData();
        formData.append('certificate1', file1);
        formData.append('certificate2', file2);

        try {
            setError('');
            setResult(null);
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/compare`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setResult(response.data);
        } catch (err: any) {
            console.error('Error comparing files:', err);
            setError('Failed to compare files. Ensure backend is running.');
        }
    };

    return (
        <div style={{ marginTop: '20px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Upload Certificates</h2>
            <div style={{ marginBottom: '10px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Certificate 1:</label>
                <input type="file" onChange={(e) => handleFileChange(e, setFile1)} />
            </div>
            <div style={{ marginBottom: '10px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Certificate 2:</label>
                <input type="file" onChange={(e) => handleFileChange(e, setFile2)} />
            </div>
            <button onClick={handleCompare} style={{ padding: '10px 20px', cursor: 'pointer' }}>
                Compare
            </button>

            {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}

            {result && (
                <div style={{ marginTop: '20px', padding: '10px', backgroundColor: result.isSame ? '#d4edda' : '#f8d7da', color: result.isSame ? '#155724' : '#721c24', borderRadius: '4px' }}>
                    <strong>Result:</strong> {result.message}
                </div>
            )}
        </div>
    );
};

export default FileUpload;
