import { Toaster } from '../src/components/ui/toaster'
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Chatpage from './pages/Chatpage'
import './App.css'


const App = () => {
  return (
    <div className='App'>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/chats' element={<Chatpage />} />
      </Routes>
      <Toaster />
    </div>
  )
}

export default App
