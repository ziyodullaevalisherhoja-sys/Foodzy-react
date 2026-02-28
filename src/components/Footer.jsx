import React from 'react';
import { Leaf, Twitter, Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <div className="logo" style={{ marginBottom: '20px' }}>
                            <Leaf fill="currentColor" /> Foodzy
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                            Foodzy is the biggest market of grocery products. Get your daily needs from our store.
                        </p>
                    </div>
                    <div className="footer-col">
                        <h4>Company</h4>
                        <ul>
                            <li>About Us</li>
                            <li>Delivery</li>
                            <li>Privacy Policy</li>
                            <li>Terms & Conditions</li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Category</h4>
                        <ul>
                            <li>Milks & Dairies</li>
                            <li>Coffees & Teas</li>
                            <li>Meats</li>
                            <li>Vegetables</li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Support</h4>
                        <ul>
                            <li>Help Center</li>
                            <li>Returns</li>
                            <li>Contact Us</li>
                            <li>Status</li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Newsletter</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Subscribe to get updates.</p>
                        <div className="subscribe-box">
                            <input type="text" placeholder="Your Email" />
                            <button className="btn-primary">Go</button>
                        </div>
                    </div>
                </div>
                <div style={{ textAlign: 'center', padding: '20px 0', borderTop: '1px solid var(--border)', fontSize: '14px', color: 'var(--text-muted)' }}>
                    © 2024 Foodzy. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
