import { useState } from 'react'
import './App.css'
import Notes from './Notes.jsx'

function App() {
  const [content, setContent] = useState({
    note: "",
    color: ""
  })
  const [yourNote, setYourNote] = useState([])
  const [editNoteId, setNoteEditId] = useState(null) // which note is being edited
  const [isEditingNote, setIsEditingNote] = useState(false) //Are we editing right now?
  function addYourNote() {
    if (content.note === "") {
      return; //stop if note is empty
    }
      if (isEditingNote) {
        setYourNote(
          yourNote.map((obj) => {
            if (obj.id == editNoteId) {
              return { ...obj, noteBox: content.note }
            }
              return obj
          })
        )

 setIsEditingNote(false)
      setNoteEditId(null)
      }
      else
        setYourNote(
          [...yourNote, { id: Date.now(), noteBox: content.note, bgColor: content.color }]
        )
      setContent({ note: "", color: "" })

    }
  
  
 
  function handleDelete(idToDelete) {
    setYourNote(
      yourNote.filter((obj) => {
        return obj.id != idToDelete
      })
    )
  }
  function handleEdit(idToEdit) {
    setIsEditingNote(true)
    setNoteEditId(idToEdit)
    //targeting the text
    const objToEdit = yourNote.find((obj) => { return obj.id === idToEdit })
    console.log(objToEdit);

    setContent({ note: objToEdit.noteBox })
  }
  return (
    <>
      <Notes
        addYourNote={addYourNote}
        content={content}
        setContent={setContent}
        yourNote={yourNote}
        handleDelete={handleDelete}
        handleEdit={handleEdit} />
    </>
  )
}


export default App
