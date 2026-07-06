import React, { useState } from "react";
import { uploadResume } from "../services/uploadResumeService";
import "../styles/uploadResume.css";

function UploadResume() {

  const [file, setFile] = useState(null);

  const [message, setMessage] = useState("");

  const handleFileChange = (event) => {

    setFile(event.target.files[0]);

  };

  const handleUpload = async () => {

    if (!file) {

      setMessage("Please select a PDF file");

      return;
    }

    try {

      await uploadResume(file);

      setMessage("Resume uploaded successfully");

    } catch (error) {

      console.error(error);

      setMessage("Upload failed");
    }
  };

  return (

    <div className="upload-container">

     <h1 className="upload-title">
  📄 Resume Upload Center
</h1>

<p
  style={{
    marginBottom: "25px",
    color: "#64748b"
  }}
>
  Upload PDF resumes for AI analysis and ranking
</p>

      <label className="upload-box">

        <div className="upload-icon">
          ⬆️
        </div>

        <h2>
          Drag & Drop Resume Here
        </h2>

        <p>
          or Click to Browse PDF File
        </p>

        <input
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          hidden
        />

      </label>

      {file && (
        <div className="file-name">
          Selected File: {file.name}
        </div>
      )}

      <button
        className="upload-btn"
        onClick={handleUpload}
      >
        Upload Resume
      </button>

      {message && (
        <p
          className={
            message.includes("successfully")
              ? "success-msg"
              : "error-msg"
          }
        >
          {message}
        </p>
      )}

    </div>

  );
}

export default UploadResume;