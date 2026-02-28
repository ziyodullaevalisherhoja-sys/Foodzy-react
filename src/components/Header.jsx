import React from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag, ChevronDown, Phone, Menu } from 'lucide-react';

const Header = () => {
    return (
        <header className="header">
            {/* Top Bar: Nav & Phone */}
            <div className="header-top-bar">
                <div className="container header-top-inner">
                    <div className="top-left">
                        <button className="mobile-menu-btn"><Menu size={18} /></button>
                        <nav className="nav">
                            <Link to="/" className="active">Home</Link>
                            <Link to="/category" className="has-dropdown">Category <ChevronDown size={12} /></Link>
                            <Link to="/products" className="has-dropdown">Products <ChevronDown size={12} /></Link>
                            <Link to="/pages" className="has-dropdown">Pages <ChevronDown size={12} /></Link>
                            <Link to="/blog" className="has-dropdown">Blog <ChevronDown size={12} /></Link>
                            <Link to="/elements" className="has-dropdown">Elements <ChevronDown size={12} /></Link>
                        </nav>
                    </div>
                    <div className="header-phone">
                        <Phone size={14} /> +123 ( 456 ) ( 7890 )
                    </div>
                </div>
            </div>

            {/* Main Header: Logo, Search, Actions */}
            <div className="header-main">
                <div className="container header-main-inner">
                    <Link to="/" className="logo">
                        <img src="/imgs/Group 1000001803.png" alt="Foodzy Logo" />
                    </Link>

                    <div className="search-container">
                        <div className="search-bar">
                            <input type="text" placeholder="Search For Items.." />
                            <div className="search-divider"></div>
                            <div className="search-category">
                                All Categories <ChevronDown size={14} />
                            </div>
                            <button className="search-submit-btn"><Search size={20} /></button>
                        </div>
                    </div>

                    <div className="header-actions">
                        <div className="action-item">
                            <User size={20} /> Account
                        </div>
                        <div className="action-item">
                            <Heart size={20} /> Wishlist
                        </div>
                        <div className="action-item">
                            <ShoppingBag size={20} /> Cart
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
