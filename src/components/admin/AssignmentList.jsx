import { useState } from "react";
import StudentStatus from "./StudentStatus"; // ⭐ Yahan se import kiya

export default function AssignmentList({ assignments, students, onEdit, onDelete }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="space-y-4">
      {assignments.map((a) => {
        const submitted = Object.values(a.submissions).filter((s) => s.status === "submitted").length;
        const total = a.assignedTo.length;
        const rate = total > 0 ? Math.round((submitted / total) * 100) : 0;

        return (
          <div key={a.id} className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-5 flex flex-col sm:flex-row justify-between items-start gap-4">
              <div className="flex-1 w-full">
                <h3 className="font-semibold text-gray-900 text-lg">{a.title}</h3>
                <p className="text-sm text-gray-500 mt-1">Due: {new Date(a.dueDate).toLocaleDateString()}</p>
                <div className="mt-3 w-full max-w-xs bg-gray-200 rounded-full h-2.5">
                  <div className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${rate}%` }} />
                </div>
                <p className="text-xs text-gray-500 mt-1">{submitted}/{total} students submitted ({rate}%)</p>
              </div>
              
              <div className="flex gap-3 text-sm">
                <button onClick={() => onEdit(a)} className="text-blue-600 hover:text-blue-800 font-medium">Edit</button>
                <button onClick={() => onDelete(a.id)} className="text-red-600 hover:text-red-800 font-medium">Delete</button>
                <button 
                  onClick={() => setExpanded(expanded === a.id ? null : a.id)}
                  className="text-indigo-600 hover:text-indigo-800 font-medium"
                >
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