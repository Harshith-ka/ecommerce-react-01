import React from 'react'
import './footer.css'
import footer_logo from '../Assets/Frontend_Assets/logo_big.png'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-logo">
            <img src={footer_logo} alt="Footer Logo" />
            <p>Xylenzo</p>
        </div>
        <ul className="footer-links">
            <li>Company</li>
            <li>Products</li>
            <li>Offices</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
        <div className="footer-social-icon">
            <div className="footer-icons-container">
                <FaFacebook/>
            </div>
            <div className="footer-icons-container">
                <FaInstagram/>
            </div>
            <div className="footer-icons-container">
                <FaLinkedin/>
            </div>
            <div className="footer-icons-container">
                <FaTwitter/>
            </div>
        </div>
        <div className="footer-copyright">
            <hr />
            <p>CopyRight @ 2025 - All Rights Reserved</p>
        </div>
    </div>
  )
}

export default Footer