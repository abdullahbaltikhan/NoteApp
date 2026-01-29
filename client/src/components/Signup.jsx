
import axios from 'axios';
import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Signup() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();
    const signUpUser = (e) => {
        e.preventDefault()
        axios.post('http://localhost:4000/signup',{name, email, password})
            .then( res => {
                localStorage.setItem("token", res.data.token);
                navigate('/signin');
            })
            .catch(error => console.log(error));
    }
    
  return (
    <div className='container'>
      <div className="signup-sec mt-5" style={{width:'60%', margin: 'auto'}}>
      <h4>Sign Up Page</h4>
        <form onSubmit={signUpUser}>
          <div className="form-group">
            <label htmlFor="formGroupExampleInput">User Name</label>
            <input type="text" className="form-control" onChange={(e) => setName(e.target.value)} placeholder="User Name" />
          </div>
          <div className="form-group">
            <label htmlFor="formGroupExampleInput2">User Email</label>
            <input type="text" className="form-control" onChange={(e) => setEmail(e.target.value)} placeholder="User Email" />
          </div>
          <div className="form-group">
            <label htmlFor="formGroupExampleInput2">User Password</label>
            <input type="password" className="form-control" onChange={(e) => setPassword(e.target.value)} placeholder="User Password" />
          </div>
          <input type="submit" className='btn btn-primary mt-3' value="Submit" />
        </form>
        
      </div>
    </div>
  )
}

export default Signup
