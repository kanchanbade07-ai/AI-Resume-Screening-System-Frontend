import React, { useEffect, useState } from "react";
import { getDashboardData } from "../services/dashboardService";
import { getRecentResumes } from "../services/recentResumeService";
import "../styles/dashboard.css";

import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Dashboard() {

  const [dashboard, setDashboard] = useState({
    totalResumes: 0,
    totalCandidates: 0,
    topMatchPercentage: 0
  });

  const [recentResumes, setRecentResumes] = useState([]);

  const uploadData = [
    { day: "Mon", resumes: 2 },
    { day: "Tue", resumes: 5 },
    { day: "Wed", resumes: 4 },
    { day: "Thu", resumes: 8 },
    { day: "Fri", resumes: 6 }
  ];

  const pieData = [
    { name: "Selected", value: 60 },
    { name: "Rejected", value: 25 },
    { name: "Pending", value: 15 }
  ];

  const COLORS = [
    "#4F46E5",
    "#EF4444",
    "#F59E0B"
  ];

  useEffect(() => {
    loadDashboard();
    loadRecentResumes();
  }, []);

  const loadDashboard = async () => {
    try {
      const data = await getDashboardData();
      setDashboard(data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadRecentResumes = async () => {
    try {
      const data = await getRecentResumes();
      setRecentResumes(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>

      <h1 className="dashboard-title">
        📊 AI Resume Screening Dashboard
      </h1>

      <div className="cards">

        <div className="card">
          <div className="card-icon">📄</div>
          <h3>Total Resumes</h3>
          <p>{dashboard.totalResumes}</p>
        </div>

        <div className="card">
          <div className="card-icon">👥</div>
          <h3>Total Candidates</h3>
          <p>{dashboard.totalCandidates}</p>
        </div>

        <div className="card">
          <div className="card-icon">🎯</div>
          <h3>Top Match %</h3>
          <p>{dashboard.topMatchPercentage}%</p>
        </div>

      </div>

      <h2 className="section-title">
        Recent Resumes
      </h2>

      <table className="recent-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Candidate Name</th>
            <th>File Name</th>
          </tr>
        </thead>

        <tbody>

          {recentResumes.map((resume) => (
            <tr key={resume.id}>
              <td>{resume.id}</td>
              <td>{resume.candidateName}</td>
              <td>{resume.fileName}</td>
            </tr>
          ))}

        </tbody>

      </table>

      <div className="charts-container">

        <div className="chart-card">

          <h3>Resume Upload Trend</h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <LineChart data={uploadData}>

              <XAxis dataKey="day" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="resumes"
                stroke="#4F46E5"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

        <div className="chart-card">

          <h3>Candidate Status</h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <PieChart>

              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={100}
                label
              >

                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />
                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;