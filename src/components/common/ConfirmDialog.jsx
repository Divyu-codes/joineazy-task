import { useState } from "react";

export default function ConfirmDialog({ isOpen, onClose, onConfirm }) {
  const [step, setStep] = useState(1);

  if (!isOpen) return null;

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    } else {
      onConfirm();
      setStep(1);
      onClose();
    }
  };

  const handleClose = () => {
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6">
        {step === 1 ? (
          <>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Confirm Submission</h3>
            <p className="text-gray-600 mb-6">Are you sure you have completed the assignment?</p>
            <div className="flex justify-end gap-3">
              <button onClick={handleClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
              <button onClick={handleNext} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Yes, I have submitted</button>
            </div>
          </>
        ) : (
          <>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Final Confirmation</h3>
            <p className="text-gray-600 mb-6">This will mark the assignment as submitted. Proceed?</p>
            <div className="flex justify-end gap-3">
              <button onClick={handleClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Go Back</button>
              <button onClick={handleNext} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">Confirm Submit</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}