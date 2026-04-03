export default function StatsCard({ title, value }) {
  return (
    <div className="bg-white shadow rounded-lg p-4 flex flex-col">
      <span className="text-gray-500 text-sm">{title}</span>
      <span className="text-2xl font-bold text-blue-600">{value}</span>
    </div>
  );
}
