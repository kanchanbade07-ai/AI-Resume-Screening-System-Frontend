import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import UploadResume from "./pages/UploadResume";
import ResumeList from "./pages/ResumeList";
import ResumeRanking from "./pages/ResumeRanking";
import Notes from "./pages/Notes";
import ResumeDetails from "./pages/ResumeDetails";
import Login from "./pages/Login";

import "./styles/sidebar.css";

function App() {

  const token = localStorage.getItem("token");

  // If user is not logged in
  if (!token) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<Login />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>

      <div className="layout">

        {/* Sidebar */}

        <div className="sidebar">

          <h2>🤖 AI Resume ATS</h2>

          <Link to="/">
            📊 Dashboard
          </Link>

          <Link to="/upload">
            📤 Upload Resume
          </Link>

          <Link to="/resumes">
            📄 Resume List
          </Link>

          <Link to="/ranking">
            🎯 Resume Ranking
          </Link>

          <Link to="/notes">
            📝 Notes
          </Link>

          <Link to="/details">
            📋 Resume Details
          </Link>

          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/login";
            }}
          >
            🚪 Logout
          </button>

        </div>

        {/* Main Content */}

        <div className="content">

          <Routes>

            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/upload"
              element={<UploadResume />}
            />

            <Route
              path="/resumes"
              element={<ResumeList />}
            />

            <Route
              path="/ranking"
              element={<ResumeRanking />}
            />

            <Route
              path="/notes"
              element={<Notes />}
            />

            <Route
              path="/details"
              element={<ResumeDetails />}
            />

            <Route
              path="/resume/:id"
              element={<ResumeDetails />}
            />

          </Routes>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;