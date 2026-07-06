import axios from "axios";

const BASE_URL = "http://localhost:8080";

export const getRecentResumes = async () => {
  const response = await axios.get(
    `${BASE_URL}/resume/recent`
  );

  return response.data;
};