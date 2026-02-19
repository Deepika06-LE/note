let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
    const list = document.getElementById("notesList");
    list.innerHTML = "";

    notes.forEach((note, index) => {
        list.innerHTML += `
            <div class="note">
                ${note}
                <button class="delete-btn" onclick="deleteNote(${index})">X</button>
            </div>
        `;
    });
}

function addNote() {
    const input = document.getElementById("noteInput");
    const text = input.value.trim();

    if (!text) return;

    notes.push(text);
    saveNotes();
    renderNotes();
    input.value = "";
}

function deleteNote(index) {
    notes.splice(index, 1);
    saveNotes();
    renderNotes();
}

renderNotes();
