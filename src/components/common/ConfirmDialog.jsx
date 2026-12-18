export default function ConfirmDialog({ isOpen, onClose, onConfirm, assignmentTitle }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Final Confirmation</h3>
        <p className="text-gray-600 mb-6">
          Confirm that you have submitted{" "}
          <span className="font-medium text-gray-900">"{assignmentTitle}"</span>. This action
          cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Confirm Submit
          </button>
        </div>
      </div>
    </div>
  );
}