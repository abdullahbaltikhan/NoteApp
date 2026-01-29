import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

function Signin() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const {setIsAuthenticated, setRole } = useContext(AuthContext);

  const navigate = useNavigate();
  const signInUser = (e) => {
      e.preventDefault()
      // console.log(email , password);
      axios.post('http://localhost:4000/signin',{ email, password})
          .then( res => {
              const token = res.data.token;
              const user = res.data.user;

              localStorage.setItem("token", token);
              localStorage.setItem("userRole", user.role);

              setIsAuthenticated(true);
              setRole(user.role);

           // Redirect based on role
           if (user.role === 'admin') {
                  navigate('/dashboard');
              } else {
                  navigate('/profile');
              }

              // navigate('/profile');
          })
          .catch(error => console.log(error));
  }

  return (
      <div className='container'>
      <div className="signup-sec mt-5" style={{width:'60%', margin: 'auto'}}>
      <h4>Sign in Page</h4>
        <form onSubmit={signInUser}>
          <div className="form-group">
            <label htmlFor="formGroupExampleInput2">User Email</label>
            <input type="text" className="form-control" onChange={(e) => setEmail(e.target.value)} placeholder="User Email" />
          </div>
          <div className="form-group">
            <label htmlFor="formGroupExampleInput2">User Password</label>
            <input type="password" className="form-control" onChange={(e) => setPassword(e.target.value)} placeholder="User Password" />
          </div>
          <input type="submit" className='btn btn-primary mt-3' value="Sign In" />
        </form>
        
      </div>
    </div>
  )
}

export default Signin
