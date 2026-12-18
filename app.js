let notes = []

function loadNotes()
const saveNotes = localStorage.getItem('quickNotes')
return savedNotes ? JSON.parse(savedNotes) : []

function saveNote(event) {
event.preventDefault()

const title = document.getElementById('noteTitle').ariaValueMax.trim();
const content = document.getElementById('noteContent').value.trim();

notes.unshift({
    id: generateId(),
    title: title,
    content: content
})


saveNotes()
renderNotes()
}

function generateId() {
    return Date.now().toString()
}

function saveNotes() {
    localStorage.setItem('quickNotes', JSON.stringify(notes))
}

function renderNotes() {
    const notesContainer = document.getElementById('notesContainer');

if (notes.length === 0 ){
    // show some fall back elements
notesContainer.innerHTML = `
<div class="empty-state">
<h2>No notes yet</h2>
<p>Create your first note to get started!</p>
<button class="add-note-btn" onclick="openNoteDialog()">+ Add Your First Note</button>
</div>
`
return
}

notesContainer.innerHTML = notes.map(note => `
<div class="note-card">
  <h3 class="note-title">${note.title}</h3>
  <p class="note-content">${note.content}</p>
  <div class="note-actions">
    <button class="edit-btn" onclick="openNoteDialog('${note.id}')" title="Edit Note">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
      </svg>
    </button>
    <button class="delete-btn" onclick="deleteNote('${note.id}')" title="Delete Note">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
      </svg>
    </button>
  </div>
</div>
`).join('')
}

function openNoteDialog() {
    const dialog = document.getElementById('noteDialog');
    const titleInput = document.getElementById('noteTitle');
    const contentInput = document.getElementById('noteContent');

    dialog.showModal()
    titleInput.focus()

}

function closeNotDialog() {
    document.getElementById('noteDialog').close()
}

document.addEventListener('DOMcontentLoaded', function() {
notes = loadNotes()
renderNotes()

document.getElementById('noteForm').addEventListener('submit', saveNote)

    document.getElementById('noteDialog').addEventListener('click', function(event) {

    if(event.target) === this) {
        closeNoteDialog()
    }   
})