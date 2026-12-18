import { useState } from "react";
import ConfirmDialog from "../common/ConfirmDialog";

export default function AssignmentCard({ assignment, onSubmit }) {
  const [showDialog, setShowDialog] = useState(false);

  const isSubmitted = assignment.mySubmission?.status === "submitted";
  const isOverdue = new Date(assignment.dueDate) < new Date() && !isSubmitted;

  return (
    <>
      <div
        className={`bg-white p-5 rounded-xl shadow-sm border transition-all ${
          isOverdue ? "border-red-300" : "border-gray-200"
        }`}
      >
        <div className="flex justify-between items-start mb-2 gap-3">
          <h3 className="text-lg font-semibold text-gray-900">{assignment.title}</h3>
          <span
            className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium ${
              isSubmitted
                ? "bg-green-100 text-green-700"
                : isOverdue
                ? "bg-red-100 text-red-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {isSubmitted ? "✓ Submitted" : isOverdue ? "⚠ Overdue" : "Pending"}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-3">{assignment.description}</p>

        <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
          <div>📅 Due: {new Date(assignment.dueDate).toLocaleDateString()}</div>
          <a
            href={assignment.driveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            🔗 Open Drive Link
          </a>
        </div>

        {isSubmitted ? (
          <p className="text-xs text-green-600">
            Submitted on {new Date(assignment.mySubmission.submittedAt).toLocaleString()}
          </p>
        ) : (
          <button
            onClick={() => setShowDialog(true)}
            className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Yes, I have submitted
          </button>
        )}
      </div>

      <ConfirmDialog
        isOpen={showDialog}
        onClose={() => setShowDialog(false)}
        onConfirm={() => onSubmit(assignment.id)}
        assignmentTitle={assignment.title}
      />
    </>
  );
}