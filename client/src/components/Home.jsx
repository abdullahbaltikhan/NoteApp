import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [notes, setNotes] = useState([]);

//   console.log(notes);

  useEffect(() => {
    axios
      .get("http://localhost:4000/")
      .then((result) => setNotes(result.data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="container">
      <h2>Home Page</h2>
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
                {/* <Link to={`/${note.title}`}> Detail Note </Link> */}
                <Link to={`/${note._id}`}> Detail Note </Link>
                <span className="user-name">
                  <Link to={`/${note.userId.name}/writernotes`}> {note.userId.name} </Link>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Home;
