import React, { useEffect, useState } from "react";
import {
  getAllNotes,
  saveNote,
  deleteNote,
  updateNote
} from "../services/noteService";

function Notes() {

  const [notes, setNotes] = useState([]);

  const [note, setNote] = useState("");

  const [resumeId, setResumeId] = useState("");

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {

    try {

      const data = await getAllNotes();

      setNotes(data);

    } catch (error) {

      console.error(error);

    }
  };

  const handleSaveNote = async () => {

    try {

      if (editingId) {

        await updateNote(editingId, {
          note,
          resumeId: Number(resumeId)
        });

        alert("Note Updated Successfully");

        setEditingId(null);

      } else {

        await saveNote({
          note,
          resumeId: Number(resumeId)
        });

        alert("Note Saved Successfully");
      }

      setNote("");

      setResumeId("");

      loadNotes();

    } catch (error) {

      console.error(error);

      alert("Operation Failed");
    }
  };

  const handleDeleteNote = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      await deleteNote(id);

      alert("Note Deleted Successfully");

      loadNotes();

    } catch (error) {

      console.error(error);

    }
  };

  const handleEditNote = (noteObj) => {

    setEditingId(noteObj.id);

    setNote(noteObj.note);

    setResumeId(noteObj.resumeId);
  };

  return (
    <div>

      <h1>Candidate Notes</h1>

      <h3>
        {editingId ? "Update Note" : "Add Note"}
      </h3>

      <input
        type="text"
        placeholder="Enter Note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Enter Resume ID"
        value={resumeId}
        onChange={(e) => setResumeId(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSaveNote}>
        {editingId ? "Update Note" : "Save Note"}
      </button>

      <br /><br />

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Note</th>
            <th>Resume ID</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>

          {notes.map((noteObj) => (

            <tr key={noteObj.id}>

              <td>{noteObj.id}</td>

              <td>{noteObj.note}</td>

              <td>{noteObj.resumeId}</td>

              <td>
                <button
                  onClick={() => handleEditNote(noteObj)}
                >
                  Edit
                </button>
              </td>

              <td>
                <button
                  onClick={() => handleDeleteNote(noteObj.id)}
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

export default Notes;