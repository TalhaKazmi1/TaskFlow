export default function Sidebar() {
  return (
    <aside className="bg-gray-700 text-white w-64 p-4 hidden md:block">
      <ul className="space-y-4">
        <li className="hover:bg-gray-600 p-2 rounded transition text-blue-300">Dashboard</li>
        <li className="hover:bg-gray-600 p-2 rounded transition text-blue-300">Tasks</li>
        <li className="hover:bg-gray-600 p-2 rounded transition text-blue-300">Settings</li>
      </ul>
    </aside>
  );
}
