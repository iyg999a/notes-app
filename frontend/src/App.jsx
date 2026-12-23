import React from 'react'
import Navbar from './components/Navbar'
import Login from './components/auth/login'
import Register from './components/auth/Register'

import { Route, Routes } from 'react-router-dom'
import Dashboard from './components/pages/dashboard'
import CreateNote from './components/pages/CreateNote'
import NoteDetail from './components/NoteDetail'
import EditNote from './components/pages/EditNote'
import Profile from './components/pages/Profile'
import EditProfile from './components/pages/EditProfile'


const App = () => {
  return (
    <div className='bg-gray-200 min-h-screen w-full flex flex-col items-center p-10 gap-10'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/dashboard" element={<Dashboard />}></Route>
        <Route path="/create-note" element={<CreateNote />}></Route>
        <Route path="/notes/:id" element={<NoteDetail />}></Route>
        <Route path="/update-note/:id" element={<EditNote />}></Route>
        <Route path="/profile" element={<Profile />}></Route>
        <Route path="/EditProfile" element={<EditProfile />}></Route>
        
      </Routes>
    </div>  
  )
}

export default App
