export default function StudentStatus({ assignment, students }) {
  const assignedStudents = students.filter((s) => assignment.assignedTo.includes(s.id));

  return (
    <div className="border-t border-gray-200 px-5 py-4 bg-gray-50 rounded-b-xl">
      <h4 className="text-sm font-semibold text-gray-700 mb-3">Student Submissions</h4>
      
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
                className={`flex justify-between items-center p-3 rounded-lg border ${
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
                  isSubmitted ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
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