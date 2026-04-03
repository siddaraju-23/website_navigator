import { useState } from 'react';
import axios from 'axios';
import Loader from './Loader';

export default function FileUpload({ setUrls, setIndex }) {
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    const formData = new FormData();
    formData.append('file', e.target.files[0]);

    setLoading(true);

    const res = await axios.post('http://localhost:5000/upload', formData);

    setUrls(res.data.urls);
    setIndex(0);
    setLoading(false);
  };

  return (
    <div className="text-center">
      <input type="file" onChange={handleUpload} className="mb-3" />
      {loading && <Loader />}
    </div>
  );
}
