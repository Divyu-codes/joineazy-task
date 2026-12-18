import { useNavigate } from "react-router-dom";
import { USERS } from "../data/mockData";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const admins = USERS.filter((u) => u.role === "admin");
  const students = USERS.filter((u) => u.role === "student");

  const handleLogin = (userId) => {
    login(userId);
    const user = USERS.find((u) => u.id === userId);
    navigate(user.role === "admin" ? "/admin" : "/student");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold text-indigo-600 mb-8">Joineazy Dashboard</h1>
      
      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8">
        {/* Admins Section */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Admins (Professors)</h2>
          <div className="space-y-3">
            {admins.map((user) => (
              <button
                key={user.id}
                onClick={() => handleLogin(user.id)}
                className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-indigo-50 hover:border-indigo-300 transition-all"
              >
                <div className="font-medium text-gray-900">{user.name}</div>
                <div className="text-sm text-gray-500">{user.email}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Students Section */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Students</h2>
          <div className="space-y-3">
            {students.map((user) => (
              <button
                key={user.id}
                onClick={() => handleLogin(user.id)}
                className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 transition-all"
              >
                <div className="font-medium text-gray-900">{user.name}</div>
                <div className="text-sm text-gray-500">{user.email}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}