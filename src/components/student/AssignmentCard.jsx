import { useState } from "react";
import ConfirmDialog from "../common/ConfirmDialog";

export default function AssignmentCard({ assignment, onSubmit }) {
  const [showDialog, setShowDialog] = useState(false);

  const isSubmitted = assignment.mySubmission?.status === "submitted";
  const isOverdue = new Date(assignment.dueDate) < new Date() && !isSubmitted;

  return (
    <>
      {/* ⭐ Animation added: hover:scale-[1.01] hover:shadow-md transition-all duration-300 */}
      <div
        className={`bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border transition-all duration-300 hover:scale-[1.01] hover:shadow-md ${
          isOverdue ? "border-red-300 dark:border-red-800" : "border-gray-200 dark:border-gray-700"
        }`}
      >
        <div className="flex justify-between items-start mb-2 gap-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{assignment.title}</h3>
          <span
            className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium ${
              isSubmitted
                ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                : isOverdue
                ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
            }`}
          >
            {isSubmitted ? "✓ Submitted" : isOverdue ? "⚠ Overdue" : "Pending"}
          </span>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">{assignment.description}</p>

        <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
          <div>📅 Due: {new Date(assignment.dueDate).toLocaleDateString()}</div>
          <a
            href={assignment.driveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            🔗 Open Drive Link
          </a>
        </div>

        {isSubmitted ? (
          <p className="text-xs text-green-600 dark:text-green-400">
            Submitted on {new Date(assignment.mySubmission.submittedAt).toLocaleString()}
          </p>
        ) : (
          <button
            onClick={() => setShowDialog(true)}
            className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 active:scale-95"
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