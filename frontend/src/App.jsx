
import React from 'react'
import Navbar from './components/Navbar'
import Login from './components/auth/login'
import Register from './components/auth/Register'

import { Route, Routes, Navigate} from 'react-router-dom'
import Dashboard from './components/pages/dashboard'
import CreateNote from './components/pages/CreateNote'
import NoteDetail from './components/NoteDetail'
import EditNote from './components/pages/EditNote'
import Profile from './components/pages/Profile'
import EditProfile from './components/pages/EditProfile'

import ProtectedRoute from './components/routes/ProtectedRoute'
import PublicRoute from './components/routes/PublicRoute'

const App = () => {
  return (
    <div className='bg-gray-200 min-h-screen w-full flex flex-col items-center p-10 gap-10'>

      <Navbar />

      <Routes>


        <Route element={<PublicRoute />}>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>


        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-note" element={<CreateNote />} />
          <Route path="/notes/:id" element={<NoteDetail />} />
          <Route path="/update-note/:id" element={<EditNote />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/EditProfile" element={<EditProfile />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </div>
  )
}

export default App
