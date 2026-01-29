import React, { useState } from 'react'

function NewNote() {

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const newNote = (e) => {
        e.preventDefault()
        console.log(title, description);
        axios.post('http://localhost:4000/', {title, description})
                .then(res => console.log(res.data))
                .catch(error => console.log(error));
    }
  return (
    <div className='container mt-5'>
      <div className="not-for-sec" style={{width:'70%', margin:'auto'}}>
      <h2 className='note-heading'>New Note</h2>
      <form onSubmit={newNote}>
        <div className="form-group">
          <label htmlFor="formGroupExampleInput">Note Title</label>
          <input type="text" className="form-control" onChange={(e) => setTitle(e.target.value)} placeholder="Note Title" />
        </div>
        <div className="form-group">
          <label htmlFor="formGroupExampleInput2">Note Description</label>
          <textarea className="form-control" onChange={(e) => setDescription(e.target.value)} rows={3} defaultValue={""} />
        </div>
        <div className="form-group">        
            <input type="submit" className="btn btn-primary mt-4" value="Add New Note" />
        </div>
      </form>
      </div>
    </div>
  )
}

export default NewNote
