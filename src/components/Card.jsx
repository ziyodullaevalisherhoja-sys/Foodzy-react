import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';

const Card = ({ item }) => {
    return (
        <div className="card product-card">
            {item.badge && (
                <div className="card-badge" style={{ backgroundColor: item.badgeColor }}>
                    {item.badge}
                </div>
            )}
            <img src={item.image} alt={item.name} className="card-img" />
            <span className="card-category">{item.category}</span>
            <h3 className="card-title">{item.name}</h3>
            <div className="card-rating">
                <Star size={12} fill="#fdc040" color="#fdc040" />
                <span>({item.rating})</span>
            </div>
            <div className="card-vendor">
                By <span>{item.vendor}</span>
            </div>
            <div className="card-footer">
                <div className="price-box">
                    <span className="price">${item.price}</span>
                    <span className="old-price">${item.oldPrice}</span>
                </div>
                <button className="card-add-btn">
                    <ShoppingCart size={14} /> Add
                </button>
            </div>
        </div>
    );
};

export default Card;
