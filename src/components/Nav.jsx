import React from 'react'
import {Link} from 'react-router-dom'

const Nav = () => {
  return (
    <nav className='nav'>
      <ul className='nav_list'>
        <li><Link to='/'>홈</Link></li>
        <li><Link to='/class'>클래스</Link></li>
      </ul>
    </nav>
  )
}

export default Nav
