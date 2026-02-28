import React, { useState } from 'react';
import Card from '../components/Card';
import PromoBanners from '../components/PromoBanners';
import FeaturesBar from '../components/FeaturesBar';

const Shop = () => {
    const [products] = useState([
        { id: 1, name: "Fresh organic villa farm leman 500gm pack", category: "Snack", price: 28.85, oldPrice: 32.8, rating: 4.0, vendor: "NostFood", image: "/imgs/div.cr-image-inner.png", badge: "Hot", badgeColor: "#ff4d4d" },
        { id: 2, name: "Best snakes with hazel nut pack 200gm", category: "Hodo Foods", price: 52.85, oldPrice: 55.8, rating: 3.5, vendor: "Starkist", image: "/imgs/div.cr-product-image.png", badge: "Sale", badgeColor: "#67bcee" },
        { id: 3, name: "Organic fresh vanilla farm watermelon 5kg", category: "Snack", price: 48.85, oldPrice: 52.8, rating: 4.0, vendor: "StarKist", image: "/imgs/div.cr-product-image (4).png", badge: "New", badgeColor: "#3bb77e" },
        { id: 4, name: "Fresh organic apple 1kg simla marmming", category: "Vegetables", price: 17.85, oldPrice: 19.8, rating: 4.0, vendor: "NostFood", image: "/imgs/div.cr-product-image (1).png", badge: "", badgeColor: "" },
        { id: 5, name: "Blue Diamond Almonds Lightly Salted Vegetables", category: "Pet Foods", price: 23.85, oldPrice: 25.8, rating: 4.0, vendor: "NostFood", image: "/imgs/div.cr-product-image (2).png", badge: "-14%", badgeColor: "#f74b81" },
        { id: 6, name: "Chobani Complete Vanilla Greek Yogurt", category: "Hodo Foods", price: 54.85, oldPrice: 55.8, rating: 4.0, vendor: "NostFood", image: "/imgs/div.cr-image-inner.png", badge: "", badgeColor: "" },
        { id: 7, name: "Canada Dry Ginger Ale - 2 L Bottle - 200ml - 400g", category: "Meats", price: 32.85, oldPrice: 33.8, rating: 4.0, vendor: "NostFood", image: "/imgs/div.cr-product-image (4).png", badge: "", badgeColor: "" },
        { id: 8, name: "Encore Seafoods Stuffed Alaskan Salmon", category: "Snack", price: 35.85, oldPrice: 37.8, rating: 4.0, vendor: "NostFood", image: "/imgs/div.cr-product-image (3).png", badge: "Sale", badgeColor: "#67bcee" },
        { id: 9, name: "Gorton's Beer Battered Fish Fillets with soft paper", category: "Coffes", price: 23.85, oldPrice: 25.8, rating: 4.0, vendor: "Old El Paso", image: "/imgs/div.cr-product-image (1).png", badge: "Hot", badgeColor: "#ff4d4d" },
        { id: 10, name: "Haagen-Dazs Caramel Cone Ice Cream Ketchup", category: "Cream", price: 22.85, oldPrice: 24.8, rating: 2.0, vendor: "Tyson", image: "/imgs/div.cr-product-image (2).png", badge: "", badgeColor: "" }
    ]);

    const [banners] = useState([
        { id: 1, title: "Everyday Fresh & Clean with Our Products", image: "/imgs/banner-1.png", bgColor: "#f0e8d5" },
        { id: 2, title: "Make your Breakfast Healthy and Easy", image: "/imgs/banner-2.png", bgColor: "#f3e8e8" },
        { id: 3, title: "The best Organic Products Online", image: "/imgs/banner-3.png", bgColor: "#e7ebe6" }
    ]);

    return (
        <div className="shop-page">
            <main className="container">
                <PromoBanners banners={banners} />

                <div className="section-header">
                    <h2>Popular Products</h2>
                    <div className="filter-tabs">
                        <span className="tab active">All</span>
                        <span className="tab">Milks & Dairies</span>
                        <span className="tab">Coffes & Teas</span>
                        <span className="tab">Pet Foods</span>
                        <span className="tab">Meats</span>
                        <span className="tab">Vegetables</span>
                        <span className="tab">Fruits</span>
                    </div>
                </div>

                <div className="product-grid shop-full-width">
                    {products.map((item) => (
                        <Card key={item.id} item={item} />
                    ))}
                </div>

                <FeaturesBar />
            </main>
        </div>
    );
};

export default Shop;
