import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Navbar({ title }) {
  const { currentUser, logout } = useAuth();
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center sticky top-0 z-40 transition-colors duration-300">
      <h1 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{title}</h1>
      
      <div className="flex items-center gap-4">
        {/* Dark Mode Toggle Button */}
        <button
          onClick={() => setIsDark(!isDark)}
          className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
          title="Toggle Dark Mode"
        >
          {isDark ? "☀️" : "🌙"}
        </button>

        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-gray-900 dark:text-white">{currentUser?.name}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{currentUser?.role}</p>
        </div>
        <button 
          onClick={logout} 
          className="px-3 py-1.5 text-sm text-red-600 bg-red-50 dark:bg-red-900/30 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}