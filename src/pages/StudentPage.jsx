import { useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { ASSIGNMENTS as initialAssignments } from "../data/mockData";
import AssignmentCard from "../components/student/AssignmentCard";
import Navbar from "../components/common/Navbar";

export default function StudentPage() {
  const { currentUser } = useAuth();
  const [assignments, setAssignments] = useLocalStorage("assignments", initialAssignments);
  
  // ⭐ Search aur Filter ke liye state
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all, submitted, pending

  const myAssignments = useMemo(() => {
    if (!currentUser) return [];
    return assignments
      .filter((a) => (a.assignedTo || []).includes(currentUser.id))
      .map((a) => ({
        ...a,
        mySubmission: (a.submissions || {})[currentUser.id] || { status: "not_submitted" },
      }));
  }, [assignments, currentUser]);

  // ⭐ Filter Logic
  const filteredAssignments = useMemo(() => {
    return myAssignments.filter((a) => {
      const matchesSearch = a.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = 
        filterStatus === "all" || 
        (filterStatus === "submitted" && a.mySubmission.status === "submitted") ||
        (filterStatus === "pending" && a.mySubmission.status !== "submitted");
      return matchesSearch && matchesFilter;
    });
  }, [myAssignments, searchTerm, filterStatus]);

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
    setAssignments(updated);
  };

  const submittedCount = myAssignments.filter((a) => a.mySubmission.status === "submitted").length;
  const totalCount = myAssignments.length;
  const progress = totalCount > 0 ? Math.round((submittedCount / totalCount) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar title="Student Dashboard" />

      <div className="max-w-4xl mx-auto p-6">
        {/* Progress Indicator */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm mb-8 transition-colors duration-300">
          <div className="flex justify-between mb-2">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Overall Progress</h2>
            <span className="text-indigo-600 dark:text-indigo-400 font-medium">
              {submittedCount} of {totalCount} submitted
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 transition-colors duration-300">
            <div
              className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* ⭐ Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="🔍 Search assignments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-colors duration-300"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-colors duration-300"
          >
            <option value="all">All Status</option>
            <option value="submitted">Submitted</option>
            <option value="pending">Pending</option>
          </select>
        </div>

        {/* Assignments List */}
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">My Assignments</h2>

        {filteredAssignments.length === 0 ? (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 transition-colors duration-300">
            📭 No assignments found.
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredAssignments.map((assignment) => (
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