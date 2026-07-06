import axios from "axios";

const BASE_URL = "http://localhost:8080";

export const getResumeById = async (id) => {

  const response = await axios.get(
    `${BASE_URL}/resume/${id}`
  );

  return response.data;
};