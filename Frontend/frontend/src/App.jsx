import { useState,useEffect } from 'react'
import axios from "axios"

function App() {
  
const[notes,setNotes] =useState([
])
console.log("hello integration")

function fetchNotes(){
  axios.get('https://frontend-backend-zabs.onrender.com/api/notes').then((res)=>{
  setNotes(res.data.notes)
})
}

useEffect(()=>{
  fetchNotes();
},[])

function handeleSubmit(e){
  e.preventDefault()

  const {title,description} = e.target.elements

  console.log(title.value,description.value)

  axios.post("https://frontend-backend-zabs.onrender.com/api/notes",{
    
    title:title.value,
    description: description.value
  }).then(res=>{
    console.log(res.data)
    fetchNotes()
  })
}
function handleDeleteNote(noteId){
axios.delete("https://frontend-backend-zabs.onrender.com//api/notes/" +noteId).then(res=>{
  console.log(res.data)
  fetchNotes()
})
}


  return (
    <>
<form className='note-create-form' onSubmit={handeleSubmit}>
  <input name='title' type="text" placeholder='Enter title' />
  <input name='description'  type="text" placeholder='Enter description' />
  <button>Create note</button>
</form>



    <div className='notes'>

      {
        notes.map(note =>{
          return  <div className='note'>
        <h1>{note.title}</h1>
        <p>{note.description}</p>
        <button onClick={()=>{handleDeleteNote(note._id)}}
          >Delete</button>
          
      </div>
        })
      }
      
    </div>
    </>
  )
}

export default App
