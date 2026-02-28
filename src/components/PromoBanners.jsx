import React from 'react';

const PromoBanners = ({ banners }) => {
    return (
        <div className="promo-grid">
            {banners.map((banner) => (
                <div
                    key={banner.id}
                    className="promo-banner"
                    style={{ backgroundImage: `url(${banner.image})`, backgroundColor: banner.bgColor }}
                >
                    <div className="promo-content">
                        <h3>{banner.title}</h3>
                        <button className="promo-btn-red">Shop Now</button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default PromoBanners;
