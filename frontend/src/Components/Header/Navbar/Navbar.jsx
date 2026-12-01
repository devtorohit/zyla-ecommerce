import React from 'react';
import "./Navbar.css";
import Searchbar from "./Searchbar/Searchbar"
import NavAction from './Navactions/NavAction';
import Megamenubar from './Megamenu/Megamenubar';
const Navbar = () => {
  return (
    <nav className='nav-container'>
      <div className="nav-top">
        <div className="logo">
          ZY<span>LA</span>
        </div>
        <Searchbar />
        <div className="right">
          <NavAction />
        </div>
      </div>
      <div className="nav-bottom">
       <Megamenubar/>
      </div>
    </nav>
  )
}

export default Navbar