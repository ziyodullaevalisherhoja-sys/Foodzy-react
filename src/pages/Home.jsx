import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Card from '../components/Card';
import Sidebar from '../components/Sidebar';
import Testimonials from '../components/Testimonials';

const Home = () => {
    const [products] = useState([
        { id: 1, name: "Fresh organic villa farm lemon 500gm pack", category: "Vegetables", price: 120.25, oldPrice: 123.25, rating: 4.5, image: "/imgs/div.cr-image-inner.png", badge: "Hot", badgeColor: "#ff4d4d" },
        { id: 2, name: "Best snakes with hazel nut pack 200gm", category: "Snacks", price: 145, oldPrice: 150, rating: 4.8, image: "/imgs/div.cr-product-image.png", badge: "Sale", badgeColor: "#3bb77e" },
        { id: 3, name: "Fresh organic Apple 1kg a nice morning", category: "Fruits", price: 120.25, oldPrice: 123.25, rating: 4.2, image: "/imgs/div.cr-product-image (1).png", badge: "New", badgeColor: "#67bcee" },
        { id: 4, name: "Delicious white baked fresh bread and roast", category: "Bakery", price: 20, oldPrice: 22.05, rating: 4.9, image: "/imgs/div.cr-product-image (2).png", badge: "-10%", badgeColor: "#f74b81" },
        { id: 5, name: "Organic fresh vanilla bean watermelon 5kg", category: "Fruits", price: 50.3, oldPrice: 52.85, rating: 4.0, image: "/imgs/div.cr-product-image (4).png", badge: "Hot", badgeColor: "#ff4d4d" },
        { id: 6, name: "Sweet crunchy nut mix 250gm pack", category: "Snacks", price: 120.25, oldPrice: 123.25, rating: 4.5, image: "/imgs/div.cr-image-inner.png", badge: "Sale", badgeColor: "#3bb77e" }
    ]);

    const [testimonials] = useState([
        { id: 1, name: "Stephen Smith", role: "Co-founder", text: "Voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.", avatar: "https://i.pravatar.cc/100?u=1" },
        { id: 2, name: "Laura Robinson", role: "Manager", text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.", avatar: "https://i.pravatar.cc/100?u=2" },
        { id: 3, name: "Todd Alard", role: "User Relation", text: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos.", avatar: "https://i.pravatar.cc/100?u=3" }
    ]);

    return (
        <div className="home-page">
            <main className="container">
                <section className="hero dark-hero">
                    <div className="brush-top-right"></div>
                    <div className="brush-bottom-left"></div>
                    <div className="hero-content">
                        <span className="hero-subtitle dark">Super Delicious</span>
                        <h1 className="dark">THE BEST WAY TO STUFF YOUR WALLET.</h1>
                        <p className="dark">Today's Best Deal</p>
                        <Link to="/shop">
                            <button className="btn-orange hero-btn">
                                <span className="icon-circle"><ArrowRight size={16} /></span>
                                ORDER NOW
                            </button>
                        </Link>
                        <div className="badge-50 circle-outline">
                            <span className="badge-val">50%</span>
                            <span className="badge-label">OFF</span>
                        </div>
                    </div>
                </section>

                <div className="section-header">
                    <h2>Popular Products</h2>
                </div>

                <div className="main-layout">
                    <Sidebar />
                    <div className="product-grid">
                        {products.map((item) => (
                            <Card key={item.id} item={item} />
                        ))}
                    </div>
                </div>

                <Testimonials items={testimonials} />
            </main>
        </div>
    );
};

export default Home;
