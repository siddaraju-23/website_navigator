import { useState } from 'react';
import { uploadFile } from '../services/api';
import Loader from './Loader';

export default function Navbar({ setUrls, setIndex }) {
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);

    const formData = new FormData();
    formData.append('file', file);

    try {
      setLoading(true);

      const res = await uploadFile(formData);

      setUrls(res.data.urls);
      setIndex(0);
    } catch (err) {
      console.error(err);
      alert('Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <nav className="bg-linear-to-r from-blue-600 to-indigo-600 shadow-lg px-6 py-4 flex flex-col md:flex-row items-center justify-between">
      {/* Left: Logo */}
      <div className="flex items-center gap-2">
        <span className="text-2xl">🌐</span>
        <h1 className="text-white text-xl font-bold">Website Navigator</h1>
      </div>

      {/* Right: Upload */}
      <div className="flex items-center gap-4 mt-3 md:mt-0">
        {/* Upload Button */}
        <label className="cursor-pointer bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition shadow">
          📤 Upload File
          <input
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleUpload}
            className="hidden"
          />
        </label>

        {/* File Name */}
        {fileName && (
          <span className="text-white text-sm max-w-37.5 truncate">
            {fileName}
          </span>
        )}

        {/* Loader */}
        {loading && <Loader />}
      </div>
    </nav>
  );
}
