import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { ASSIGNMENTS as initialAssignments } from "../data/mockData";
import AssignmentCard from "../components/student/AssignmentCard";

export default function StudentPage() {
  const { currentUser, logout } = useAuth();
  const [assignments, setAssignments] = useLocalStorage("assignments", initialAssignments);
  const [myAssignments, setMyAssignments] = useState([]);

  useEffect(() => {
    if (currentUser) {
      const filtered = assignments
        .filter((a) => a.assignedTo.includes(currentUser.id))
        .map((a) => ({
          ...a,
          submissions: a.submissions[currentUser.id] || { status: "not_submitted" },
        }));
      setMyAssignments(filtered);
    }
  }, [currentUser, assignments]);

  const handleSubmit = (assignmentId) => {
    const updatedAssignments = assignments.map((a) => {
      if (a.id === assignmentId) {
        return {
          ...a,
          submissions: {
            ...a.submissions,
            [currentUser.id]: { status: "submitted", submittedAt: new Date().toISOString() },
          },
        };
      }
      return a;
    });
    setAssignments(updatedAssignments);
  };

  const submittedCount = myAssignments.filter((a) => a.submissions.status === "submitted").length;
  const totalCount = myAssignments.length;
  const progress = totalCount > 0 ? (submittedCount / totalCount) * 100 : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-indigo-600">Student Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-700">Hi, {currentUser?.name}</span>
          <button onClick={logout} className="text-sm text-red-600 hover:underline">Logout</button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto p-6">
        {/* Progress Indicator */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
          <div className="flex justify-between mb-2">
            <h2 className="text-lg font-semibold text-gray-800">Overall Progress</h2>
            <span className="text-indigo-600 font-medium">{submittedCount} of {totalCount} submitted</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-indigo-600 h-3 rounded-full transition-all duration-500" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Assignments List */}
        <h2 className="text-xl font-semibold text-gray-800 mb-4">My Assignments</h2>
        {myAssignments.length === 0 ? (
          <div className="text-center py-12 text-gray-500 bg-white rounded-xl">No assignments assigned to you.</div>
        ) : (
          <div className="grid gap-4">
            {myAssignments.map((assignment) => (
              <AssignmentCard 
                key={assignment.id} 
                assignment={assignment} 
                onSubmit={handleSubmit} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}