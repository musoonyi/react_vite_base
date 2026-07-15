import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import ClassPage from './pages/ClassPage'
import './App.css'
import './font.css'


const App = () => {
  return (
    <div className='wrap'>
      <Header />
      <main className='main'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/class' element={<ClassPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
