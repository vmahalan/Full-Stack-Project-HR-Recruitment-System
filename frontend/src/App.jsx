import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./routes/ProtectedRoute";
import DashboardPage from "./pages/DashboardPage";
import JobsPage from "./pages/JobsPage";
import JobFormPage from "./pages/JobFormPage";
import JobApplicationsPage from "./pages/JobApplicationsPage";
import ApplyPage from "./pages/ApplyPage";
import InterviewsPage from "./pages/InterviewsPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route
          path="/jobs/new"
          element={
            <ProtectedRoute roles={["HR"]}>
              <JobFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/jobs/:jobId/edit"
          element={
            <ProtectedRoute roles={["HR"]}>
              <JobFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/jobs/:jobId/applications"
          element={
            <ProtectedRoute roles={["HR"]}>
              <JobApplicationsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/jobs/:jobId/apply"
          element={
            <ProtectedRoute roles={["CANDIDATE"]}>
              <ApplyPage />
            </ProtectedRoute>
          }
        />
        <Route path="/interviews" element={<InterviewsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
