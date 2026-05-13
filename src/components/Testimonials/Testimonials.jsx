import React from "react";
import "./Testimonials.css";

import user1 from "../../assets/user1.jpg";
import user2 from "../../assets/user2.jpg";
import user3 from "../../assets/user3.jpg";

const testimonialsData = [
  {
    id: 1,
    name: "Ravi Kumar",
    text: "Amazing quality furniture! Totally worth the price.",
    img: user1,
  },
  {
    id: 2,
    name: "Priya Sharma",
    text: "Loved the design and fast delivery service.",
    img: user2,
  },
  {
    id: 3,
    name: "Arjun Reddy",
    text: "Best shopping experience. Highly recommended!",
    img: user3,
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials">

      <h2>What Our Clients Say</h2>

      <div className="testimonial-container">
        {testimonialsData.map((item) => (
          <div className="testimonial-card" key={item.id}>
            
            <img src={item.img} alt={item.name} />

            <p>"{item.text}"</p>

            <h4>{item.name}</h4>

          </div>
        ))}
      </div>

    </section>
  );
};

export default Testimonials;