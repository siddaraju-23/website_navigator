export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-md hidden md:block">
      <div className="p-4 font-bold text-lg border-b">Dashboard</div>

      <ul className="p-4 space-y-3 text-gray-600">
        <li className="hover:text-blue-600 cursor-pointer">📊 Overview</li>
        <li className="hover:text-blue-600 cursor-pointer">🌐 Navigator</li>
        <li className="hover:text-blue-600 cursor-pointer">⚙️ Settings</li>
      </ul>
    </aside>
  );
}
