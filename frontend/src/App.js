import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Admission from "./pages/Admission";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import AdmissionForm from "./pages/AdmissionForm";
import ProtectedRoute from "./components/ProtectedRoute"; // ✅ Import

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<h1>Welcome to 🎓 Book My Admission</h1>} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* ✅ Protected Routes */}
        <Route
          path="/admission"
          element={
            <ProtectedRoute>
              <Admission />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admission-form"
          element={
            <ProtectedRoute>
              <AdmissionForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
