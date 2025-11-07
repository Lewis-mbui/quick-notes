let notes = [];
const dialog = document.getElementById('noteDialog');
const titleInput = document.getElementById('noteTitle');
const contentInput = document.getElementById('noteContent');

function saveNote(event) {
  event.preventDefault();
}

function openNoteDialog() {
  dialog.showModal();
  titleInput.focus();
}

function closeNoteDialog() {
  dialog.close();
}

document.addEventListener('DOMContentLoaded', function() {
  const noteForm = document.getElementById('noteForm');

  noteForm.addEventListener('submit', saveNote);

  dialog.addEventListener('click', function(event) {
    if (event.target === this){
      console.log(this);
      closeNoteDialog();
    }
  });
});