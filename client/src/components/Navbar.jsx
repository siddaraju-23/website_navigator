import { useState } from 'react';
import axios from 'axios';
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

      const res = await axios.post('http://localhost:5000/upload', formData);

      setUrls(res.data.urls);
      setIndex(0);
    } catch (err) {
      console.log(err);
      alert('Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <nav className="bg-linear-to-r from-blue-600 to-indigo-600 shadow-md px-6 py-4 flex flex-col md:flex-row items-center justify-between">
      {/* Title */}
      <h1 className="text-white text-2xl font-bold mb-3 md:mb-0">
        🌐 Website Navigator
      </h1>

      {/* Upload Section */}
      <div className="flex items-center gap-4">
        {/* Hidden file input */}
        <label className="cursor-pointer bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition">
          Upload File
          <input
            type="file"
            onChange={handleUpload}
            className="hidden"
            accept=".xlsx,.xls,.csv"
          />
        </label>

        {/* File name */}
        {fileName && (
          <span className="text-white text-sm truncate max-w-37.5">
            {fileName}
          </span>
        )}
      </div>

      {/* Loader */}
      {loading && (
        <div className="mt-3 md:mt-0">
          <Loader text="Uploading..." />
        </div>
      )}
    </nav>
  );
}
