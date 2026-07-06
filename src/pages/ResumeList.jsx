import React, { useEffect, useState } from "react";
import {
  getAllResumes,
  deleteResume,
  downloadResume
} from "../services/resumeService";
import { Link } from "react-router-dom";
import "../styles/resumeList.css";

function ResumeList() {

  const [resumes, setResumes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadResumes();
  }, []);

  const loadResumes = async () => {

    try {

      const data = await getAllResumes();

      setResumes(data);

    } catch (error) {

      console.error(error);

    }
  };

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this resume?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      await deleteResume(id);

      alert("Resume deleted successfully");

      loadResumes();

    } catch (error) {

      console.error(error);

      alert("Failed to delete resume");
    }
  };

  return (
    <div className="resume-container">

      <h1>📄 Resume Management</h1>

      <div className="resume-count">
        Total Resumes : {resumes.length}
      </div>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="🔍 Search Resume..."
          className="search-box"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <table className="resume-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>File Name</th>
            <th>View</th>
            <th>Download</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>

          {resumes
            .filter((resume) =>
              resume.fileName
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
            )
            .map((resume) => (

              <tr key={resume.id}>

                <td>{resume.id}</td>

                <td>{resume.fileName}</td>

                <td>
                  <Link to={`/resume/${resume.id}`}>
                    <button className="action-btn view-btn">
                      View
                    </button>
                  </Link>
                </td>

                <td>
                  <button
                    className="action-btn download-btn"
                    onClick={() => downloadResume(resume.id)}
                  >
                    Download
                  </button>
                </td>

                <td>
                  <button
                    className="action-btn delete-btn"
                    onClick={() => handleDelete(resume.id)}
                  >
                    Delete
                  </button>
                </td>

              </tr>

            ))}

        </tbody>

      </table>

    </div>
  );
}

export default ResumeList;