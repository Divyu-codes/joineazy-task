import { useAuth } from "../../context/AuthContext";

export default function Navbar({ title }) {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="bg-white shadow-sm border-b px-6 py-4 flex justify-between items-center sticky top-0 z-40">
      <h1 className="text-xl font-bold text-indigo-600">{title}</h1>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-medium text-gray-900">{currentUser?.name}</p>
          <p className="text-xs text-gray-500 capitalize">{currentUser?.role}</p>
        </div>
        <button 
          onClick={logout} 
          className="px-3 py-1.5 text-sm text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}