import React from "react";
import "./Blog.css";
import { useNavigate } from "react-router-dom";

const blogData = [
  {
    id: 1,
    title: "Modern Living Room Trends 2026",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
    date: "May 2026",
    description:
      "Explore warm minimal interiors, curved furniture, and luxury neutral styling ideas.",
  },

  {
    id: 2,
    title: "How To Choose The Perfect Sofa",
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1200&auto=format&fit=crop",
    date: "April 2026",
    description:
      "Learn how to select the best sofa based on size, fabric, comfort, and aesthetics.",
  },

  {
    id: 3,
    title: "Luxury Bedroom Styling Ideas",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
    date: "March 2026",
    description:
      "Create a premium bedroom experience using textures, lighting, and modern furniture.",
  },
];

const Blog = () => {
  const navigate = useNavigate();

  return (
    <div className="blog-container">

      <div className="blog-heading">
        <h1>Latest Articles</h1>
        <p>
          Discover furniture inspiration, interior styling ideas, and modern
          home trends.
        </p>
      </div>

      <div className="blog-grid">
        {blogData.map((blog) => (
          <div
            className="blog-card"
            key={blog.id}
            onClick={() => navigate(`/blog/${blog.id}`)}
          >
            <div className="blog-image">
              <img src={blog.image} alt={blog.title} />
            </div>

            <div className="blog-content">
              <span>{blog.date}</span>

              <h2>{blog.title}</h2>

              <p>{blog.description}</p>

              <button>Read Article</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;