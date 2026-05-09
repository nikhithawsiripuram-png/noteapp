import React, { useState, useEffect } from 'react'
import CreateNote from './CreateNote'
import Note from './Note'
import './notes.css'

const Notes = () => {
  const [inputText, setInputText] = useState("")
  const [notes, setNotes] = useState([])

  // Load from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes")
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes))
  }, [notes])

  const saveHandler = () => {
    if (inputText.trim() === "") return

    setNotes(prevNotes => [
      ...prevNotes,
      {
        id: Date.now(),
        text: inputText
      }
    ])
    setInputText("")
  }

  return (
    <div className='notes'>
      <CreateNote 
        inputText={inputText}
        setInputText={setInputText}
        saveHandler={saveHandler}
      />

      <div className="note-list">
        {notes.map((note) => (
          <Note 
            key={note.id}
            id={note.id}
            text={note.text}
            setNotes={setNotes}
          />
        ))}
      </div>
    </div>
  )
}

export default Notes