# Joineazy - Assignment & Review Dashboard (Task 1)

A responsive, role-based dashboard for managing student assignments, built with React and Tailwind CSS. It features distinct views for Students and Admins (Professors), mock authentication, and persistent data storage without a backend.

## ✨ Features

### Must-Have
- **Mock Login & Role Switcher:** Seamless switching between 2 Admins and 5 Students without real authentication.
- **Role-Based Data Isolation:** Students see only their assignments; Admins see only the assignments they created.
- **Student View:** Assignment list with status, due dates, Drive links, and an overall progress indicator.
- **Two-Step Submission:** Prevents accidental submissions with a final confirmation dialog.
- **Admin View:** Full CRUD operations for assignments, student assignment mapping, and class completion progress bars.
- **Data Persistence:** All data survives page refreshes using `localStorage`.

### Bonus (Nice-to-Have)
- **Dark Mode:** System-aware toggle with persistent preference.
- **Search & Filter:** Real-time search by title and filter by submission status.
- **Overdue Highlighting:** Visual cues for past-due assignments.
- **Responsive Design:** Fully optimized for mobile and desktop.
- **Smooth Animations:** Hover effects and transitions for a premium UX.

---

## 🚀 Setup Steps

1. **Clone the repository:**
   ```bash
   git clone <https://github.com/Divyu-codes/joineazy-task>
   cd joineazy-task1

2. Install dependencies
npm install

3. Run the development server:
npm run dev
Open http://localhost:5173 in your browser.

4.📂 Folder Structure
The project follows a clean, component-based architecture:
src/
├── components/
│   ├── admin/          # Admin-specific UI (AssignmentList, AssignmentForm, StudentStatus)
│   ├── common/         # Shared UI (Navbar, ConfirmDialog)
│   └── student/        # Student-specific UI (AssignmentCard)
├── context/            # Global state management (AuthContext)
├── data/               # Mock data (Users, Assignments)
├── hooks/              # Custom React hooks (useLocalStorage)
├── pages/              # Top-level route components (LoginPage, StudentPage, AdminPage)
├── App.jsx             # Main app component with routing and protected routes
└── main.jsx            # Entry point

5.🏗️ Component Architecture
Pages (/pages): Act as route containers. They handle data fetching (from localStorage) and pass data down to components.
Components (/components): Dumb/Presentational components that receive data via props and emit events (e.g., onSubmit, onDelete).
Context (/context): AuthContext manages the global authentication state (current user, login, logout) to avoid prop drilling.
Hooks (/hooks): useLocalStorage abstracts the localStorage logic, making state persistence as simple as using useState.

6.🧠 Key Design Decisions
1.Derived State over Duplicate State:
Instead of storing filtered assignments in a separate useState (which causes sync bugs), I used useMemo to derive the student's assignment list directly from the main assignments state. This ensures the UI is always consistent.
2.Object Map for Submissions:
Submissions are stored as an object map ({ [studentId]: { status, submittedAt } }) rather than an array. This provides O(1) lookup time when checking a student's status, compared to O(n) with Array.find().
3.Custom Hook for Persistence:
Created a useLocalStorage hook to replace standard useState. This satisfies the "survives page refresh" requirement cleanly without cluttering components with useEffect and JSON.parse/stringify logic.
4.Protected Routing:
Implemented a ProtectedRoute wrapper in App.jsx. It checks the AuthContext and redirects users to /login if they are unauthenticated or trying to access a route meant for a different role.
5.Tailwind CSS for Dark Mode:
Used Tailwind's dark: variant with a custom class strategy. This allows for a lightweight, zero-dependency dark mode implementation that respects user preference stored in localStorage.
6.Mock Authentication:
Used a seeded USERS array and a role-switcher UI. This fulfills the "no real authentication needed" requirement while strictly enforcing role-based data access on the frontend.

7.🛠️ Tech Stack
React.js (Vite)
Tailwind CSS (v4)
React Router DOM (for routing)
LocalStorage (for data persistence)