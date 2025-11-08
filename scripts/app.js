let notes = [];
const dialog = document.getElementById('noteDialog');
const titleInput = document.getElementById('noteTitle');
const contentInput = document.getElementById('noteContent');
const notesContainer = document.getElementById('notesContainer');

function loadNotes() {
  const savedNotes = localStorage.getItem('quickNotes');
  return savedNotes ? JSON.parse(savedNotes) : []
}

function saveNotes() {
  localStorage.setItem('quickNotes', JSON.stringify(notes));
}

function saveNote(event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  notes.unshift({
    id: generateId(),
    title,
    content
  });

  saveNotes();
  renderNotes();
}

function generateId() {
  return Date.now().toString();
}

function renderNotes() {
  if (notes.length === 0) {
    notesContainer.innerHTML = `
      <div class="empty-state">
        <h2>No notes yet</h2>
        <p>Create your first note to get started!</p>
        <button class="add-note-btn" onclick="openNoteDialog()">+ Add Your First Note</button>
      </div>
    `
    return;
  }

  notesContainer.innerHTML = notes.map(note => `
    <div class="note-card">
      <h3 class="note-title">${note.title}</h3>
      <p class="note-content">${note.content}</p>
    </div>
    `).join();
}

function openNoteDialog() {
  dialog.showModal();
  titleInput.focus();
}

function closeNoteDialog() {
  dialog.close();
}

document.addEventListener('DOMContentLoaded', function() {
  notes = loadNotes();
  
  renderNotes();

  const noteForm = document.getElementById('noteForm');

  noteForm.addEventListener('submit', saveNote);

  dialog.addEventListener('click', function(event) {
    if (event.target === this){
      console.log(this);
      closeNoteDialog();
    }
  });
});