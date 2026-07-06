import axios from "axios";

const BASE_URL = "http://localhost:8080";

export const getDashboardData = async () => {
  const response = await axios.get(
    `${BASE_URL}/resume/dashboard`
  );

  return response.data;
};