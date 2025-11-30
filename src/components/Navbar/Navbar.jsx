import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
	return ( 
		<nav className="navbar">
			<h1>rishab dugar</h1>
			<ul className="nav-links">
				<li><NavLink to="/work">Work</NavLink></li>
				<li><NavLink to="/studio">Studio</NavLink></li>
				<li><NavLink to="/contact">Contact</NavLink></li>
			</ul>
		</nav>
	);
}
 
export default Navbar;