# 🗒️ Quick Notes App (Vanilla JavaScript)

A lightweight and modern **note-taking application** built using **HTML, CSS, and Vanilla JavaScript**.  
The app emphasizes **clean state management**, **DOM-driven rendering**, **localStorage persistence**, and a **clear separation of concerns** inspired by the MVC pattern.

---

## 🚀 Preview

### Light Mode

<p align="center">
  <img src="/screenshots/quick-notes-light.png" width="700" alt="Quick Notes App Overview">
</p>

### Dark Mode

<p align="center">
  <img src="/screenshots/quick-notes-dark.png" width="700" alt="Quick Notes App Overview">
</p>

---

## ✨ Features

### ➕ Add Notes

Users can create new notes using a modal dialog.  
Each note includes a **title** and **content**, both required to ensure meaningful entries.

<p align="center">
  <img src="/previews/add-note.gif" width="650" alt="Add Note Feature">
</p>

```js
notes.unshift({
  id: generateId(),
  title,
  content,
});
```

---

### ✏️ Edit Notes

Existing notes can be edited in-place by reopening the dialog in **edit mode**.  
The form is automatically populated with the selected note’s data.

<p align="center">
  <img src="/previews/edit-note.gif" width="650" alt="Edit Note Feature">
</p>

```js
const noteToEdit = notes.find((note) => note.id === noteId);
editingNoteId = noteId;
titleInput.value = noteToEdit.title;
contentInput.value = noteToEdit.content;
```

---

### 🗑️ Delete Notes

Notes can be deleted instantly using the delete action on each card.  
Once removed, the UI is immediately re-rendered to reflect the updated state.

<p align="center">
  <img src="/previews/delete-note.gif" width="650" alt="Delete Note Feature">
</p>

```js
notes = notes.filter((note) => note.id !== noteId);
saveNotes();
renderNotes();
```

---

### 🌙 Light / Dark Theme Toggle

Users can switch between **light and dark themes**.  
The selected theme is persisted using `localStorage` and restored on page reload.

<p align="center">
  <img src="/previews/toggle-mode.gif" width="650" alt="Theme Toggle Feature">
</p>

```js
const isDark = document.body.classList.toggle("dark-theme");
localStorage.setItem("theme", isDark ? "dark" : "light");
```

---

### 📭 Empty State Handling

When no notes exist, the app displays a friendly empty state with a call-to-action button.

<p align="center">
  <img src="/previews/empty-state.gif" width="650" alt="Empty State Feature">
</p>

```js
if (notes.length === 0) {
  notesContainer.innerHTML = emptyStateTemplate;
  return;
}
```

---

## 🏗 How It Works — Architecture & State Management

This project follows an **MVC-inspired, single-source-of-truth approach**:

### 📦 Model (State)

- The entire application state is stored in a single array: `notes`
- Each note is represented as a plain object

```js
{
  id: "1700000000000",
  title: "Meeting Notes",
  content: "Discuss project milestones"
}
```

---

### 🎨 View (Rendering)

- The UI is generated **entirely from the current state**
- The `renderNotes()` function re-renders the UI whenever state changes

```js
function renderNotes() {
  notesContainer.innerHTML = notes.map(noteTemplate).join("");
}
```

---

### 🎮 Controller (User Actions)

All user interactions update the state, persist it, and re-render the UI.

```js
function saveNote(event) {
  event.preventDefault();
  updateState();
  saveNotes();
  renderNotes();
}
```

---

### 💾 Persistence

```js
localStorage.setItem("quickNotes", JSON.stringify(notes));
```

---

## 🛠️ Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

---

## 📁 Project Structure

```
quick-notes/
├── index.html
├── css/style.css
├── scripts/app.js
└── README.md
```

---

## ⚙️ Getting Started

```bash
git clone https://github.com/Lewis-mbui/quick-notes
```

Open `index.html` in your browser.

---

## 👤 Author

GitHub — [Lewis](https://github.com/Lewis-mbui)
