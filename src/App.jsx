import React from 'react'
import './App.scss'
import { Route, Routes } from 'react-router-dom'
import Main from './components/main'
import Create from './components/Create'
import Update from './components/Update'

function App() {

  return (
    <div className='app'>
    <Routes>
      <Route path='/' element={<Main/>}/>
      <Route path='/add' element={<Create/>}/>
      <Route path='/update/:id' element={<Update/>}/>
    </Routes>
    </div>
  )
}

export default App
