import React, { useState } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "Do you offer free shipping?",
    answer: "Yes, we provide free shipping on all orders above ₹999.",
  },
  {
    question: "What payment methods are available?",
    answer: "We accept UPI, Credit Card, Debit Card, and Net Banking.",
  },
  {
    question: "Can I return a product?",
    answer: "Yes, you can return within 7 days of delivery.",
  },
  {
    question: "How long does delivery take?",
    answer: "Delivery usually takes 3-5 business days.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq">

      <h2>Frequently Asked Questions</h2>

      <div className="faq-container">
        {faqData.map((item, index) => (
          <div className="faq-item" key={index}>

            <div
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              {item.question}
              <span>{activeIndex === index ? "-" : "+"}</span>
            </div>

            {activeIndex === index && (
              <p className="faq-answer">{item.answer}</p>
            )}

          </div>
        ))}
      </div>

    </section>
  );
};

export default FAQ;