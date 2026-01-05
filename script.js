document.addEventListener('DOMContentLoaded', () => {
    const noteInput = document.getElementById('note-input');
    const saveBtn = document.getElementById('save-btn');
    const deleteBtn = document.getElementById('delete-btn');
    const notesList = document.getElementById('notes-list');
    let selectedNoteIndex = -1;

    const getNotes = () => {
        const notes = localStorage.getItem('notes');
        return notes ? JSON.parse(notes) : [];
    };

    const saveNotes = (notes) => {
        localStorage.setItem('notes', JSON.stringify(notes));
    };

    const renderNotes = () => {
        notesList.innerHTML = '';
        const notes = getNotes();
        notes.forEach((note, index) => {
            const noteElement = document.createElement('div');
            noteElement.classList.add('note');
            noteElement.textContent = note.substring(0, 30) + (note.length > 30 ? '...' : '');
            noteElement.addEventListener('click', () => {
                noteInput.value = note;
                selectedNoteIndex = index;
            });
            notesList.appendChild(noteElement);
        });
    };

    saveBtn.addEventListener('click', () => {
        const notes = getNotes();
        const noteText = noteInput.value.trim();
        if (noteText) {
            if (selectedNoteIndex > -1) {
                notes[selectedNoteIndex] = noteText;
                selectedNoteIndex = -1;
            } else {
                notes.push(noteText);
            }
            saveNotes(notes);
            noteInput.value = '';
            renderNotes();
        }
    });

    deleteBtn.addEventListener('click', () => {
        if (selectedNoteIndex > -1) {
            const notes = getNotes();
            notes.splice(selectedNoteIndex, 1);
            saveNotes(notes);
            noteInput.value = '';
            selectedNoteIndex = -1;
            renderNotes();
        } else {
            noteInput.value = '';
        }
    });

    renderNotes();
});