import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getResumeById } from "../services/resumeDetailsService";

function ResumeDetails() {

  const { id } = useParams();

  const [resume, setResume] = useState(null);

  useEffect(() => {
    loadResume();
  }, []);

  const loadResume = async () => {

    try {

      const data = await getResumeById(id);

      setResume(data);

    } catch (error) {

      console.error(error);

    }
  };

  if (!resume) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>

      <h1>Resume Details</h1>

      <p>
        <strong>ID:</strong> {resume.id}
      </p>

      <p>
        <strong>File Name:</strong> {resume.fileName}
      </p>

      <h3>Extracted Text</h3>

      <textarea
        rows="20"
        cols="100"
        value={resume.extractedText}
        readOnly
      />

    </div>
  );
}

export default ResumeDetails;