import React, { useState } from 'react'

const Note = ({ id, text, setNotes }) => {
  const [editToggle, setEditToggle] = useState(false)
  const [noteText, setNoteText] = useState(text)

  const handleDelete = () => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== id))
  }

  const handleEdit = () => {
    if (editToggle) {
      // Save the edited note
      setNotes(prevNotes =>
        prevNotes.map(note =>
          note.id === id ? { ...note, text: noteText } : note
        )
      )
    }
    setEditToggle(!editToggle)
  }

  return (
    <div className="note">
      {editToggle ? (
        <textarea
          className="note-body"
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
        />
      ) : (
        <div className="note-body">{text}</div>
      )}

      <div className="note_footer">
        <button 
          className="note_save" 
          onClick={handleEdit}
        >
          {editToggle ? "Save" : "Edit"}
        </button>
        
        <button 
          className="note_save" 
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default Note