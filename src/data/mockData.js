export const USERS = [
  // Admins
  { id: 1, name: "Prof. Sharma", role: "admin", email: "sharma@college.edu" },
  { id: 2, name: "Prof. Gupta", role: "admin", email: "gupta@college.edu" },
  // Students
  { id: 3, name: "Aarav Patel", role: "student", email: "aarav@college.edu" },
  { id: 4, name: "Diya Singh", role: "student", email: "diya@college.edu" },
  { id: 5, name: "Rohan Mehta", role: "student", email: "rohan@college.edu" },
  { id: 6, name: "Priya Nair", role: "student", email: "priya@college.edu" },
  { id: 7, name: "Kabir Joshi", role: "student", email: "kabir@college.edu" },
  { id: 8, name: "Divya Sharma", role: "student", email: "divya@college.edu" },
];

export const ASSIGNMENTS = [
  {
    id: 1,
    title: "React Hooks Assignment",
    description: "Build a counter app using useState and useEffect",
    dueDate: "2026-12-20",
    driveLink: "https://drive.google.com/file/d/1abc123",
    createdBy: 1,
    assignedTo: [3, 4, 5, 6, 7],
    submissions: {
      3: { status: "submitted", submittedAt: "2026-12-18T10:00:00" },
      4: { status: "submitted", submittedAt: "2026-12-18T11:30:00" },
      5: { status: "not_submitted" },
      6: { status: "not_submitted" },
      7: { status: "not_submitted" },
    },
  },
  {
    id: 2,
    title: "Tailwind CSS Layout",
    description: "Create a responsive dashboard layout using Tailwind",
    dueDate: "2026-12-22",
    driveLink: "https://drive.google.com/file/d/2def456",
    createdBy: 1,
    assignedTo: [3, 4, 5],
    submissions: {
      3: { status: "not_submitted" },
      4: { status: "submitted", submittedAt: "2026-12-18T09:00:00" },
      5: { status: "not_submitted" },
    },
  },
  {
    id: 3,
    title: "JavaScript ES6+ Features",
    description: "Implement destructuring, spread, and optional chaining",
    dueDate: "2026-12-25",
    driveLink: "https://drive.google.com/file/d/3ghi789",
    createdBy: 2,
    assignedTo: [3, 4, 5, 6, 7],
    submissions: {
      3: { status: "not_submitted" },
      4: { status: "not_submitted" },
      5: { status: "not_submitted" },
      6: { status: "submitted", submittedAt: "2026-12-17T14:00:00" },
      7: { status: "not_submitted" },
    },
  },
  {
    id: 4,
    title: "API Integration Task",
    description: "Fetch data from a public API and display in cards",
    dueDate: "2026-12-28",
    driveLink: "https://drive.google.com/file/d/4jkl012",
    createdBy: 2,
    assignedTo: [4, 5, 6],
    submissions: {
      4: { status: "not_submitted" },
      5: { status: "not_submitted" },
      6: { status: "not_submitted" },
    },
  },
];