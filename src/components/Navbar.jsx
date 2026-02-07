
import React from 'react';
import './navbars.css';
import { FaReact } from "react-icons/fa";

function Navbar() {
    return (
        <nav className="navbars">
            {/* Left Section */}
            <div className="nav-left">
                <FaReact className="logo" />
                <span className="version">v19.2</span>

                <input
                    type="text"
                    placeholder="Search"
                    className="search-input"
                />
                <span className="shortcut">Ctrl K</span>
            </div>

            {/* Right Section */}
            <div className="nav-right">
                <a href="#">Learn</a>
                <a href="#">Reference</a>
                <a href="#">Community</a>
                <a href="#">Blog</a>
                <span className="theme">☀️</span>
            </div>
        </nav>
    );
}

export default Navbar;

