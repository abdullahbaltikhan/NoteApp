import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

function Profile() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [file, setFile] = useState(null);
    const token = localStorage.getItem("token");

    // user naote
    const [usernote, setUsernote] = useState([])
    const navigate = useNavigate();
    
    const newNote = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('file', file); // append the actual file
        // console.log(title, description);
        axios.post('http://localhost:4000', formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                }
            }
          )
            .then(res => {
              console.log(res.data)
              navigate('/')
            })
            .catch(error => console.log(error));
        }

        useEffect(()=>{
          axios.get('http://localhost:4000/userNote',
            {
              headers: {
                  Authorization: `Bearer ${token}`
              }
            }
            )
              .then(result => {
                // console.log(result.data)
                setUsernote(result.data);
              })
              .catch(error => console.log(error));
          },[])


return (
    <div className='container mt-5'>
      <div className="containt-full d-flex">        
      <div className="post-detail" style={{width: '30%'}}>
        {
          usernote.map((note, index)=>{
            return  <div className="card" key={index}>
                        <div className="card-body">
                          <h5 className="card-title">{note.title}</h5>
                          {/* <h6 className="card-subtitle mb-2 text-muted">Card subtitle</h6> */}
                          <p className="card-text">
                            {/* {note.description} */}
                          </p>
                          <div className="card-footer d-flex gap-3">
                            <a href={`/profile/${note._id}`} className="btn btn-primary">Edit</a>

                            <button type='submit' className='btn btn-danger'>Delete</button>
                          </div>
                        </div>
                      </div>
          })
        }


      </div>

      <div className="not-for-sec" style={{width:'65%'}}>
        <div className="note-content">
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
              <label htmlFor="formGroupExampleInput2">Note Image</label>
              <input type="file" class="form-control" name="notefile" onChange={(e) => setFile(e.target.files[0])} placeholder="" aria-describedby="fileHelpId" />              
            </div>
            <div className="form-group">        
                <input type="submit" className="btn btn-primary mt-4" value="Add New Note" />
            </div>
          </form>
        </div>
      </div>

      </div>
    </div>
  )
}

export default Profile
