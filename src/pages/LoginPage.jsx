import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { USERS } from "../data/mockData";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [activeRole, setActiveRole] = useState("student"); //  role switcher state

  const admins = USERS.filter((u) => u.role === "admin");
  const students = USERS.filter((u) => u.role === "student");
  const currentList = activeRole === "admin" ? admins : students;

  const handleLogin = (userId) => {
    login(userId);
    const user = USERS.find((u) => u.id === userId);
    navigate(user.role === "admin" ? "/admin" : "/student");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-indigo-600 mb-2">
          Joineazy Dashboard
        </h1>
        <p className="text-gray-500">Assignment & Review System</p>
      </div>

      
      <div className="w-full max-w-md mb-6 p-3 bg-amber-50 border border-amber-200 rounded-lg text-center">
        <p className="text-sm text-amber-800">
          🔓 <strong>Demo Login</strong> — No password needed. Just pick a user.
        </p>
      </div>

      <div className="w-full max-w-md bg-white p-1.5 rounded-xl shadow-md mb-6 flex gap-1">
        <button
          onClick={() => setActiveRole("student")}
          className={`flex-1 py-2.5 rounded-lg font-medium text-sm transition-all ${
            activeRole === "student"
              ? "bg-indigo-600 text-white shadow"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          👨‍🎓 Students ({students.length})
        </button>
        <button
          onClick={() => setActiveRole("admin")}
          className={`flex-1 py-2.5 rounded-lg font-medium text-sm transition-all ${
            activeRole === "admin"
              ? "bg-indigo-600 text-white shadow"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          👨‍🏫 Admins ({admins.length})
        </button>
      </div>

      {/* User List */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-4">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 px-2">
          Select {activeRole === "admin" ? "Professor" : "Student"}
        </h2>
        <div className="space-y-2">
          {currentList.map((user) => (
            <button
              key={user.id}
              onClick={() => handleLogin(user.id)}
              className={`w-full text-left p-4 border rounded-lg transition-all hover:shadow-md hover:-translate-y-0.5 ${
                activeRole === "admin"
                  ? "border-purple-200 hover:bg-purple-50 hover:border-purple-300"
                  : "border-green-200 hover:bg-green-50 hover:border-green-300"
              }`}
            >
              <div className="flex items-center gap-3">
                {/* Avatar with initial */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                    activeRole === "admin" ? "bg-purple-500" : "bg-green-500"
                  }`}
                >
                  {user.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{user.name}</div>
                  <div className="text-xs text-gray-500">{user.email}</div>
                </div>
                <div className="text-gray-400">→</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-6">
        Joineazy Frontend Intern Task 1 • Mock Authentication
      </p>
    </div>
  );
}