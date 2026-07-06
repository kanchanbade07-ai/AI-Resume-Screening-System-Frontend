import axios from "axios";

const BASE_URL = "http://localhost:8080";

export const getAllResumes = async () => {
  const response = await axios.get(
    `${BASE_URL}/resume/all`
  );

  return response.data;
};
export const deleteResume = async (id) => {

  await axios.delete(
    `http://localhost:8080/resume/${id}`
  );

};

export const downloadResume = (id) => {

  window.open(
    `http://localhost:8080/resume/download/${id}`,
    "_blank"
  );

};