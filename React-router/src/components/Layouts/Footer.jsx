import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
    <div className="footer-content">
        <div className="footer-section about">
            <h3>About Us</h3>
            <p>
                We are a company dedicated to providing the best services to our customers.
                Our goal is to ensure quality and customer satisfaction.
            </p>
        </div>
        <div className="footer-section links">
            <h3>Quick Links</h3>
            <ul className="footer-links">
                <li><NavLink to="about">About</NavLink></li>
                <li><NavLink to="services">Services</NavLink></li>
                <li><NavLink to="blog">Blog</NavLink></li>
                <li><NavLink to="contact">Contact</NavLink></li>
            </ul>
        </div>
        <div className="footer-section contact">
            <h3>Contact Us</h3>
            <p><strong>Email:</strong> contact@yourwebsite.com</p>
            <p><strong>Phone:</strong> +123 456 7890</p>
            <p><strong>Address:</strong> 123 Main Street, City, Country</p>
        </div>
    </div>
    <div className="footer-bottom">
        <p>&copy; 2024 Your Website Name. All rights reserved.</p>
    </div>
</footer>
  )
}
