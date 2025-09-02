const form = document.getElementById("noteForm");
const input = document.getElementById("noteInput");
const notesContainer = document.getElementById("notesContainer");

  async function fetchNotes() {
    const res = await fetch("/api/notes");
    const notes = await res.json();
    notesContainer.innerHTML = "";
    notes.forEach((note) => {
      const div = document.createElement("div");
      div.className = "note";
      div.innerHTML = `
        <p>${note.content}</p>
        <button onclick="deleteNote('${note._id}')">Delete</button>
      `;
      notesContainer.appendChild(div);
    });
  }document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("noteForm");
  const input = document.getElementById("noteInput");
  const notesContainer = document.getElementById("notesContainer");

  // Load notes on page load
  fetchNotes();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const content = input.value;
    if (!content) return;

    await fetch("/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content }),
    });

    input.value = "";
    fetchNotes();
  });

  async function fetchNotes() {
    const res = await fetch("/api/notes");
    const notes = await res.json();
    notesContainer.innerHTML = "";
    notes.forEach((note) => {
      const div = document.createElement("div");
      div.className = "note";
      div.innerHTML = `
        <p>${note.content}</p>
        <button onclick="deleteNote('${note._id}')">Delete</button>
      `;
      notesContainer.appendChild(div);
    });
  }

  window.deleteNote = async (id) => {
    await fetch("/api/notes/" + id, {
      method: "DELETE",
    });
    fetchNotes();
  };
});
