import React from 'react';

const Testimonials = ({ items }) => {
    return (
        <section className="testimonials">
            <div className="section-header center">
                <h2>Great Words From People</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            </div>
            <div className="testimonial-grid">
                {items.map((item) => (
                    <div key={item.id} className="testimonial-card">
                        <div className="testimonial-quote">"</div>
                        <p>{item.text}</p>
                        <div className="testimonial-user">
                            <img src={item.avatar} alt={item.name} />
                            <div>
                                <h5>{item.name}</h5>
                                <span>{item.role}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
