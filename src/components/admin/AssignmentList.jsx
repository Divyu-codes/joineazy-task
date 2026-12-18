// src/components/admin/AssignmentList.jsx
import { useState } from "react";
import StudentStatus from "./StudentStatus";

export default function AssignmentList({ assignments, students, onEdit, onDelete }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="space-y-4">
      {assignments.map((a) => {
        const submitted = Object.values(a.submissions).filter((s) => s.status === "submitted").length;
        const total = a.assignedTo.length;
        const rate = total > 0 ? Math.round((submitted / total) * 100) : 0;

        return (
          <div key={a.id} className="bg-white rounded-xl shadow-sm border">
            <div className="p-5 flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{a.title}</h3>
                <p className="text-sm text-gray-500">Due: {new Date(a.dueDate).toLocaleDateString()}</p>
                <div className="mt-2 w-48 bg-gray-200 rounded-full h-2">
                  <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${rate}%` }} />
                </div>
                <p className="text-xs text-gray-500 mt-1">{submitted}/{total} students submitted ({rate}%)</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => onEdit(a)} className="text-sm text-blue-600 hover:underline">Edit</button>
                <button onClick={() => onDelete(a.id)} className="text-sm text-red-600 hover:underline">Delete</button>
                <button onClick={() => setExpanded(expanded === a.id ? null : a.id)}
                  className="text-sm text-gray-600 hover:underline">
                  {expanded === a.id ? "Hide" : "View"} Students
                </button>
              </div>
            </div>
            {expanded === a.id && <StudentStatus assignment={a} students={students} />}
          </div>
        );
      })}
    </div>
  );
}

// src/components/admin/StudentStatus.jsx
export default function StudentStatus({ assignment, students }) {
  const assignedStudents = students.filter((s) => assignment.assignedTo.includes(s.id));
  return (
    <div className="border-t px-5 py-4 bg-gray-50">
      <h4 className="text-sm font-semibold text-gray-700 mb-3">Student Submissions</h4>
      <div className="grid sm:grid-cols-2 gap-2">
        {assignedStudents.map((s) => {
          const sub = assignment.submissions[s.id];
          const done = sub?.status === "submitted";
          return (
            <div key={s.id} className="flex justify-between items-center p-2 bg-white rounded border">
              <span className="text-sm">{s.name}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${done ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {done ? "✓ Submitted" : "✗ Pending"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}