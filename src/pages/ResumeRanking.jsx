import React, { useState } from "react";
import { rankResumes } from "../services/rankingService";

function ResumeRanking() {

  const [jobDescription, setJobDescription] = useState("");

  const [results, setResults] = useState([]);

  const handleRanking = async () => {

    try {

      const data = await rankResumes(jobDescription);

      setResults(data);

    } catch (error) {

      console.error(error);

    }
  };

  return (
    <div>

      <h1>Resume Ranking</h1>

      <textarea
        rows="5"
        cols="50"
        placeholder="Enter Job Description"
        value={jobDescription}
        onChange={(e) =>
          setJobDescription(e.target.value)
        }
      />

      <br />
      <br />

      <button onClick={handleRanking}>
        Rank Resumes
      </button>

      <br />
      <br />

      <table border="1">

        <thead>
          <tr>
            <th>Rank</th>
            <th>Candidate</th>
            <th>File Name</th>
            <th>Match %</th>
          </tr>
        </thead>

        <tbody>

          {results.map((resume) => (

            <tr key={resume.id}>

              <td>{resume.rank}</td>

              <td>{resume.candidateName}</td>

              <td>{resume.fileName}</td>

              <td>{resume.matchPercentage}%</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ResumeRanking;