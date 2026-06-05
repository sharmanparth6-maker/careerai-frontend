import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/DashboardLayout";
import DashboardHome from "./pages/DashboardHome";
import AppliedJobs from "./pages/AppliedJobs";
import SavedJobs from "./pages/SavedJobs";
import ResumeUpload from "./pages/ResumeUpload";
import ResumeAnalysis from "./pages/ResumeAnalysis";
import InterviewPrep from "./pages/InterviewPrep";
import ResumeBuilder from "./pages/ResumeBuilder";
import ResumePreview from "./pages/ResumePreview";
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              {" "}
              <DashboardLayout />{" "}
            </ProtectedRoute>
          }
        >
          <Route path="applied-jobs" element={<AppliedJobs />} />
          <Route index element={<DashboardHome />} />
          <Route path="saved-jobs" element={<SavedJobs />} />
          <Route path="resume-upload" element={<ResumeUpload />} />
          <Route path="resume-analysis" element={<ResumeAnalysis />} />
          <Route path="interview-prep/:jobId" element={<InterviewPrep />} />
          <Route path="resume-builder" element={<ResumeBuilder />} />
          <Route path="resume-preview" element={<ResumePreview />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
