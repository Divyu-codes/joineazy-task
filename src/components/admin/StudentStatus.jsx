import React from 'react';

export default function StudentStatus({ assignment, students }) {
  // Sirf un students ko filter karo jinhe ye assignment assign hua hai
  const assignedStudents = students.filter((s) => assignment.assignedTo.includes(s.id));

  return (
    <div className="border-t border-gray-200 px-5 py-4 bg-gray-50 rounded-b-xl">
      <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
        Student Submissions
      </h4>
      
      {assignedStudents.length === 0 ? (
        <p className="text-sm text-gray-500 italic">No students assigned to this assignment.</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-2">
          {assignedStudents.map((s) => {
            const sub = assignment.submissions[s.id];
            const isSubmitted = sub?.status === "submitted";
            
            return (
              <div 
                key={s.id} 
                className={`flex justify-between items-center p-3 rounded-lg border transition-all ${
                  isSubmitted ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                    isSubmitted ? 'bg-green-500' : 'bg-gray-400'
                  }`}>
                    {s.name.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-gray-800">{s.name}</span>
                </div>
                
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  isSubmitted 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {isSubmitted ? '✓ Submitted' : '✗ Pending'}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}