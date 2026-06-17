import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import CandidateLayout from './layouts/CandidateLayout';
import RecruiterLayout from './layouts/RecruiterLayout';
import AdminLayout from './layouts/AdminLayout';

// Pages
import Landing from './pages/public/Landing';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
// Candidate
import CandidateDashboard from './pages/candidate/Dashboard';
import CandidateProfile from './pages/candidate/profile/Profile';
import CandidateJobs from './pages/candidate/jobs/JobsList';
import CandidateApplications from './pages/candidate/applications/ApplicationsList';
import CandidateAIInsights from './pages/candidate/ai-insights/AIInsights';
// Recruiter
import RecruiterDashboard from './pages/recruiter/Dashboard';
import RecruiterJobs from './pages/recruiter/jobs/JobsList';
import RecruiterApplicants from './pages/recruiter/applicants/ApplicantsList';
import RecruiterInterviews from './pages/recruiter/interviews/InterviewsList';
// Admin
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/users/UsersList';
import AdminJobs from './pages/admin/jobs/JobsList';
import AdminSkills from './pages/admin/skills/SkillsList';

function App() {
  const { checkAuth, isLoading, user } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Loading...</div>;
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={user ? <Navigate to={`/${user.role}/dashboard`} replace /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to={`/${user.role}/dashboard`} replace /> : <Register />} />
      </Route>

      {/* Candidate Routes */}
      <Route path="/candidate" element={user?.role === 'candidate' ? <CandidateLayout /> : <Navigate to="/login" replace />}>
        <Route path="dashboard" element={<CandidateDashboard />} />
        <Route path="profile" element={<CandidateProfile />} />
        <Route path="jobs" element={<CandidateJobs />} />
        <Route path="applications" element={<CandidateApplications />} />
        <Route path="ai-insights" element={<CandidateAIInsights />} />
      </Route>

      {/* Recruiter Routes */}
      <Route path="/recruiter" element={user?.role === 'recruiter' ? <RecruiterLayout /> : <Navigate to="/login" replace />}>
        <Route path="dashboard" element={<RecruiterDashboard />} />
        <Route path="jobs" element={<RecruiterJobs />} />
        <Route path="applicants" element={<RecruiterApplicants />} />
        <Route path="interviews" element={<RecruiterInterviews />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={user?.role === 'admin' ? <AdminLayout /> : <Navigate to="/login" replace />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="jobs" element={<AdminJobs />} />
        <Route path="skills" element={<AdminSkills />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
