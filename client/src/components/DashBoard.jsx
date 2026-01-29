import axios from 'axios';
import React, { useEffect, useState } from 'react'

function DashBoard() {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("token");

    console.log(users);
  
    useEffect(() => {
      axios.get("http://localhost:4000/alluser",
        {
          headers: {
              Authorization: `Bearer ${token}`
          }
        }
      )
            .then((result) => setUsers(result.data))
            .catch((error) => console.log(error));
    }, []);
  

  return (
    <div className='container'>
      <h3>DashBoard Page</h3>
      <ul className="list-group">
        { users.map((user, index) =>{
          return <li className="list-group-item" key={index}>{user.name}</li>           
        })}
      </ul>
      
    </div>
  )
}

export default DashBoard
