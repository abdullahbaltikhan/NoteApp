import React, { useContext, useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext';

export default function Header() {
    const { isAuthenticated, role } = useContext(AuthContext)
    // const isAuthenticated = localStorage.getItem("token") !== null;

  return (
    <div className='container'>
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
          <NavLink className="navbar-brand" to="/#">
            Navbar
          </NavLink>
          <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse justify-content-between" id="navbarText">
                  <ul className="navbar-nav mr-auto">
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/">
                        Home
                      </NavLink>
                    </li>
                    {/* <li className="nav-item">
                      <NavLink className="nav-link" to="/create">
                        New Note
                      </NavLink>
                    </li> */}
                  </ul>
                  <ul className="navbar-nav gap-3">
                    {!isAuthenticated &&(
                    <>
                    <li className="nav-item">
                        <NavLink className="btn btn-outline-info my-2 my-sm-0" to="/signin">
                            Login
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="btn btn-outline-info my-2 my-sm-0 ml-3" to="/signup">
                            Register
                        </NavLink>                        
                    </li>
                    </>
                    ) }

                    {isAuthenticated && (
                        <>
                        <li className="nav-item">
                        {/* <NavLink className="nav-link" to="/profile"> */}
                        <NavLink className="nav-link" to={role === 'admin' ? '/dashboard' : '/profile'}>
                            {role === 'admin' ? 'Dashboard' : 'Profile'}
                        </NavLink>
                        </li>
                        <li className="nav-item">
                        <button
                            className="btn btn-outline-info my-2 my-sm-0 ml-3"
                            onClick={() => {
                            localStorage.removeItem("token");
                            window.location.reload(); // or navigate to login
                            }}
                        >
                            Logout
                        </button>
                        </li>
                        </>
                    )}

                  </ul>


                </div>
              </nav>
    </div>
  )
}
