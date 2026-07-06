import axios from "axios";

const BASE_URL = "http://localhost:8080";

export const getAllNotes = async () => {

  const response = await axios.get(
    `${BASE_URL}/note/all`
  );

  return response.data;
};

export const saveNote = async (noteData) => {

  const response = await axios.post(
    `${BASE_URL}/note/save`,
    noteData
  );

  return response.data;
};
export const deleteNote = async (id) => {

  const response = await axios.delete(
    `${BASE_URL}/note/${id}`
  );

  return response.data;
};

export const updateNote = async (id, noteData) => {

  const response = await axios.put(
    `${BASE_URL}/note/update/${id}`,
    noteData
  );

  return response.data;
};