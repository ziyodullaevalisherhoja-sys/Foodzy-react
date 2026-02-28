import React from 'react';
import { Truck, RotateCcw, ShieldCheck, Zap, Gem } from 'lucide-react';

const FeaturesBar = () => {
    const features = [
        { id: 1, icon: <Gem size={24} />, title: "Best prices & offers", desc: "Orders $50 or more" },
        { id: 2, icon: <Truck size={24} />, title: "Free delivery", desc: "24/7 amazing services" },
        { id: 3, icon: <Zap size={24} />, title: "Great daily deal", desc: "When you sign up" },
        { id: 4, icon: <Gem size={24} />, title: "Wide assortment", desc: "Mega Discounts" },
        { id: 5, icon: <RotateCcw size={24} />, title: "Easy returns", desc: "Within 30 days" }
    ];

    return (
        <div className="features-bar">
            {features.map((f) => (
                <div key={f.id} className="feature-item">
                    <div className="feature-icon">{f.icon}</div>
                    <div className="feature-info">
                        <h4>{f.title}</h4>
                        <p>{f.desc}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default FeaturesBar;
