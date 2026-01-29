import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function NoteDetail() {
    const [data, setData] = useState({});
    const [comments, setComments] = useState({});
    const {id} = useParams()
    const [comment, setComment] = useState('');
    const token = localStorage.getItem("token");

    // console.log('check image from data',comments);

    useEffect(()=>{

        axios.get('http://localhost:4000/'+id)
            .then(result => setData(result.data))
            .catch(error => console.log(error));

        axios.get(`http://localhost:4000/comments/${id}`)
            .then(result => setComments(result.data))
            .catch(error => console.log(error));
            
        },
        [id])


      

    const submitCommit = (e) =>{
      e.preventDefault();
      // console.log(title, description);
      axios.post('http://localhost:4000/comment', {comment, noteId:id}, {
              headers: {
                  Authorization: `Bearer ${token}`
              }
          }
        )
          .then(res => {
            location.reload();
            // console.log(res.data)
            // navigate('/')
          })
          .catch(error => console.log(error));
      }
  

  return (
    <div className='container'>        
        {/* <h2>Note Detail Page</h2> */}
        <div className="note-detail">
          <div className="card" style={{width: '70%', margin:'auto'}}>
            <div className="card-header">
              <div className="note-img" style={{width:'auto', height: '410px'}}>

              { data.image && (                                
                <img
                    src={`http://localhost:4000/uploads/${data.image}`}
                    className="card-img-top"
                    alt="Note"
                    style={{width:'100%', height: '100%'}}
                />
                ) }

              </div>
            </div>
            <div className="card-body">
              <h5 className="card-title">{data.title}</h5>
              <h6 className="card-subtitle mb-2 text-muted">Card subtitle</h6>
              <p className="card-text">
                {data.description}
              </p>
              <div className="like-deslike">
                <a href="/#" className="card-link">Like</ a>
                <a href="/#" className="card-link">Deslike</ a>
              </div>
              <div className="comments-list mt-4">
                  <h6>Comments:</h6>
                  {comments.length > 0 ? comments.map((cmt, index) => (
                    <div key={index} className="comment border p-2 mb-2">
                      <strong>User:</strong> {cmt.userId?.name}<br />
                      <span>{cmt.comment}</span>
                    </div>
                  )) : (
                    <p>No comments yet.</p>
                  )}
                </div>
              <div className="comment-form mt-3">
                <form action="" onSubmit={submitCommit}>
                  <textarea className="form-control" onChange={(e)=>{ setComment(e.target.value)}} rows={3} defaultValue={""}  />
                  <input type="submit" value="Submit" />
                </form>
              </div>
            </div>
          </div>

        </div>
    </div>
  )
}

export default NoteDetail

