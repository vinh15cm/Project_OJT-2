// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AdminDashboard from "./pages/admin/AdminDashboard";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import StudentDashboard from "./pages/student/StudentDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import QuestionManager from "./pages/teacher/questionManager";

export default function App() {
  return (
    
      <Routes>

        {/* Trang mặc định */}
        <Route path="/" element={<Navigate to="/student" replace />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/teacher/QuestionManager" element={<QuestionManager />} />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    
  );
}