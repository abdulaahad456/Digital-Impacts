import React from "react";
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h5>Logo</h5>
                <ul style={{ display: 'flex', gap: '20px' }}>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/services">Services</Link></li>
                </ul>
            </div>
        </>
    )
}

export default Navbar;