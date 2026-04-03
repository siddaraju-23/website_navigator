import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout({ children, setUrls, setIndex }) {
  return (
    <div className="h-screen flex flex-col">
      {/* Top Navbar */}
      <Navbar setUrls={setUrls} setIndex={setIndex} />

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-4 overflow-y-auto bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  );
}
