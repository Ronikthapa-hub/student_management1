import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Layout from "./component/Layout";
import Login from "./component/Login";
import Signup from "./component/Signup";
import ForgotPassword from "./component/ForgotPassword";
import ResetPassword from "./component/ResetPassword";
import Dashboard from "./component/Dashboard";
import ReadStudents from "./component/ReadStudents";
import ReadSpecificStudent from "./component/ReadSpecificStudent";
import StudentForm from "./component/StudentForm";
import ReadLecturers from "./component/ReadLecturers";
import LecturerForm from "./component/LecturerForm";
import ChangePassword from "./component/ChangePassword";

// only logged-in users can open these pages
const Protected = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="splash">Loading…</div>;
  return user ? children : <Navigate to="/login" replace />;
};

// login / signup pages are hidden once you are logged in
const Guest = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="splash">Loading…</div>;
  return user ? <Navigate to="/" replace /> : children;
};

const NavRoute = () => {
  return (
    <Routes>
      <Route path="/login" element={<Guest><Login /></Guest>} />
      <Route path="/signup" element={<Guest><Signup /></Guest>} />
      <Route path="/forgot-password" element={<Guest><ForgotPassword /></Guest>} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />

      <Route element={<Protected><Layout /></Protected>}>
        <Route path="/" element={<Dashboard />} />

        <Route path="/student/create" element={<StudentForm />} />
        <Route path="/student/read" element={<ReadStudents />} />
        <Route path="/student/readSpecific/:id" element={<ReadSpecificStudent />} />
        <Route path="/student/update/:id" element={<StudentForm />} />

        <Route path="/lecturer/create" element={<LecturerForm />} />
        <Route path="/lecturer/read" element={<ReadLecturers />} />
        <Route path="/lecturer/update/:id" element={<LecturerForm />} />

        <Route path="/change-password" element={<ChangePassword />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default NavRoute;
