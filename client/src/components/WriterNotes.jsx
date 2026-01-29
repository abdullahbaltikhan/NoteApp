import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function WriterNotes() {
  const [notes, setNotes] = useState([]);
  const { writerName } = useParams();

  // console.log(notes);

  useEffect(() => {
    axios
      .get(`http://localhost:4000/allwriternotes/${writerName}`)
      .then((result) => setNotes(result.data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="container">
      <h2>Writer Notes</h2>
      <div className="note-list d-flex gap-3 flex-wrap">
        {notes.map((note, index) => {
          return (
            <div
              className="card"
              key={index}
              style={{ width: "48%", margin: "auto" }}
            >
              <div className="card-header">
                <div
                  className="img-box"
                  style={{ width: "100%", height: "210px" }}
                >
                  {note.image && (
                    <img
                      src={`http://localhost:4000/uploads/${note.image}`}
                      className="card-img-top"
                      alt="Note"
                      style={{ width: "100%", height: "100%" }}
                    />
                  )}
                </div>
              </div>
              <div className="card-body">
                <h5 className="card-title">{note.title}</h5>
                {/* <p className="card-text">
                                {note.description}
                            </p> */}
                {/* <a href="/#" className="card-link">Detail Note</ a> */}
              </div>
              <div className="card-footer d-flex justify-content-between">
                <Link to={`/${note._id}`}> Detail Note </Link>
                <span className="user-name">
                    {writerName}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default WriterNotes
