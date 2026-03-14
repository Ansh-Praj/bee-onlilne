import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import './Blog.css';

const blogData = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=800&q=80", // VR Headset placeholder
    tags: ["Technology"],
    title: "The One Part of the Vision Pro That Apple Doesn't Want You to See",
    link: "#"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80", // Abstract tech placeholder
    tags: ["Technology", "Product"],
    title: "Intel's CEO Says AI Is the Key to the Company's Comeback",
    link: "#"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1587614203976-365c74645e83?auto=format&fit=crop&w=800&q=80", 
    tags: ["Security"],
    title: "Polar ID Is the Face ID Rival for Android Phones.",
    link: "#"
  }
];

const Blog = () => {
  return (
    <section className="blog-section">
      <div className="blog-container">
        
        {/* Header Area */}
        <div className="blog-header-area">
          <div className="blog-header-left">
            <h2 className="blog-main-title">Our Latest Blog and News</h2>
          </div>
          
          <div className="blog-header-right">
            <p className="blog-desc">
              Delve into real-world examples where our Technology Solutions, Consulting and Strategy.
            </p>
            <div className="blog-nav-arrows">
              <button className="nav-arrow-btn" aria-label="Previous">
                <ArrowLeft size={20} />
              </button>
              <button className="nav-arrow-btn" aria-label="Next">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="blog-cards-grid">
          {blogData.map((post) => (
            <article className="blog-card" key={post.id}>
              
              <div className="blog-img-wrapper">
                <img src={post.image} alt={post.title} className="blog-thumbnail" />
                <div className="blog-tags-container">
                  {post.tags.map((tag, index) => (
                    <span className="blog-tag" key={index}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="blog-content">
                <h3 className="blog-card-title">{post.title}</h3>
                <a href={post.link} className="read-more-link">
                  Read More <ArrowRight size={16} />
                </a>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Blog;