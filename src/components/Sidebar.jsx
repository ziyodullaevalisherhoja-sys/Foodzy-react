import React from 'react';
import { ChevronRight } from 'lucide-react';

const Sidebar = () => {
    const categories = ["All", "Milks & Dairies", "Wines & Drinks", "Clothing & Beauty", "Fresh Seafood", "Pet Foods & Toy", "Fast Food", "Baking Material", "Vegetables", "Fresh Fruit", "Bread & Juice"];

    return (
        <aside className="sidebar">
            <div className="sidebar-box">
                <ul className="cat-list">
                    {categories.map((cat, index) => (
                        <li key={index} className={cat === "All" ? "active" : ""}>
                            {cat} <ChevronRight size={14} />
                        </li>
                    ))}
                </ul>
            </div>

            <div className="sidebar-banner" style={{ backgroundImage: 'url("/imgs/div.banner-img.png")' }}>
                <div className="banner-content">
                    <span>Juicy</span>
                    <h3>FRUITS</h3>
                    <p>100% Natural</p>
                    <button className="btn-small">Shop Now</button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
