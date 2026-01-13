import React from 'react';
import "./header.css";
import { NavLink } from 'react-router-dom';

export function Headers() {
  return (
    <div className='container'>
      {/* <NavLink className="NavLink" to="/"><h1 className='logo'>WorldAtlas</h1></NavLink> */}
      <h1 className='logo'>WorldAtlas</h1>
      <ul className='menu'>
        <NavLink className="NavLink" to="/"><li>Home</li></NavLink>
        <NavLink className="NavLink" to="/about"><li>About</li></NavLink>
        <NavLink className="NavLink" to="/country"><li>Country</li></NavLink>
        <NavLink className="NavLink" to="/contect"><li>Contect</li></NavLink>
      </ul>

    </div>
  )
}
