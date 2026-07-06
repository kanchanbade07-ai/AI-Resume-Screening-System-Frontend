import axios from "axios";

const BASE_URL = "http://localhost:8080";

// Get all resumes
export const getAllResumes = async () => {

  const response = await axios.get(
    `${BASE_URL}/resume/all`
  );

  return response.data;
};

// Delete resume
export const deleteResume = async (id) => {

  await axios.delete(
    `${BASE_URL}/resume/${id}`
  );
};

// Rank resumes
export const rankResumes = async (jobDescription) => {

  const response = await axios.post(
    `${BASE_URL}/resume/rank`,
    jobDescription,
    {
      headers: {
        "Content-Type": "text/plain",
      },
    }
  );

  return response.data;
};