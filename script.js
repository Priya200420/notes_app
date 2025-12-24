const API_URL = 'http://localhost:3000';

window.onload = loadNotes;

async function loadNotes() {
  const res = await fetch(`${API_URL}/alluser`);
  const notes = await res.json();

  const notesDiv = document.getElementById('notes');
  notesDiv.innerHTML = '';

  notes.forEach(note => {
    const div = document.createElement('div');
    div.className = 'note';

    div.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.content}</p>
      <button onclick="deleteNote('${note._id}')">Delete</button>
    `;

    notesDiv.appendChild(div);
  });
}

async function addNote() {
  const title = document.getElementById('title').value;
  const content = document.getElementById('content').value;

  if (!title || !content) {
    alert('Please fill all fields');
    return;
  }

  await fetch(`${API_URL}/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
  });

  document.getElementById('title').value = '';
  document.getElementById('content').value = '';

  loadNotes();
}

async function deleteNote(id) {
  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });

  loadNotes();
}
