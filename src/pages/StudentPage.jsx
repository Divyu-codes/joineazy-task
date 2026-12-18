import { useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { ASSIGNMENTS as initialAssignments } from "../data/mockData";
import AssignmentCard from "../components/student/AssignmentCard";
import Navbar from "../components/common/Navbar";

export default function StudentPage() {
  const { currentUser } = useAuth();
  const [assignments, setAssignments] = useLocalStorage("assignments", initialAssignments);

  // ⭐ FIX: No separate state. Derive directly from `assignments` during render.
  // Defensive: (a.submissions || {}) se undefined crash nahi hoga.
  const myAssignments = useMemo(() => {
    if (!currentUser) return [];
    return assignments
      .filter((a) => (a.assignedTo || []).includes(currentUser.id))
      .map((a) => ({
        ...a,
        mySubmission: (a.submissions || {})[currentUser.id] || { status: "not_submitted" },
      }));
  }, [assignments, currentUser]);

  const handleSubmit = (assignmentId) => {
    const updated = assignments.map((a) => {
      if (a.id === assignmentId) {
        return {
          ...a,
          submissions: {
            ...(a.submissions || {}),
            [currentUser.id]: { status: "submitted", submittedAt: new Date().toISOString() },
          },
        };
      }
      return a;
    });
    setAssignments(updated); // ⭐ localStorage update → re-render → progress + list dono turant update
  };

  const submittedCount = myAssignments.filter((a) => a.mySubmission.status === "submitted").length;
  const totalCount = myAssignments.length;
  const progress = totalCount > 0 ? Math.round((submittedCount / totalCount) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="Student Dashboard" />

      <div className="max-w-4xl mx-auto p-6">
        {/* Progress Indicator */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
          <div className="flex justify-between mb-2">
            <h2 className="text-lg font-semibold text-gray-800">Overall Progress</h2>
            <span className="text-indigo-600 font-medium">
              {submittedCount} of {totalCount} submitted
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-400 mt-1">{progress}% complete</p>
        </div>

        {/* Assignments List */}
        <h2 className="text-xl font-semibold text-gray-800 mb-4">My Assignments</h2>

        {totalCount === 0 ? (
          <div className="text-center py-12 text-gray-500 bg-white rounded-xl border border-gray-100">
            📭 No assignments assigned to you yet.
          </div>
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