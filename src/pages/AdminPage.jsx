import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { ASSIGNMENTS as initialAssignments, USERS } from "../data/mockData";
import AssignmentList from "../components/admin/AssignmentList";
import AssignmentForm from "../components/admin/AssignmentForm";
import Navbar from "../components/common/Navbar"; // ⭐ Navbar import kiya

export default function AdminPage() {
  const { currentUser } = useAuth(); // ⭐ logout hata diya, Navbar handle karega
  const [assignments, setAssignments] = useLocalStorage("assignments", initialAssignments);
  const [showForm, setShowForm] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState(null);

  // Admin sirf APNI assignments dekhe
  const myAssignments = assignments.filter((a) => a.createdBy === currentUser.id);
  const students = USERS.filter((u) => u.role === "student");

  const handleCreate = (newAssignment) => {
    const assignment = {
      ...newAssignment,
      id: Date.now(), 
      createdBy: currentUser.id,
      submissions: Object.fromEntries(
        newAssignment.assignedTo.map((sid) => [sid, { status: "not_submitted" }])
      ),
    };
    setAssignments([...assignments, assignment]);
    setShowForm(false);
  };

  const handleUpdate = (updated) => {
    setAssignments(assignments.map((a) => (a.id === updated.id ? updated : a)));
    setShowForm(false);
    setEditingAssignment(null);
  };

  const handleDelete = (id) => {
    if (confirm("Delete this assignment?")) {
      setAssignments(assignments.filter((a) => a.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ⭐ Inline nav ki jagah Navbar component */}
      <Navbar title="Admin Dashboard" />

      <div className="max-w-5xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">My Assignments</h2>
          <button
            onClick={() => { setEditingAssignment(null); setShowForm(true); }}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            + Create Assignment
          </button>
        </div>

        {myAssignments.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-gray-300">
            <p className="text-gray-500 text-lg">No assignments yet.</p>
            <p className="text-gray-400 text-sm mt-1">Create your first assignment!</p>
          </div>
        ) : (
          <AssignmentList
            assignments={myAssignments}
            students={students}
            onEdit={(a) => { setEditingAssignment(a); setShowForm(true); }}
            onDelete={handleDelete}
          />
        )}
      </div>

      {showForm && (
        <AssignmentForm
          initialData={editingAssignment}
          students={students}
          onSave={editingAssignment ? handleUpdate : handleCreate}
          onCancel={() => { setShowForm(false); setEditingAssignment(null); }}
        />
      )}
    </div>
  );
}