import React, { useState } from 'react';
import logo from '../../assets/logo.png'
import './Navbar.css'

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="logo">
                    <img src={logo} alt="logo" />
                </div>
                <ul className={`nav-links ${isMenuOpen ? 'nav-active' : ''}`}>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About Us</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#cases">Cyber Security</a></li>
                    <li><a href="#pages">Career</a></li>
                    <li><a href="#pages">Blog</a></li>
                </ul>
                <button className="btn btn-primary">Contact Us</button>
                <div className="hamburger" onClick={toggleMenu}>
                    <div></div>
                    <div></div>
                    <div></div>
                </div>
            </div>
        </nav>
    );
};
export default Navbar