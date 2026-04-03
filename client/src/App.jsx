import { useState } from 'react';
import DashboardLayout from './layout/DashboardLayout';
import NavButtons from './components/NavButtons';
import WebViewer from './components/WebViewer';
import StatsCard from './components/StatsCard';

function App() {
  const [urls, setUrls] = useState([]);
  const [index, setIndex] = useState(0);

  return (
    <DashboardLayout setUrls={setUrls} setIndex={setIndex}>
      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <StatsCard title="Total URLs" value={urls.length} />
        <StatsCard title="Current Index" value={index + 1 || 0} />
        <StatsCard title="Remaining" value={urls.length - index - 1} />
      </div>

      {/* Navigator */}
      {urls.length > 0 ? (
        <>
          <NavButtons index={index} setIndex={setIndex} total={urls.length} />
          <WebViewer url={urls[index]} />
        </>
      ) : (
        <div className="text-center text-gray-500 mt-10">
          Upload a file to start navigating 🚀
        </div>
      )}
    </DashboardLayout>
  );
}

export default App;
