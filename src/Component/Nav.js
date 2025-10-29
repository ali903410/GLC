import React from 'react';
import { Link } from 'react-router-dom';
import './Nav.css';
import theImage from './g.jpg';

class Nav extends React.Component {
    render() {
        return (
            <div className="container Navbar rounded shadow p-3 mb-5 bg-body-tertiary">
                <div className="row">
                    <div className="col-8 navbar"> 
                                <nav>
                                    <ul>
                                        <li><Link to="/">Home</Link></li>
                                        <li><Link to="/about">About</Link></li>
                                        <li><Link to="/contact">Contact</Link></li>
                                    </ul>
                                </nav> 
                    </div>
                    <div className="col-3 logo">
                        <img src={theImage} alt="GMC Logo" className="logo-image rounded-circle" />
                    </div>
                </div>
            </div>
        );
    }
}

export default Nav;