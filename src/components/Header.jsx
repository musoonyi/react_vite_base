import React from 'react'
import Nav from './Nav'
import '../css/header.css'

const Header = () => {
  return (
    <header className='header'>
      <div className="inner">
        <h1 className='logo'>만만한 react</h1>
        <Nav />
      </div>
    </header>
  )
}

export default Header
