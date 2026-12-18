import { useState } from "react";

export default function AssignmentForm({ initialData, students, onSave, onCancel }) {
  const [form, setForm] = useState(
    initialData || {
      title: "",
      description: "",
      dueDate: "",
      driveLink: "",
      assignedTo: students.map((s) => s.id), // Default: all students
    }
  );
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleStudent = (id) => {
    setForm((prev) => ({
      ...prev,
      assignedTo: prev.assignedTo.includes(id)
        ? prev.assignedTo.filter((x) => x !== id)
        : [...prev.assignedTo, id],
    }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.dueDate) errs.dueDate = "Due date is required";
    if (!form.driveLink.trim()) errs.driveLink = "Drive link is required";
    if (form.assignedTo.length === 0) errs.assignedTo = "Assign to at least 1 student";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) return setErrors(errs);
    onSave(form);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
        <h3 className="text-xl font-semibold mb-4">{initialData ? "Edit" : "Create"} Assignment</h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input name="title" value={form.title} onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500" />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg" rows="3" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Due Date *</label>
              <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange}
                className="w-full px-3 py-2 border rounded-lg" />
              {errors.dueDate && <p className="text-red-500 text-sm mt-1">{errors.dueDate}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Drive Link *</label>
              <input name="driveLink" value={form.driveLink} onChange={handleChange}
                placeholder="https://drive..." className="w-full px-3 py-2 border rounded-lg" />
              {errors.driveLink && <p className="text-red-500 text-sm mt-1">{errors.driveLink}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Assign Students *</label>
            <div className="flex flex-wrap gap-2">
              {students.map((s) => (
                <button type="button" key={s.id} onClick={() => toggleStudent(s.id)}
                  className={`px-3 py-1 rounded-full text-sm border ${
                    form.assignedTo.includes(s.id)
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-gray-700 border-gray-300"
                  }`}>
                  {s.name}
                </button>
              ))}
            </div>
            {errors.assignedTo && <p className="text-red-500 text-sm mt-1">{errors.assignedTo}</p>}
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button type="button" onClick={onCancel} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Save</button>
        </div>
      </form>
    </div>
  );
}