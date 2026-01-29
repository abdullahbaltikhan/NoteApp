import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Header from './components/Header'
import Profile from './components/Profile'
import Signin from './components/Signin'
import Signup from './components/Signup'
import ProtectedRoute from './components/ProtectedRoute'
import NoteDetail from './components/NoteDetail'
import WriterNotes from './components/WriterNotes'
import DashBoard from './components/DashBoard'
import Unauthorized from './components/Unauthorized'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header />
    <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/:id' element={<NoteDetail />}></Route>
      {/* <Route path='/:title' element={<NoteDetail />}></Route> */}
      <Route path='/signin' element={<Signin />}></Route>
      <Route path='/signup' element={<Signup />}></Route>
        <Route path='/dashboard' element={
            <ProtectedRoute requiredRole="admin">
              <DashBoard />
            </ProtectedRoute>
              }></Route>
      <Route path='/:writerName/writernotes' element={<WriterNotes />}></Route>
      <Route path='/profile/:id' element={
          <ProtectedRoute requiredRole="user">
            <Profile />
         </ProtectedRoute>
         }></Route>
      <Route path='/profile' element={
        <ProtectedRoute requiredRole="user">
          <Profile />          
        </ProtectedRoute>
        }></Route>
      <Route path="/unauthorized" element={<Unauthorized />} />
    </Routes>

    </>
  )
}

export default App
